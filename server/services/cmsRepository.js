import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { isMongoConnected } from '../config/db.js';
import { Profile } from '../models/Profile.js';
import { Project } from '../models/Project.js';
import { Certificate } from '../models/Certificate.js';
import { Skill } from '../models/Skill.js';
import { Experience } from '../models/Experience.js';
import { Education } from '../models/Education.js';
import { Service } from '../models/Service.js';
import { Navigation } from '../models/Navigation.js';
import { ContactSettings } from '../models/ContactSettings.js';
import { SiteSettings } from '../models/SiteSettings.js';
import { Media } from '../models/Media.js';

export const COLLECTION_MODELS = {
  projects: { model: Project, defaultPrefix: 'proj', sortField: 'order' },
  certificates: { model: Certificate, defaultPrefix: 'cert', sortField: 'order' },
  skills: { model: Skill, defaultPrefix: 'skill', sortField: 'order' },
  experience: { model: Experience, defaultPrefix: 'exp', sortField: 'order' },
  education: { model: Education, defaultPrefix: 'edu', sortField: 'order' },
  services: { model: Service, defaultPrefix: 'srv', sortField: 'order' },
  navigation: { model: Navigation, defaultPrefix: 'nav', sortField: 'order' },
};

function stripMongoFields(doc) {
  if (!doc || typeof doc !== 'object') return doc;
  const copy = { ...doc };
  delete copy._id;
  delete copy.key;
  delete copy.stage;
  delete copy.createdAt;
  delete copy.updatedAt;
  delete copy.binaryBase64;
  return copy;
}

export function createCmsRepository({ filePath, seedFilePath, mediaFilePath, uploadDir, fallbackDefaults, normalizePortfolio }) {
  function getSeedSnapshot() {
    const candidatePath = existsSync(filePath) ? filePath : seedFilePath;
    if (candidatePath && existsSync(candidatePath)) {
      try {
        const parsed = JSON.parse(readFileSync(candidatePath, 'utf8'));
        return {
          published: normalizePortfolio(parsed?.published || parsed || fallbackDefaults),
          draft: normalizePortfolio(parsed?.draft || parsed?.published || parsed || fallbackDefaults),
          publishedAt: parsed?.publishedAt || new Date().toISOString(),
          updatedAt: parsed?.updatedAt || new Date().toISOString(),
        };
      } catch {
        // Fall through to hardcoded defaults
      }
    }
    const base = normalizePortfolio(fallbackDefaults);
    return {
      published: base,
      draft: base,
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  function ensureLocalFiles() {
    mkdirSync(path.dirname(filePath), { recursive: true });
    mkdirSync(uploadDir, { recursive: true });
    if (!existsSync(filePath)) {
      const seed = getSeedSnapshot();
      writeFileSync(filePath, JSON.stringify(seed, null, 2), 'utf8');
    }
    if (!existsSync(mediaFilePath)) {
      writeFileSync(mediaFilePath, JSON.stringify([], null, 2), 'utf8');
    }
  }

  async function writeStageToMongo(stage, snapshot, meta = {}) {
    const clean = normalizePortfolio(snapshot);
    const key = stage === 'draft' ? 'draft' : 'primary';

    await Profile.findOneAndUpdate(
      { key },
      {
        key,
        stage,
        personalInfo: clean.personalInfo,
        heroMetrics: clean.heroMetrics,
        about: clean.about,
        brand: clean.brand,
      },
      { upsert: true, returnDocument: 'after' }
    );

    await ContactSettings.findOneAndUpdate(
      { key },
      {
        key,
        stage,
        ...(clean.contact || {}),
        footer: clean.footer || {},
      },
      { upsert: true, returnDocument: 'after' }
    );

    const existingSettings = await SiteSettings.findOne({ key }).lean();
    const nextVersion =
      stage === 'published'
        ? (meta.incrementVersion ? Number(existingSettings?.publishedVersion || 0) + 1 : Number(existingSettings?.publishedVersion || 1))
        : Number(existingSettings?.publishedVersion || 1);

    await SiteSettings.findOneAndUpdate(
      { key },
      {
        key,
        stage,
        uiSettings: clean.uiSettings,
        brand: clean.brand,
        publishedVersion: nextVersion,
        publishedAt: meta.publishedAt ? new Date(meta.publishedAt) : existingSettings?.publishedAt || new Date(),
      },
      { upsert: true, returnDocument: 'after' }
    );

    const replaceCollection = async (Model, items, prefix) => {
      await Model.deleteMany({ stage });
      if (!Array.isArray(items) || items.length === 0) return;
      const docs = items.map((item, idx) => ({
        ...stripMongoFields(item),
        id: item?.id || `${prefix}-${idx + 1}`,
        stage,
        order: idx,
      }));
      await Model.insertMany(docs);
    };

    await Promise.all([
      replaceCollection(Project, clean.projects, 'proj'),
      replaceCollection(Certificate, clean.certificates, 'cert'),
      replaceCollection(Skill, clean.cmsSkills, 'skill'),
      replaceCollection(Experience, clean.experience, 'exp'),
      replaceCollection(Education, clean.education, 'edu'),
      replaceCollection(Service, clean.services, 'srv'),
      replaceCollection(Navigation, clean.navigation, 'nav'),
    ]);

    return { clean, publishedVersion: nextVersion };
  }

  async function readStageFromMongo(stage) {
    const key = stage === 'draft' ? 'draft' : 'primary';
    const [
      profileDoc,
      contactDoc,
      settingsDoc,
      projects,
      certificates,
      skills,
      experience,
      education,
      services,
      navigation,
    ] = await Promise.all([
      Profile.findOne({ key }).lean(),
      ContactSettings.findOne({ key }).lean(),
      SiteSettings.findOne({ key }).lean(),
      Project.find({ stage }).sort({ order: 1, createdAt: 1 }).lean(),
      Certificate.find({ stage }).sort({ order: 1, createdAt: 1 }).lean(),
      Skill.find({ stage }).sort({ order: 1, createdAt: 1 }).lean(),
      Experience.find({ stage }).sort({ order: 1, createdAt: 1 }).lean(),
      Education.find({ stage }).sort({ order: 1, createdAt: 1 }).lean(),
      Service.find({ stage }).sort({ order: 1, createdAt: 1 }).lean(),
      Navigation.find({ stage }).sort({ order: 1, createdAt: 1 }).lean(),
    ]);

    if (!profileDoc) return null;

    const cleanContact = contactDoc ? stripMongoFields(contactDoc) : null;
    const footerFromContact = cleanContact?.footer;
    if (cleanContact) delete cleanContact.footer;

    const assembled = normalizePortfolio({
      personalInfo: profileDoc.personalInfo,
      heroMetrics: profileDoc.heroMetrics,
      about: profileDoc.about,
      contact: cleanContact || profileDoc.contact,
      footer: footerFromContact || profileDoc.footer,
      brand: settingsDoc?.brand || profileDoc.brand,
      uiSettings: settingsDoc?.uiSettings,
      projects: projects.map(stripMongoFields),
      certificates: certificates.map(stripMongoFields),
      cmsSkills: skills.map(stripMongoFields),
      experience: experience.map(stripMongoFields),
      education: education.map(stripMongoFields),
      services: services.map(stripMongoFields),
      navigation: navigation.map(stripMongoFields),
    });

    return {
      data: assembled,
      publishedVersion: settingsDoc?.publishedVersion || 1,
      publishedAt: settingsDoc?.publishedAt ? new Date(settingsDoc.publishedAt).toISOString() : new Date().toISOString(),
      updatedAt: settingsDoc?.updatedAt ? new Date(settingsDoc.updatedAt).toISOString() : new Date().toISOString(),
    };
  }

  async function ensureSeeded() {
    if (!isMongoConnected()) {
      ensureLocalFiles();
      return;
    }

    const existingPublished = await Profile.findOne({ key: 'primary' }).lean();
    if (!existingPublished) {
      const seed = getSeedSnapshot();
      await writeStageToMongo('published', seed.published, { publishedAt: seed.publishedAt });
      await writeStageToMongo('draft', seed.draft, { publishedAt: seed.publishedAt });
    } else {
      const existingDraft = await Profile.findOne({ key: 'draft' }).lean();
      if (!existingDraft) {
        const pub = await readStageFromMongo('published');
        if (pub) await writeStageToMongo('draft', pub.data, { publishedAt: pub.publishedAt });
      }
      // Heal missing skills or services in previously seeded MongoDB databases
      const [skillCount, serviceCount, hasVilo, hasOldTrivo] = await Promise.all([
        Skill.countDocuments(),
        Service.countDocuments(),
        Project.exists({ id: 'vilo' }),
        Project.exists({ id: 'trivotours' }),
      ]);
      if (skillCount === 0 && Array.isArray(fallbackDefaults.cmsSkills) && fallbackDefaults.cmsSkills.length > 0) {
        for (const st of ['published', 'draft']) {
          await Skill.insertMany(
            fallbackDefaults.cmsSkills.map((item, idx) => ({ ...stripMongoFields(item), stage: st, order: idx }))
          );
        }
      }
      if (serviceCount === 0 && Array.isArray(fallbackDefaults.services) && fallbackDefaults.services.length > 0) {
        for (const st of ['published', 'draft']) {
          await Service.insertMany(
            fallbackDefaults.services.map((item, idx) => ({ ...stripMongoFields(item), stage: st, order: idx }))
          );
        }
      }
      if (!hasVilo && hasOldTrivo) {
        const seed = getSeedSnapshot();
        for (const st of ['published', 'draft']) {
          const seedProjects = seed?.[st]?.projects || seed?.published?.projects || [];
          if (seedProjects.length > 0) {
            await Project.deleteMany({ stage: st });
            await Project.insertMany(
              seedProjects.map((item, idx) => ({ ...stripMongoFields(item), stage: st, order: idx }))
            );
          }
        }
      }
    }

    // Seed Media collection from media.json if empty
    const mediaCount = await Media.countDocuments();
    if (mediaCount === 0 && existsSync(mediaFilePath)) {
      try {
        const legacyMedia = JSON.parse(readFileSync(mediaFilePath, 'utf8'));
        if (Array.isArray(legacyMedia) && legacyMedia.length > 0) {
          await Media.insertMany(
            legacyMedia.map((m) => ({
              ...m,
              storageProvider: m.storageProvider || 'local',
              resourceType: m.type === 'pdf' ? 'raw' : 'image',
            })),
            { ordered: false }
          ).catch(() => undefined);
        }
      } catch {
        // Ignore legacy media parse error
      }
    }
  }

  async function getPublicPortfolio() {
    if (isMongoConnected()) {
      await ensureSeeded();
      const pub = await readStageFromMongo('published');
      if (pub) {
        return {
          ...pub.data,
          publishedVersion: pub.publishedVersion,
          publishedAt: pub.publishedAt,
          updatedAt: pub.updatedAt,
        };
      }
    }

    ensureLocalFiles();
    const raw = JSON.parse(readFileSync(filePath, 'utf8'));
    const pub = normalizePortfolio(raw.published || raw);
    return {
      ...pub,
      publishedVersion: raw.publishedVersion || 1,
      publishedAt: raw.publishedAt || new Date().toISOString(),
      updatedAt: raw.updatedAt || new Date().toISOString(),
    };
  }

  async function getAdminState() {
    if (isMongoConnected()) {
      await ensureSeeded();
      const [pub, draft, mediaLibrary] = await Promise.all([
        readStageFromMongo('published'),
        readStageFromMongo('draft'),
        listMedia(),
      ]);
      return {
        published: pub?.data || normalizePortfolio(fallbackDefaults),
        draft: draft?.data || pub?.data || normalizePortfolio(fallbackDefaults),
        publishedVersion: pub?.publishedVersion || 1,
        publishedAt: pub?.publishedAt || new Date().toISOString(),
        updatedAt: draft?.updatedAt || new Date().toISOString(),
        mediaLibrary,
      };
    }

    ensureLocalFiles();
    const raw = JSON.parse(readFileSync(filePath, 'utf8'));
    return {
      published: normalizePortfolio(raw.published || raw),
      draft: normalizePortfolio(raw.draft || raw.published || raw),
      publishedVersion: raw.publishedVersion || 1,
      publishedAt: raw.publishedAt || new Date().toISOString(),
      updatedAt: raw.updatedAt || new Date().toISOString(),
      mediaLibrary: await listMedia(),
    };
  }

  async function saveDraft(payload) {
    const updatedAt = new Date().toISOString();
    if (isMongoConnected()) {
      await ensureSeeded();
      const { clean } = await writeStageToMongo('draft', payload);
      return { data: clean, updatedAt };
    }

    ensureLocalFiles();
    const current = JSON.parse(readFileSync(filePath, 'utf8'));
    const draft = normalizePortfolio(payload);
    writeFileSync(
      filePath,
      JSON.stringify({ ...current, draft, updatedAt }, null, 2),
      'utf8'
    );
    return { data: draft, updatedAt };
  }

  async function publishDraft(payload) {
    const publishedAt = new Date().toISOString();
    const hasPayload =
      payload && typeof payload === 'object' && !Array.isArray(payload) && Object.keys(payload).length > 0;
    if (isMongoConnected()) {
      await ensureSeeded();
      const draftState = hasPayload ? payload : (await readStageFromMongo('draft'))?.data;
      const { clean, publishedVersion } = await writeStageToMongo('published', draftState, {
        publishedAt,
        incrementVersion: true,
      });
      await writeStageToMongo('draft', clean, { publishedAt });
      return { data: clean, publishedAt, publishedVersion };
    }

    ensureLocalFiles();
    const current = JSON.parse(readFileSync(filePath, 'utf8'));
    const draft = normalizePortfolio(hasPayload ? payload : current.draft);
    const publishedVersion = Number(current.publishedVersion || 1) + 1;
    writeFileSync(
      filePath,
      JSON.stringify(
        {
          ...current,
          published: draft,
          draft,
          publishedVersion,
          publishedAt,
          updatedAt: publishedAt,
        },
        null,
        2
      ),
      'utf8'
    );
    return { data: draft, publishedAt, publishedVersion };
  }

  async function resetSectionOrAll(section) {
    const seed = getSeedSnapshot().published;
    const state = await getAdminState();
    let nextDraft;
    if (section && section in seed) {
      nextDraft = normalizePortfolio({ ...state.draft, [section]: seed[section] });
    } else {
      nextDraft = normalizePortfolio(seed);
    }
    return saveDraft(nextDraft);
  }

  async function listMedia() {
    if (isMongoConnected()) {
      const items = await Media.find({}).sort({ createdAt: -1 }).lean();
      return items.map(stripMongoFields);
    }

    ensureLocalFiles();
    let stored = [];
    try {
      const parsed = JSON.parse(readFileSync(mediaFilePath, 'utf8'));
      if (Array.isArray(parsed)) stored = parsed;
    } catch {
      stored = [];
    }

    const knownUrls = new Set(stored.map((m) => m.url));
    try {
      const files = readdirSync(uploadDir);
      for (const file of files) {
        const url = `/uploads/${file}`;
        if (!knownUrls.has(url)) {
          const st = statSync(path.join(uploadDir, file));
          if (st.isFile()) {
            const isPdf = file.toLowerCase().endsWith('.pdf');
            stored.unshift({
              id: `disk-${file}`,
              name: file,
              url,
              type: isPdf ? 'pdf' : 'image',
              mimeType: isPdf ? 'application/pdf' : 'image/jpeg',
              size: st.size,
              category: 'general',
              storageProvider: 'local',
              uploadedAt: st.mtime.toISOString(),
            });
          }
        }
      }
    } catch {
      // Ignore upload scan failures
    }
    return stored;
  }

  async function createMediaRecord(asset) {
    if (isMongoConnected()) {
      const created = await Media.create(asset);
      return stripMongoFields(created.toObject());
    }
    const list = await listMedia();
    const { binaryBase64: _ignored, ...cleanAsset } = asset;
    list.unshift(cleanAsset);
    writeFileSync(mediaFilePath, JSON.stringify(list, null, 2), 'utf8');
    return cleanAsset;
  }

  async function getMediaFileById(id) {
    if (!id || typeof id !== 'string') return null;
    if (isMongoConnected()) {
      return Media.findOne({ id }).select('+binaryBase64').lean();
    }
    return null;
  }

  async function findAndDeleteMediaRecord(id) {
    if (isMongoConnected()) {
      const deleted = await Media.findOneAndDelete({ id }).lean();
      return deleted ? stripMongoFields(deleted) : null;
    }
    const list = await listMedia();
    const target = list.find((m) => m.id === id);
    if (!target) return null;
    const filtered = list.filter((m) => m.id !== id);
    writeFileSync(mediaFilePath, JSON.stringify(filtered, null, 2), 'utf8');
    return target;
  }

  return {
    ensureSeeded,
    getPublicPortfolio,
    getAdminState,
    saveDraft,
    publishDraft,
    resetSectionOrAll,
    listMedia,
    createMediaRecord,
    getMediaFileById,
    findAndDeleteMediaRecord,
    COLLECTION_MODELS,
  };
}
