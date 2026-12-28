import express from 'express';
import session from 'express-session';
import multer from 'multer';
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getLastMongoError, isMongoConnected } from './config/db.js';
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
    heroBio: '𝐈’𝐦 𝐕𝐢𝐜𝐤𝐲 𝐀𝐬𝐡𝐨𝐤 𝐁𝐡𝐞𝐥𝐚𝐯𝐞, 𝐚 𝐩𝐚𝐬𝐬𝐢𝐨𝐧𝐚𝐭𝐞 𝐅𝐮𝐥𝐥-𝐒𝐭𝐚𝐜𝐤 𝐃𝐞𝐯𝐞𝐥𝐨𝐩𝐞𝐫 𝐰𝐢𝐭𝐡 𝐡𝐚𝐧𝐝𝐬-𝐨𝐧 𝐞𝐱𝐩𝐞𝐫𝐢𝐞𝐧𝐜𝐞 𝐰𝐨𝐫𝐤𝐢𝐧𝐠 𝐨𝐧 𝟑 𝐥𝐢𝐯𝐞 𝐰𝐞𝐛 𝐩𝐫𝐨𝐣𝐞𝐜𝐭𝐬. 𝐈 𝐛𝐮𝐢𝐥𝐝 𝐫𝐞𝐬𝐩𝐨𝐧𝐬𝐢𝐯𝐞, 𝐮𝐬𝐞𝐫-𝐟𝐫𝐢𝐞𝐧𝐝𝐥𝐲 𝐚𝐩𝐩𝐥𝐢𝐜𝐚𝐭𝐢𝐨𝐧𝐬 𝐮𝐬𝐢𝐧𝐠 𝐑𝐞𝐚𝐜𝐭.𝐣𝐬, 𝐉𝐚𝐯𝐚𝐒𝐜𝐫𝐢𝐩𝐭, 𝐍𝐨𝐝𝐞.𝐣𝐬, 𝐄𝐱𝐩𝐫𝐞𝐬𝐬.𝐣𝐬, 𝐌𝐨𝐧𝐠𝐨𝐃𝐁, 𝐚𝐧𝐝 𝐅𝐢𝐫𝐞𝐛𝐚𝐬𝐞. 𝐈 𝐞𝐧𝐣𝐨𝐲 𝐬𝐨𝐥𝐯𝐢𝐧𝐠 𝐩𝐫𝐨𝐛𝐥𝐞𝐦𝐬, 𝐢𝐧𝐭𝐞𝐠𝐫𝐚𝐭𝐢𝐧𝐠 𝐀𝐏𝐈𝐬, 𝐚𝐧𝐝 𝐮𝐬𝐢𝐧𝐠 𝐀𝐈 𝐭𝐨𝐨𝐥𝐬 𝐭𝐨 𝐛𝐮𝐢𝐥𝐝 𝐞𝐟𝐟𝐢𝐜𝐢𝐞𝐧𝐭 𝐝𝐢𝐠𝐢𝐭𝐚𝐥 𝐬𝐨𝐥𝐮𝐭𝐢𝐨𝐧𝐬.',
    heroStatusBadge: 'READY TO BUILD',
    heroCtaPrimaryText: 'EXPLORE MY WORK',
    heroCtaPrimaryLink: '#projects',
    heroCtaSecondaryText: 'VIEW RESUME',
    heroCtaSecondaryLink: '/resume.pdf',
    heroCtaTertiaryText: 'CONTACT ME',
    heroCtaTertiaryLink: '#contact',
    heroBackgroundImage: '',
    heroLayout: 'split',
    portraitImage: '/src/assets/images/vicky_profile_portrait.jpg',
    portraitZoom: 1,
    portraitPosX: 50,
    portraitPosY: 50,
    portraitWidth: 420,
    portraitAspect: '1/1',
    portraitCustomHeight: 420,
    portraitFit: 'cover',
    portraitShape: 'circle',
    portraitRadius: 9999,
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
  cmsSkills: [
    { id: 'html5', name: 'HTML5', category: 'FULL_STACK', iconName: 'SiHtml5', color: '#E34F26', visible: true },
    { id: 'css3', name: 'CSS3', category: 'FULL_STACK', iconName: 'SiCss', color: '#1572B6', visible: true },
    { id: 'tailwind', name: 'Tailwind CSS', category: 'FULL_STACK', iconName: 'SiTailwindcss', color: '#06B6D4', visible: true },
    { id: 'javascript', name: 'JavaScript (ES6+)', category: 'FULL_STACK', iconName: 'SiJavascript', color: '#F7DF1E', visible: true },
    { id: 'react', name: 'React.js', category: 'FULL_STACK', iconName: 'SiReact', color: '#00D8FF', visible: true },
    { id: 'nodejs', name: 'Node.js', category: 'FULL_STACK', iconName: 'SiNodedotjs', color: '#539E43', visible: true },
    { id: 'express', name: 'Express.js', category: 'FULL_STACK', iconName: 'SiExpress', color: '#18181b', visible: true },
    { id: 'mongodb', name: 'MongoDB', category: 'FULL_STACK', iconName: 'SiMongodb', color: '#47A248', visible: true },
    { id: 'wordpress', name: 'WordPress', category: 'FULL_STACK', iconName: 'SiWordpress', color: '#21759B', visible: true },
    { id: 'python', name: 'Python', category: 'FULL_STACK', iconName: 'SiPython', color: '#3776AB', visible: true },
    { id: 'numpy', name: 'NumPy', category: 'FULL_STACK', iconName: 'SiNumpy', color: '#013243', visible: true },
    { id: 'streamlit', name: 'Streamlit', category: 'FULL_STACK', iconName: 'SiStreamlit', color: '#FF4B4B', visible: true },
    { id: 'git', name: 'Git', category: 'TOOLS_DEPLOYMENT', iconName: 'SiGit', color: '#F05032', visible: true },
    { id: 'github', name: 'GitHub', category: 'TOOLS_DEPLOYMENT', iconName: 'SiGithub', color: '#18181b', visible: true },
    { id: 'vscode', name: 'VS Code', category: 'TOOLS_DEPLOYMENT', iconName: 'VscVscode', color: '#007ACC', visible: true },
    { id: 'vercel', name: 'Vercel', category: 'TOOLS_DEPLOYMENT', iconName: 'SiVercel', color: '#18181b', visible: true },
    { id: 'netlify', name: 'Netlify', category: 'TOOLS_DEPLOYMENT', iconName: 'SiNetlify', color: '#00C7B7', visible: true },
    { id: 'render', name: 'Render', category: 'TOOLS_DEPLOYMENT', iconName: 'SiRender', color: '#18181b', visible: true },
    { id: 'windsurf', name: 'Windsurf', category: 'TOOLS_DEPLOYMENT', iconName: 'SiWindsurf', color: '#00C7B7', visible: true },
    { id: 'antigravity', name: 'Antigravity', category: 'TOOLS_DEPLOYMENT', iconName: 'Antigravity', color: '#FF6A00', visible: true }
  ],
  services: [
    { id: 'srv-01', number: '01', title: 'Full-Stack Web Development', description: 'End-to-end web application development combining responsive user interfaces, scalable server logic, APIs, and databases.', technologies: ['React.js', 'Next.js', 'Node.js', 'MongoDB'], iconName: 'Layers', visible: true },
    { id: 'srv-02', number: '02', title: 'Frontend Development', description: 'Clean, interactive, and fast user interfaces built with modern components, semantic markup, and smooth user experiences.', technologies: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'], iconName: 'Layout', visible: true },
    { id: 'srv-03', number: '03', title: 'Backend Development', description: 'Reliable server-side architecture, authentication flows, business logic, and secure data handling for web applications.', technologies: ['Node.js', 'Express.js', 'Authentication', 'Security'], iconName: 'Server', visible: true },
    { id: 'srv-04', number: '04', title: 'React.js Development', description: 'Modular single-page applications and reusable UI component systems engineered for speed and maintainability.', technologies: ['React.js', 'Hooks', 'State Management', 'TypeScript'], iconName: 'Code2', visible: true },
    { id: 'srv-05', number: '05', title: 'Next.js Development', description: 'Modern Next.js websites with server-side rendering, fast page transitions, and search-friendly routing.', technologies: ['Next.js', 'SSR', 'App Router', 'SEO'], iconName: 'Globe', visible: true },
    { id: 'srv-06', number: '06', title: 'Node.js & Express.js Development', description: 'Lightweight, scalable backend services and middleware built with Node.js and Express.js for production workloads.', technologies: ['Node.js', 'Express.js', 'Middleware', 'Async I/O'], iconName: 'Terminal', visible: true },
    { id: 'srv-07', number: '07', title: 'REST API Development & Integration', description: 'Well-structured RESTful APIs and seamless integration of third-party services, webhooks, and external platforms.', technologies: ['REST APIs', 'JSON', 'Webhooks', 'Postman'], iconName: 'Workflow', visible: true },
    { id: 'srv-08', number: '08', title: 'MongoDB Database Design & Management', description: 'Structured database schemas, efficient indexing, CRUD operations, and reliable data modeling in MongoDB.', technologies: ['MongoDB', 'Mongoose', 'Schemas', 'Indexing'], iconName: 'Database', visible: true },
    { id: 'srv-09', number: '09', title: 'Responsive Website Development', description: 'Mobile-first websites designed to look crisp and work smoothly across phones, tablets, laptops, and large displays.', technologies: ['Mobile-First', 'Flexbox', 'CSS Grid', 'Tailwind CSS'], iconName: 'Laptop', visible: true },
    { id: 'srv-10', number: '10', title: 'Custom Admin Dashboard Development', description: 'Intuitive admin panels that let teams easily update website text, images, products, and content without touching code.', technologies: ['Admin UI', 'CMS Controls', 'Role Access', 'Analytics'], iconName: 'Sliders', visible: true },
    { id: 'srv-11', number: '11', title: 'Custom Web Application Development', description: 'Tailored web applications built around your exact business workflow, user roles, and real-time feature requirements.', technologies: ['Custom Logic', 'MERN Stack', 'Firebase', 'Socket.IO'], iconName: 'AppWindow', visible: true },
    { id: 'srv-12', number: '12', title: 'Payment Gateway Integration', description: 'Secure online checkout flows, payment verification webhooks, and order status handling for digital services and stores.', technologies: ['Checkout Flows', 'Webhooks', 'Verification', 'APIs'], iconName: 'CreditCard', visible: true },
    { id: 'srv-13', number: '13', title: 'Website Deployment & Hosting', description: 'Production builds, domain configuration, environment setup, and smooth cloud deployment with continuous updates.', technologies: ['Vercel', 'Render', 'GitHub', 'Custom Domains'], iconName: 'Rocket', visible: true },
    { id: 'srv-14', number: '14', title: 'Website Maintenance & Bug Fixing', description: 'Fast troubleshooting, UI layout repairs, performance cleanup, dependency updates, and ongoing technical support.', technologies: ['Debugging', 'UI Fixes', 'Performance', 'Updates'], iconName: 'Wrench', visible: true },
    { id: 'srv-15', number: '15', title: 'SEO Optimization', description: 'Clean semantic HTML, metadata tuning, Core Web Vitals improvements, and search-engine visibility enhancements.', technologies: ['Meta Tags', 'Core Web Vitals', 'Semantic HTML', 'Analytics'], iconName: 'TrendingUp', visible: true }
  ],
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
    cmsSkills: Array.isArray(base.cmsSkills) && base.cmsSkills.length > 0 ? base.cmsSkills : DEFAULT_PORTFOLIO.cmsSkills,
    services: Array.isArray(base.services) && base.services.length > 0 ? base.services : DEFAULT_PORTFOLIO.services,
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
  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  const seedFilePath = path.join(ROOT, 'server', 'data', 'portfolio.json');
  const writableBaseDir = isServerless
    ? path.join(os.tmpdir(), 'vicky-portfolio-cms')
    : null;

  const dataDir = options.dataDir || (writableBaseDir ? path.join(writableBaseDir, 'data') : path.join(ROOT, 'server', 'data'));
  const uploadDir = options.uploadDir || (writableBaseDir ? path.join(writableBaseDir, 'uploads') : path.join(ROOT, 'public', 'uploads'));
  const distDir = options.distDir || path.join(ROOT, 'dist');
  const filePath = path.join(dataDir, 'portfolio.json');
  const mediaFilePath = path.join(dataDir, 'media.json');
  const authFilePath = path.join(dataDir, 'auth.json');

  if (!process.env.ADMIN_EMAIL) process.env.ADMIN_EMAIL = 'vickybhelave25@navgurukul.org';
  if (!process.env.ADMIN_USERNAME) process.env.ADMIN_USERNAME = process.env.ADMIN_EMAIL;
  if (!process.env.ADMIN_PASSWORD) process.env.ADMIN_PASSWORD = 'admin123';
  if (!process.env.SESSION_SECRET) process.env.SESSION_SECRET = 'portfolio-admin-secret-key';

  const repo = createCmsRepository({
    filePath,
    seedFilePath,
    mediaFilePath,
    uploadDir,
    fallbackDefaults: DEFAULT_PORTFOLIO,
    normalizePortfolio,
  });

  const app = express();
  app.set('trust proxy', 1);

  const allowedOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  if (allowedOrigins.length > 0) {
    app.use((req, res, next) => {
      const reqOrigin = req.headers.origin;
      if (reqOrigin && (allowedOrigins.includes('*') || allowedOrigins.includes(reqOrigin))) {
        res.setHeader('Access-Control-Allow-Origin', reqOrigin);
        res.setHeader('Access-Control-Allow-Credentials', 'true');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Cache-Control, Pragma');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
      }
      if (req.method === 'OPTIONS') {
        return res.status(204).end();
      }
      next();
    });
  }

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
        sameSite: allowedOrigins.length > 0 ? 'none' : 'lax',
        secure: 'auto',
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
      mongoError: getLastMongoError() || null,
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

  app.get('/api/media/file/:id', async (req, res, next) => {
    try {
      const item = await repo.getMediaFileById(req.params.id);
      if (!item || !item.binaryBase64) {
        return res.status(404).json({ error: 'Media file not found.' });
      }
      const buffer = Buffer.from(item.binaryBase64, 'base64');
      const safeFilename = String(item.name || 'document.pdf').replace(/["\r\n]/g, '');
      res.setHeader('Content-Type', item.mimeType || 'application/octet-stream');
      res.setHeader('Content-Disposition', `inline; filename="${safeFilename}"`);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('Content-Length', String(buffer.length));
      return res.send(buffer);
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
      mongoError: getLastMongoError() || null,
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
        mongoError: getLastMongoError() || null,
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

        const mediaId = `media-${randomUUID()}`;
        const mongoReady = isMongoConnected();
        const uploaded = await uploadMediaBuffer(uploadedFile.buffer, {
          originalname: uploadedFile.originalname,
          mimetype: uploadedFile.mimetype,
          category,
          uploadDir,
          // Store PDFs directly in MongoDB when connected so resumes & certificate PDFs always open inline without Cloudinary 401 raw-PDF blocks
          skipCloudinary: isPdf && mongoReady,
          skipDiskWrite: mongoReady,
        });

        const useMongoBinary = uploaded.storageProvider === 'local' && mongoReady;
        const resolvedUrl = useMongoBinary ? `/api/media/file/${mediaId}` : uploaded.url;

        const asset = await repo.createMediaRecord({
          id: mediaId,
          name: uploadedFile.originalname || 'uploaded-asset',
          url: resolvedUrl,
          type: isPdf ? 'pdf' : 'image',
          mimeType: uploadedFile.mimetype,
          size: uploadedFile.size,
          category,
          cloudinaryPublicId: uploaded.cloudinaryPublicId,
          resourceType: uploaded.resourceType,
          storageProvider: useMongoBinary ? 'mongodb' : uploaded.storageProvider,
          binaryBase64: useMongoBinary ? uploadedFile.buffer.toString('base64') : '',
          uploadedAt: new Date().toISOString(),
        });

        return res.json({
          ok: true,
          url: asset.url,
          asset,
          media: asset,
          cloudinaryWarning: uploaded.cloudinaryError || undefined,
        });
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
