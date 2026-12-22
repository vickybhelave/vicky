import express from 'express';
import { randomUUID } from 'node:crypto';
import { isMongoConnected } from '../config/db.js';
import { ContactSettings } from '../models/ContactSettings.js';
import { Profile } from '../models/Profile.js';
import { SiteSettings } from '../models/SiteSettings.js';
import { COLLECTION_MODELS } from '../services/cmsRepository.js';

const COLLECTION_TO_SNAPSHOT_KEY = {
  projects: 'projects',
  certificates: 'certificates',
  skills: 'cmsSkills',
  experience: 'experience',
  education: 'education',
  services: 'services',
  navigation: 'navigation',
};

function stripInternal(doc) {
  if (!doc || typeof doc !== 'object') return doc;
  const copy = { ...doc };
  delete copy._id;
  delete copy.key;
  delete copy.stage;
  delete copy.createdAt;
  delete copy.updatedAt;
  return copy;
}

export function setNoCacheHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Surrogate-Control', 'no-store');
}

export function createCmsCrudRouter({ repo, protectAdmin }) {
  const router = express.Router();

  // Public single-resource endpoints (published state only, cache-busted)
  router.get('/profile', async (req, res, next) => {
    try {
      setNoCacheHeaders(res);
      const data = await repo.getPublicPortfolio();
      res.setHeader('X-CMS-Version', String(data.publishedVersion || 1));
      res.json({
        personalInfo: data.personalInfo,
        heroMetrics: data.heroMetrics,
        about: data.about,
        contact: data.contact,
        footer: data.footer,
        brand: data.brand,
        publishedVersion: data.publishedVersion || 1,
        publishedAt: data.publishedAt,
      });
    } catch (err) {
      next(err);
    }
  });

  router.get('/settings', async (req, res, next) => {
    try {
      setNoCacheHeaders(res);
      const data = await repo.getPublicPortfolio();
      res.setHeader('X-CMS-Version', String(data.publishedVersion || 1));
      res.json({
        uiSettings: data.uiSettings,
        publishedVersion: data.publishedVersion || 1,
        publishedAt: data.publishedAt,
      });
    } catch (err) {
      next(err);
    }
  });

  for (const [resourceName, snapshotKey] of Object.entries(COLLECTION_TO_SNAPSHOT_KEY)) {
    // Public GET list
    router.get(`/${resourceName}`, async (req, res, next) => {
      try {
        setNoCacheHeaders(res);
        const pub = await repo.getPublicPortfolio();
        res.setHeader('X-CMS-Version', String(pub.publishedVersion || 1));
        res.json({ ok: true, items: pub[snapshotKey] || [], publishedVersion: pub.publishedVersion || 1 });
      } catch (err) {
        next(err);
      }
    });

    // Protected Admin GET list (draft stage)
    router.get(`/admin/${resourceName}`, protectAdmin, async (req, res, next) => {
      try {
        if (isMongoConnected()) {
          await repo.ensureSeeded();
          const { model } = COLLECTION_MODELS[resourceName];
          const items = await model.find({ stage: 'draft' }).sort({ order: 1, createdAt: 1 }).lean();
          return res.json({ ok: true, items: items.map(stripInternal) });
        }
        const state = await repo.getAdminState();
        return res.json({ ok: true, items: state.draft[snapshotKey] || [] });
      } catch (err) {
        next(err);
      }
    });

    // Protected Admin CREATE item (draft stage)
    router.post(`/admin/${resourceName}`, protectAdmin, async (req, res, next) => {
      try {
        const body = req.body;
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
          return res.status(400).json({ error: `Invalid ${resourceName} payload.` });
        }
        const { model, defaultPrefix } = COLLECTION_MODELS[resourceName];
        const id = typeof body.id === 'string' && body.id.trim() ? body.id.trim() : `${defaultPrefix}-${randomUUID().slice(0, 8)}`;

        if (isMongoConnected()) {
          await repo.ensureSeeded();
          const count = await model.countDocuments({ stage: 'draft' });
          const created = await model.create({
            ...stripInternal(body),
            id,
            stage: 'draft',
            order: typeof body.order === 'number' ? body.order : count,
          });
          return res.status(201).json({ ok: true, item: stripInternal(created.toObject()) });
        }

        const state = await repo.getAdminState();
        const nextItem = { ...body, id };
        const items = [...(state.draft[snapshotKey] || []), nextItem];
        await repo.saveDraft({ ...state.draft, [snapshotKey]: items });
        return res.status(201).json({ ok: true, item: nextItem });
      } catch (err) {
        next(err);
      }
    });

    // Protected Admin REORDER items
    router.patch(`/admin/${resourceName}/reorder`, protectAdmin, async (req, res, next) => {
      try {
        const ids = req.body?.ids;
        if (!Array.isArray(ids)) {
          return res.status(400).json({ error: 'Array of ordered IDs is required.' });
        }

        if (isMongoConnected()) {
          await repo.ensureSeeded();
          const { model } = COLLECTION_MODELS[resourceName];
          await Promise.all(
            ids.map((id, idx) =>
              model.updateOne({ stage: 'draft', id: String(id) }, { $set: { order: idx } })
            )
          );
          const updated = await model.find({ stage: 'draft' }).sort({ order: 1, createdAt: 1 }).lean();
          return res.json({ ok: true, items: updated.map(stripInternal) });
        }

        const state = await repo.getAdminState();
        const byId = new Map((state.draft[snapshotKey] || []).map((item) => [item.id, item]));
        const ordered = ids.map((id) => byId.get(id)).filter(Boolean);
        const remaining = (state.draft[snapshotKey] || []).filter((item) => !ids.includes(item.id));
        const nextItems = [...ordered, ...remaining];
        await repo.saveDraft({ ...state.draft, [snapshotKey]: nextItems });
        return res.json({ ok: true, items: nextItems });
      } catch (err) {
        next(err);
      }
    });

    // Protected Admin UPDATE item
    router.put(`/admin/${resourceName}/:id`, protectAdmin, async (req, res, next) => {
      try {
        const { id } = req.params;
        const body = req.body;
        if (!id || !body || typeof body !== 'object' || Array.isArray(body)) {
          return res.status(400).json({ error: `Invalid ${resourceName} update payload.` });
        }

        if (isMongoConnected()) {
          await repo.ensureSeeded();
          const { model } = COLLECTION_MODELS[resourceName];
          const updated = await model.findOneAndUpdate(
            { stage: 'draft', id },
            { $set: { ...stripInternal(body), id, stage: 'draft' } },
            { returnDocument: 'after' }
          ).lean();
          if (!updated) {
            return res.status(404).json({ error: `${resourceName} item not found.` });
          }
          return res.json({ ok: true, item: stripInternal(updated) });
        }

        const state = await repo.getAdminState();
        const currentItems = state.draft[snapshotKey] || [];
        const exists = currentItems.some((item) => item.id === id);
        if (!exists) return res.status(404).json({ error: `${resourceName} item not found.` });
        const nextItems = currentItems.map((item) => (item.id === id ? { ...item, ...body, id } : item));
        await repo.saveDraft({ ...state.draft, [snapshotKey]: nextItems });
        return res.json({ ok: true, item: nextItems.find((item) => item.id === id) });
      } catch (err) {
        next(err);
      }
    });

    // Protected Admin DELETE item
    router.delete(`/admin/${resourceName}/:id`, protectAdmin, async (req, res, next) => {
      try {
        const { id } = req.params;
        if (isMongoConnected()) {
          await repo.ensureSeeded();
          const { model } = COLLECTION_MODELS[resourceName];
          const deleted = await model.findOneAndDelete({ stage: 'draft', id }).lean();
          if (!deleted) {
            return res.status(404).json({ error: `${resourceName} item not found.` });
          }
          return res.json({ ok: true, id });
        }

        const state = await repo.getAdminState();
        const currentItems = state.draft[snapshotKey] || [];
        const exists = currentItems.some((item) => item.id === id);
        if (!exists) return res.status(404).json({ error: `${resourceName} item not found.` });
        const nextItems = currentItems.filter((item) => item.id !== id);
        await repo.saveDraft({ ...state.draft, [snapshotKey]: nextItems });
        return res.json({ ok: true, id });
      } catch (err) {
        next(err);
      }
    });
  }

  // Protected Admin Profile endpoint
  router.get('/admin/profile', protectAdmin, async (req, res, next) => {
    try {
      const state = await repo.getAdminState();
      res.json({
        ok: true,
        personalInfo: state.draft.personalInfo,
        heroMetrics: state.draft.heroMetrics,
        about: state.draft.about,
        contact: state.draft.contact,
        footer: state.draft.footer,
        brand: state.draft.brand,
      });
    } catch (err) {
      next(err);
    }
  });

  router.put('/admin/profile', protectAdmin, async (req, res, next) => {
    try {
      const body = req.body;
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return res.status(400).json({ error: 'Invalid profile payload.' });
      }
      if (isMongoConnected()) {
        await repo.ensureSeeded();
        const current = await Profile.findOne({ key: 'draft' }).lean();
        const updated = await Profile.findOneAndUpdate(
          { key: 'draft' },
          {
            key: 'draft',
            stage: 'draft',
            personalInfo: body.personalInfo ?? current?.personalInfo ?? {},
            heroMetrics: body.heroMetrics ?? current?.heroMetrics ?? [],
            about: body.about ?? current?.about ?? {},
            brand: body.brand ?? current?.brand ?? {},
          },
          { upsert: true, returnDocument: 'after' }
        ).lean();
        if (body.contact || body.footer) {
          const currentContact = await ContactSettings.findOne({ key: 'draft' }).lean();
          await ContactSettings.findOneAndUpdate(
            { key: 'draft' },
            {
              key: 'draft',
              stage: 'draft',
              ...(body.contact ?? {}),
              footer: body.footer ?? currentContact?.footer ?? {},
            },
            { upsert: true, returnDocument: 'after' }
          );
        }
        return res.json({ ok: true, profile: stripInternal(updated) });
      }

      const state = await repo.getAdminState();
      const saved = await repo.saveDraft({ ...state.draft, ...body });
      return res.json({ ok: true, profile: saved.data });
    } catch (err) {
      next(err);
    }
  });

  // Public & Protected Admin ContactSettings endpoints
  router.get('/contact', async (req, res, next) => {
    try {
      setNoCacheHeaders(res);
      const data = await repo.getPublicPortfolio();
      res.setHeader('X-CMS-Version', String(data.publishedVersion || 1));
      res.json({
        ok: true,
        contact: data.contact,
        footer: data.footer,
        publishedVersion: data.publishedVersion || 1,
      });
    } catch (err) {
      next(err);
    }
  });

  router.get('/admin/contact', protectAdmin, async (req, res, next) => {
    try {
      const state = await repo.getAdminState();
      res.json({
        ok: true,
        contact: state.draft.contact,
        footer: state.draft.footer,
      });
    } catch (err) {
      next(err);
    }
  });

  router.put('/admin/contact', protectAdmin, async (req, res, next) => {
    try {
      const body = req.body;
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return res.status(400).json({ error: 'Invalid contact settings payload.' });
      }
      if (isMongoConnected()) {
        await repo.ensureSeeded();
        const current = await ContactSettings.findOne({ key: 'draft' }).lean();
        const contactPayload = body.contact || body;
        const updated = await ContactSettings.findOneAndUpdate(
          { key: 'draft' },
          {
            key: 'draft',
            stage: 'draft',
            ...stripInternal(contactPayload),
            footer: body.footer ?? current?.footer ?? {},
          },
          { upsert: true, returnDocument: 'after' }
        ).lean();
        return res.json({ ok: true, contact: stripInternal(updated) });
      }

      const state = await repo.getAdminState();
      const saved = await repo.saveDraft({
        ...state.draft,
        contact: { ...state.draft.contact, ...(body.contact || body) },
        footer: body.footer ? { ...state.draft.footer, ...body.footer } : state.draft.footer,
      });
      return res.json({ ok: true, contact: saved.data.contact, footer: saved.data.footer });
    } catch (err) {
      next(err);
    }
  });

  // Protected Admin SiteSettings endpoint
  router.get('/admin/settings', protectAdmin, async (req, res, next) => {
    try {
      const state = await repo.getAdminState();
      res.json({
        ok: true,
        uiSettings: state.draft.uiSettings,
        brand: state.draft.brand,
        publishedVersion: state.publishedVersion,
        publishedAt: state.publishedAt,
      });
    } catch (err) {
      next(err);
    }
  });

  router.put('/admin/settings', protectAdmin, async (req, res, next) => {
    try {
      const body = req.body?.uiSettings || req.body;
      if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return res.status(400).json({ error: 'Invalid settings payload.' });
      }
      if (isMongoConnected()) {
        await repo.ensureSeeded();
        const current = await SiteSettings.findOne({ key: 'draft' }).lean();
        const mergedUi = { ...(current?.uiSettings || {}), ...body };
        const updated = await SiteSettings.findOneAndUpdate(
          { key: 'draft' },
          {
            key: 'draft',
            stage: 'draft',
            uiSettings: mergedUi,
            brand: req.body?.brand ?? current?.brand ?? {},
          },
          { upsert: true, returnDocument: 'after' }
        ).lean();
        return res.json({ ok: true, uiSettings: updated.uiSettings, brand: updated.brand });
      }

      const state = await repo.getAdminState();
      const saved = await repo.saveDraft({
        ...state.draft,
        uiSettings: { ...state.draft.uiSettings, ...body },
      });
      return res.json({ ok: true, uiSettings: saved.data.uiSettings });
    } catch (err) {
      next(err);
    }
  });

  return router;
}
