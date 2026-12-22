import express from 'express';
import session from 'express-session';
import multer from 'multer';
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMongoConnected } from './config/db.js';
import { createCmsRepository } from './services/cmsRepository.js';
import {
  deleteMediaAssetStorage,
  isCloudinaryConfigured,
  uploadMediaBuffer,
} from './services/cloudinaryService.js';
import { createCmsCrudRouter, setNoCacheHeaders } from './routes/cmsCrudRoutes.js';
import { ensureAdminUser, updateAdminPassword, verifyAdminLogin } from './utils/authUtils.js';
import { MongoSessionStore } from './utils/mongoSessionStore.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const ALLOWED_MEDIA_CATEGORIES = new Set(['profile', 'projects', 'certificates', 'backgrounds', 'general']);
const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'application/pdf',
]);

export const DEFAULT_PORTFOLIO = {
  personalInfo: {
    name: 'Vicky Bhelave',
    role: 'Full Stack Developer',
    bioTagline: "Hi, I'm Vicky Bhelave.",
    email: 'bhelavevicky66@gmail.com',
    github: 'https://github.com/vickybhelave',
    linkedin: 'https://linkedin.com/in/vickybhelave',
    resumeUrl: '/resume.pdf',
    heroGreeting: 'Hello !',
    heroName: 'Vicky Bhelave',
    heroRole: 'Full Stack Developer',
    heroBio: 'I’m Vicky Ashok Bhelave, a passionate Full-Stack Developer with hands-on experience working on 3 live web projects. I build responsive, user-friendly applications using React.js, JavaScript, Node.js, Express.js, MongoDB, and Firebase. I enjoy solving problems, integrating APIs, and using AI tools to build efficient digital solutions',
    heroStatusBadge: 'READY TO BUILD',
    heroCtaPrimaryText: 'EXPLORE MY WORK',
    heroCtaPrimaryLink: '#projects',
    heroCtaSecondaryText: 'VIEW RESUME',
    heroCtaSecondaryLink: '/resume.pdf',
    heroCtaTertiaryText: 'CONTACT ME',
    heroCtaTertiaryLink: '#contact',
    heroBackgroundImage: '',
    heroLayout: 'split',
    portraitImage: '/src/assets/images/vicky_hero_portrait_2.jpg',
    portraitZoom: 1.08,
    portraitPosX: 54,
    portraitPosY: 56,
    portraitWidth: 440,
    portraitAspect: '4/3.5',
    portraitCustomHeight: 420,
    portraitFit: 'cover',
    portraitRadius: 12,
  },
  heroMetrics: [
    { id: 'm1', value: '1+', label: 'Year of Learning', iconName: 'GraduationCap' },
    { id: 'm2', value: '1,200+', label: 'Hours of Code', iconName: 'Code2' },
    { id: 'm3', value: '5+', label: 'Technologies Learned', iconName: 'Cpu' },
    { id: 'm4', value: '10+', label: 'Projects Built', iconName: 'Rocket' },
  ],
  about: {
    heading: 'ABOUT ME',
    paragraphs: [
      "Hi, I'm Vicky Bhelave, a Full-Stack Developer from Gondia, Maharashtra, India. I'm currently pursuing a Software Development course at NavGurukul Foundation, Dharamshala, where I've spent over a year learning programming and building real-world applications.",
      'I have worked on 4 live web projects and gained practical experience through my internship at TrivoTours. My technical skills include React.js, Next.js, JavaScript, Node.js, Express.js, MongoDB, Firebase, and Python.',
      "I'm passionate about full-stack development, AI-assisted coding, and problem-solving. My goal is to become a skilled Software Engineer and build impactful digital products.",
    ],
    primaryCtaText: 'Explore 4 Live Projects',
    secondaryCtaText: 'Get In Touch',
    downloadCvText: 'Download CV',
    viewResumeText: 'View Resume',
    metrics: [
      { value: '4+', labelLine1: 'Months', labelLine2: 'experience' },
      { value: '20+', labelLine1: 'Projects', labelLine2: 'completed' },
      { value: '15+', labelLine1: 'Skills', labelLine2: 'mastered' },
    ],
  },
  brand: {
    titlePrimary: 'Port',
    titleAccent: 'folio',
    logoUrl: '/favicon.png?v=2',
  },
  navigation: [
    { id: 'hero', number: '01', label: 'Home', visible: true },
    { id: 'about', number: '02', label: 'About', visible: true },
    { id: 'skills', number: '03', label: 'Skills', visible: true },
    { id: 'projects', number: '04', label: 'Projects', visible: true },
    { id: 'services', number: '05', label: 'Services', visible: true },
    { id: 'experience', number: '06', label: 'Experience', visible: true },
    { id: 'education', number: '07', label: 'Education', visible: true },
    { id: 'certificates', number: '08', label: 'Certificates', visible: true },
    { id: 'contact', number: '09', label: 'Contact', visible: true },
  ],
  uiSettings: {
    colorMode: 'light',
    primaryColor: '#FF6A00',
    secondaryColor: '#4f46e5',
    backgroundColor: '#ebedf2',
    surfaceColor: '#ffffff',
    textColor: '#09090b',
    fontFamily: 'modern',
    fontScale: 1,
    buttonStyle: 'rounded',
    cardStyle: 'elevated',
    borderRadius: 28,
    sectionSpacing: 'normal',
    containerWidth: 'full',
    animationsEnabled: true,
    smokeCursorEnabled: true,
    introLoaderEnabled: true,
    navbarStyle: 'solid',
    footerStyle: 'dark',
    sectionOrder: ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'certificates', 'contact'],
    sectionVisibility: {
      hero: true,
      about: true,
      skills: true,
      projects: true,
      experience: true,
      education: true,
      certificates: true,
      contact: true,
    },
  },
  projects: [],
  cmsSkills: [],
  services: [],
  experience: [],
  education: [],
  certificates: [],
  contact: {
    heading: 'Contact Me.',
    formHeading: 'Send Me A Message',
    address: 'AT : Ghatkuroda, Tirora, Gondiya, Maharashtra – 441911',
    pinCode: 'PIN: 441911',
    phones: [
      { label: 'Call / WhatsApp', number: '+91 9272150600', raw: '919272150600' },
      { label: 'Call / WhatsApp', number: '+91 8007316645', raw: '918007316645' },
    ],
    personalEmail: 'bhelavevicky66@gmail.com',
    supportEmail: 'vickybhelave25@navgurukul.org',
    instagram: 'https://www.instagram.com/vicky_bhelave',
    whatsapp: 'https://wa.me/919272150600',
    linkedin: 'https://linkedin.com/in/vickybhelave',
    github: 'https://github.com/vickybhelave',
    socialNoteLine1: 'Social Media Seriously',
    socialNoteLine2: 'Harm Your Mental Health',
    responseTimeText: 'Inbox Active • Replies in < 24h',
    newsletterDefault: true,
  },
  footer: {
    roleSubtitle: 'FULL-STACK DEVELOPER // NAVGURUKUL',
    statusText: 'STATUS: ACTIVE',
    locationText: 'LOCATION: INDIA',
    availabilityText: 'AVAILABLE FOR INTERNSHIPS',
    architectureText: 'PORTFOLIO ARCHITECTURE // BUILT WITH REACT 19 & TAILWIND CSS',
    copyrightName: 'Vicky Bhelave',
    showSoundToggle: true,
    showAdminLink: true,
  },
};

export function normalizePortfolio(value = {}) {
  const source = value && typeof value === 'object' ? value : {};
  const base =
    source.draft && typeof source.draft === 'object'
      ? source.draft
      : source.published && typeof source.published === 'object'
        ? source.published
        : source;

  return {
    ...DEFAULT_PORTFOLIO,
    ...base,
    personalInfo: {
      ...DEFAULT_PORTFOLIO.personalInfo,
      ...(base.personalInfo || {}),
    },
    heroMetrics: Array.isArray(base.heroMetrics) ? base.heroMetrics : DEFAULT_PORTFOLIO.heroMetrics,
    about: {
      ...DEFAULT_PORTFOLIO.about,
      ...(base.about || {}),
      paragraphs: Array.isArray(base.about?.paragraphs) ? base.about.paragraphs : DEFAULT_PORTFOLIO.about.paragraphs,
      metrics: Array.isArray(base.about?.metrics) ? base.about.metrics : DEFAULT_PORTFOLIO.about.metrics,
    },
    brand: {
      ...DEFAULT_PORTFOLIO.brand,
      ...(base.brand || {}),
    },
    navigation: Array.isArray(base.navigation) ? base.navigation : DEFAULT_PORTFOLIO.navigation,
    uiSettings: {
      ...DEFAULT_PORTFOLIO.uiSettings,
      ...(base.uiSettings || {}),
      sectionOrder: Array.isArray(base.uiSettings?.sectionOrder)
        ? base.uiSettings.sectionOrder
        : DEFAULT_PORTFOLIO.uiSettings.sectionOrder,
      sectionVisibility: {
        ...DEFAULT_PORTFOLIO.uiSettings.sectionVisibility,
        ...(base.uiSettings?.sectionVisibility || {}),
      },
    },
    projects: Array.isArray(base.projects) ? base.projects : DEFAULT_PORTFOLIO.projects,
    cmsSkills: Array.isArray(base.cmsSkills) ? base.cmsSkills : DEFAULT_PORTFOLIO.cmsSkills,
    services: Array.isArray(base.services) ? base.services : DEFAULT_PORTFOLIO.services,
    experience: Array.isArray(base.experience) ? base.experience : DEFAULT_PORTFOLIO.experience,
    education: Array.isArray(base.education) ? base.education : DEFAULT_PORTFOLIO.education,
    certificates: Array.isArray(base.certificates) ? base.certificates : DEFAULT_PORTFOLIO.certificates,
    contact: {
      ...DEFAULT_PORTFOLIO.contact,
      ...(base.contact || {}),
      phones: Array.isArray(base.contact?.phones) ? base.contact.phones : DEFAULT_PORTFOLIO.contact.phones,
    },
    footer: {
      ...DEFAULT_PORTFOLIO.footer,
      ...(base.footer || {}),
    },
  };
}

export function createCmsApp(options = {}) {
  const dataDir = options.dataDir || path.join(ROOT, 'server', 'data');
  const uploadDir = options.uploadDir || path.join(ROOT, 'public', 'uploads');
  const distDir = options.distDir || path.join(ROOT, 'dist');
  const filePath = path.join(dataDir, 'portfolio.json');
  const mediaFilePath = path.join(dataDir, 'media.json');
  const authFilePath = path.join(dataDir, 'auth.json');

  if (!process.env.ADMIN_USERNAME) process.env.ADMIN_USERNAME = 'admin';
  if (!process.env.ADMIN_PASSWORD) process.env.ADMIN_PASSWORD = 'admin123';
  if (!process.env.SESSION_SECRET) process.env.SESSION_SECRET = 'portfolio-admin-secret-key';

  const repo = createCmsRepository({
    filePath,
    mediaFilePath,
    uploadDir,
    fallbackDefaults: DEFAULT_PORTFOLIO,
    normalizePortfolio,
  });

  const app = express();
  app.use(express.json({ limit: '16mb' }));
  app.use('/uploads', express.static(uploadDir));
  app.use(
    session({
      secret: process.env.SESSION_SECRET,
      resave: false,
      saveUninitialized: false,
      store: new MongoSessionStore({ ttlSeconds: 60 * 60 * 12 }),
      cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production' && process.env.APP_URL?.startsWith('https://') ? true : false,
        maxAge: 1000 * 60 * 60 * 12,
      },
    })
  );

  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
      if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
        cb(new Error('Unsupported file type. Allowed: PNG, JPG, WEBP, GIF, PDF.'));
        return;
      }
      cb(null, true);
    },
  });

  const loginAttempts = new Map();
  const checkLoginRateLimit = (ip) => {
    const now = Date.now();
    const windowMs = 5 * 60 * 1000;
    const entry = loginAttempts.get(ip) || { count: 0, resetAt: now + windowMs };
    if (now > entry.resetAt) {
      entry.count = 0;
      entry.resetAt = now + windowMs;
    }
    entry.count += 1;
    loginAttempts.set(ip, entry);
    return entry.count <= 20;
  };

  const protectAdmin = (req, res, next) => {
    if (!req.session || !req.session.isAdmin || req.session.role !== 'admin') {
      return res.status(401).json({ error: 'Unauthorized admin access.' });
    }
    next();
  };

  app.get('/api/health', (req, res) => {
    setNoCacheHeaders(res);
    res.json({
      ok: true,
      database: isMongoConnected() ? 'mongodb' : 'file-fallback',
      cloudinaryConfigured: isCloudinaryConfigured(),
      message: 'Portfolio CMS API is running.',
    });
  });

  app.get('/api/portfolio', async (req, res, next) => {
    try {
      setNoCacheHeaders(res);
      const published = await repo.getPublicPortfolio();
      res.setHeader('X-CMS-Version', String(published.publishedVersion || 1));
      res.json(published);
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/session', (req, res) => {
    setNoCacheHeaders(res);
    res.json({
      authenticated: !!(req.session && req.session.isAdmin),
      username: req.session?.username || null,
      role: req.session?.role || null,
      database: isMongoConnected() ? 'mongodb' : 'file-fallback',
      cloudinaryConfigured: isCloudinaryConfigured(),
    });
  });

  app.post('/api/admin/login', async (req, res, next) => {
    try {
      const ip = req.ip || 'local';
      if (!checkLoginRateLimit(ip)) {
        return res.status(429).json({ error: 'Too many login attempts. Please wait a few minutes.' });
      }

      const { username, password } = req.body || {};
      if (typeof username !== 'string' || typeof password !== 'string' || !username.trim() || !password) {
        return res.status(400).json({ error: 'Username and password are required.' });
      }

      const verified = await verifyAdminLogin(username, password, authFilePath);
      if (!verified) {
        return res.status(401).json({ error: 'Invalid admin credentials.' });
      }

      req.session.isAdmin = true;
      req.session.username = verified.username;
      req.session.role = verified.role;
      return res.json({
        ok: true,
        username: verified.username,
        role: verified.role,
        message: 'Admin session created.',
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/logout', (req, res) => {
    req.session.destroy(() => {
      res.json({ ok: true, message: 'Logged out.' });
    });
  });

  app.post('/api/admin/password', protectAdmin, async (req, res, next) => {
    try {
      const { currentPassword, newPassword } = req.body || {};
      if (typeof currentPassword !== 'string' || typeof newPassword !== 'string' || newPassword.length < 6) {
        return res.status(400).json({ error: 'New password must be at least 6 characters.' });
      }

      const result = await updateAdminPassword(
        req.session.username || process.env.ADMIN_USERNAME,
        currentPassword,
        newPassword,
        authFilePath
      );
      if (!result.ok) {
        return res.status(401).json({ error: result.error });
      }
      return res.json({ ok: true, message: 'Admin password updated securely.' });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/portfolio', protectAdmin, async (req, res, next) => {
    try {
      setNoCacheHeaders(res);
      const state = await repo.getAdminState();
      res.json({
        ok: true,
        published: state.published,
        draft: state.draft,
        publishedVersion: state.publishedVersion,
        publishedAt: state.publishedAt,
        updatedAt: state.updatedAt,
        mediaLibrary: state.mediaLibrary,
        database: isMongoConnected() ? 'mongodb' : 'file-fallback',
        cloudinaryConfigured: isCloudinaryConfigured(),
      });
    } catch (err) {
      next(err);
    }
  });

  app.put('/api/admin/portfolio', protectAdmin, async (req, res, next) => {
    try {
      const payload = req.body;
      if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return res.status(400).json({ error: 'Invalid portfolio payload.' });
      }

      const result = await repo.saveDraft(payload);
      return res.json({
        ok: true,
        data: result.data,
        updatedAt: result.updatedAt,
        message: isMongoConnected()
          ? 'Draft saved to MongoDB.'
          : 'Draft saved successfully.',
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/publish', protectAdmin, async (req, res, next) => {
    try {
      const payload = req.body;
      if (payload !== undefined && (!payload || typeof payload !== 'object' || Array.isArray(payload))) {
        return res.status(400).json({ error: 'Invalid portfolio payload.' });
      }

      const result = await repo.publishDraft(payload);
      setNoCacheHeaders(res);
      return res.json({
        ok: true,
        data: result.data,
        publishedAt: result.publishedAt,
        publishedVersion: result.publishedVersion,
        message: isMongoConnected()
          ? `Published live to MongoDB (v${result.publishedVersion}).`
          : `Portfolio published successfully (v${result.publishedVersion}).`,
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/reset', protectAdmin, async (req, res, next) => {
    try {
      const { section } = req.body || {};
      const result = await repo.resetSectionOrAll(section);
      return res.json({
        ok: true,
        data: result.data,
        message: section ? `Reset ${section} to defaults.` : 'Reset draft to defaults.',
      });
    } catch (err) {
      next(err);
    }
  });

  // Granular CRUD endpoints for Profile, Settings, Projects, Certificates, Skills, Experience, Education, Services, Navigation
  app.use('/api', createCmsCrudRouter({ repo, protectAdmin }));

  app.get('/api/admin/media', protectAdmin, async (req, res, next) => {
    try {
      setNoCacheHeaders(res);
      const items = await repo.listMedia();
      return res.json({ ok: true, items });
    } catch (err) {
      next(err);
    }
  });

  app.post(
    '/api/admin/upload',
    protectAdmin,
    upload.fields([
      { name: 'file', maxCount: 1 },
      { name: 'image', maxCount: 1 },
    ]),
    async (req, res, next) => {
      try {
        const uploadedFile = req.files?.file?.[0] || req.files?.image?.[0];
        if (!uploadedFile) {
          return res.status(400).json({ error: 'No valid file uploaded.' });
        }

        const rawCategory = typeof req.body?.category === 'string' ? req.body.category : 'general';
        const category = ALLOWED_MEDIA_CATEGORIES.has(rawCategory) ? rawCategory : 'general';
        const isPdf = uploadedFile.mimetype === 'application/pdf';

        const uploaded = await uploadMediaBuffer(uploadedFile.buffer, {
          originalname: uploadedFile.originalname,
          mimetype: uploadedFile.mimetype,
          category,
          uploadDir,
        });

        const asset = await repo.createMediaRecord({
          id: `media-${randomUUID()}`,
          name: uploadedFile.originalname || 'uploaded-asset',
          url: uploaded.url,
          type: isPdf ? 'pdf' : 'image',
          mimeType: uploadedFile.mimetype,
          size: uploadedFile.size,
          category,
          cloudinaryPublicId: uploaded.cloudinaryPublicId,
          resourceType: uploaded.resourceType,
          storageProvider: uploaded.storageProvider,
          uploadedAt: new Date().toISOString(),
        });

        return res.json({ ok: true, url: asset.url, asset, media: asset });
      } catch (err) {
        next(err);
      }
    }
  );

  app.delete('/api/admin/media/:id', protectAdmin, async (req, res, next) => {
    try {
      const { id } = req.params;
      if (!id || typeof id !== 'string') {
        return res.status(400).json({ error: 'Media ID is required.' });
      }

      const deleted = await repo.findAndDeleteMediaRecord(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Media item not found.' });
      }

      await deleteMediaAssetStorage(deleted, uploadDir);
      const items = await repo.listMedia();
      return res.json({ ok: true, items });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/export', protectAdmin, async (req, res, next) => {
    try {
      const state = await repo.getAdminState();
      res.setHeader('Content-Type', 'application/json');
      res.send(JSON.stringify(state, null, 2));
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/import', protectAdmin, async (req, res, next) => {
    try {
      const payload = req.body;
      if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return res.status(400).json({ error: 'Import payload must be an object.' });
      }
      const saved = await repo.saveDraft(payload.draft || payload.published || payload);
      return res.json({ ok: true, data: saved.data, message: 'Portfolio restored from backup.' });
    } catch (err) {
      next(err);
    }
  });

  app.use((err, req, res, next) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Invalid request.' });
    }
    next();
  });

  if (!options.disableStatic && existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('/admin', (req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
    app.get('/admin/*', (req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  return {
    app,
    repo,
    ensureReady: async () => {
      await ensureAdminUser(authFilePath);
      await repo.ensureSeeded();
    },
  };
}
