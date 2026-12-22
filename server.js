import express from 'express';
import session from 'express-session';
import multer from 'multer';
import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3001);
const ROOT = path.resolve(__dirname);
const DATA_DIR = path.join(ROOT, 'server', 'data');
const UPLOAD_DIR = path.join(ROOT, 'public', 'uploads');
const DIST_DIR = path.join(ROOT, 'dist');

const filePath = path.join(DATA_DIR, 'portfolio.json');
const mediaFilePath = path.join(DATA_DIR, 'media.json');
const authFilePath = path.join(DATA_DIR, 'auth.json');

const ALLOWED_MEDIA_CATEGORIES = new Set(['profile', 'projects', 'certificates', 'backgrounds', 'general']);
const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'application/pdf'
]);

const DEFAULT_PORTFOLIO = {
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
    heroCtaSecondaryText: 'VIEW RESUME',
    heroCtaTertiaryText: 'CONTACT ME',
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
    portraitRadius: 12
  },
  heroMetrics: [
    { id: 'm1', value: '1+', label: 'Year of Learning', iconName: 'GraduationCap' },
    { id: 'm2', value: '1,200+', label: 'Hours of Code', iconName: 'Code2' },
    { id: 'm3', value: '5+', label: 'Technologies Learned', iconName: 'Cpu' },
    { id: 'm4', value: '10+', label: 'Projects Built', iconName: 'Rocket' }
  ],
  about: {
    heading: 'ABOUT ME',
    paragraphs: [
      "Hi, I'm Vicky Bhelave, a Full-Stack Developer from Gondia, Maharashtra, India. I'm currently pursuing a Software Development course at NavGurukul Foundation, Dharamshala, where I've spent over a year learning programming and building real-world applications.",
      'I have worked on 4 live web projects and gained practical experience through my internship at TrivoTours. My technical skills include React.js, Next.js, JavaScript, Node.js, Express.js, MongoDB, Firebase, and Python.',
      "I'm passionate about full-stack development, AI-assisted coding, and problem-solving. My goal is to become a skilled Software Engineer and build impactful digital products."
    ],
    primaryCtaText: 'Explore 4 Live Projects',
    secondaryCtaText: 'Get In Touch',
    downloadCvText: 'Download CV',
    viewResumeText: 'View Resume',
    metrics: [
      { value: '4+', labelLine1: 'Months', labelLine2: 'experience' },
      { value: '20+', labelLine1: 'Projects', labelLine2: 'completed' },
      { value: '15+', labelLine1: 'Skills', labelLine2: 'mastered' }
    ]
  },
  brand: {
    titlePrimary: 'Port',
    titleAccent: 'folio',
    logoUrl: '/favicon.png?v=2'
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
    { id: 'contact', number: '09', label: 'Contact', visible: true }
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
      contact: true
    }
  },
  projects: [
    {
      id: 'calcchat',
      number: '01',
      title: 'CalcChat',
      tagline: 'Private Messaging & Communication Platform',
      description: '',
      fullDescription: 'CalcChat is a modern, full-stack private messaging platform that combines a secret calculator vault with real-time communication features.',
      category: 'Full-Stack Web App',
      technologies: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Firebase', 'Tailwind CSS'],
      liveUrl: 'https://calc-chat-ten.vercel.app/',
      githubUrl: 'https://github.com/vickybhelave/calc-chat',
      image: '/src/assets/images/calcchat_real_preview.jpg',
      images: ['/src/assets/images/calcchat_real_preview.jpg'],
      architectureHighlights: [
        'Private Calculator-Based Access',
        'User Authentication & Account Management',
        'One-to-One Real-Time Messaging',
        'Group Chats & Group Management',
        'Voice and Video Calling',
        'End-to-End Encrypted Messaging'
      ],
      role: 'Full-Stack Developer',
      status: 'PRODUCTION',
      featured: true,
      visible: true
    }
  ],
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
  experience: [
    {
      id: 'exp-1',
      company: 'TrivoTours',
      logoUrl: '',
      position: 'Software Development Engineer Intern',
      workMode: 'Remote',
      location: 'Remote',
      period: 'August 2026 – November 2026',
      status: 'CURRENT_ROLE',
      description: 'Working on full-stack website development, website management, SEO optimization, analytics, and custom admin dashboard development.',
      responsibilities: [
        'Developed and improved responsive website features and user interfaces.',
        'Worked on full-stack development and backend integrations.',
        'Built and managed custom admin panels to manage website content and data without directly editing code.',
        'Implemented SEO improvements to enhance website visibility on search engines.',
        'Worked with Google Analytics and website performance tracking.',
        'Managed website content, pages, images, and other dynamic information through admin dashboards.',
        'Improved website functionality, user experience, and overall performance.'
      ],
      projects: [
        { name: 'TrivoTours', url: 'https://www.trivotours.com/' },
        { name: 'Nian Creation', url: 'https://www.niancreation.com/' },
        { name: 'Used Car Nearby', url: 'https://www.usedcarnearby.com/' }
      ],
      technologies: ['React.js', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Firebase', 'SEO Optimization', 'Google Analytics', 'Admin Dashboards', 'Git', 'GitHub', 'Vercel', 'Render'],
      visible: true
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Software Engineering Course',
      field: 'Full-Stack Web Development',
      institution: 'NavGurukul Foundation for Social Welfare',
      period: 'June 2025 – Present · 1.5+ Years',
      location: 'Himachal Pradesh, India',
      grade: '1.5+ Years',
      highlights: [
        'Studying Software Engineering with a focus on full-stack web development, programming fundamentals, and practical project building.',
        'Building responsive, production-oriented frontend and backend web applications using HTML5, CSS3, JavaScript, and React.js.',
        'Developing strong skills in database management, real-world debugging, and practical project development.'
      ],
      skillsGained: ['Programming Fundamentals', 'HTML5, CSS3, JavaScript', 'React.js', 'Frontend & Backend Development', 'Full-Stack Web Development', 'Database Management', 'Practical Project Development'],
      visible: true
    }
  ],
  certificates: [
    {
      id: 'cert-01',
      title: 'Prompt Engineering for ChatGPT',
      issuer: 'Vanderbilt University (Coursera)',
      issueDate: 'Jul 7, 2026',
      credentialId: 'D2R40PZ4568D',
      verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/D2R40PZ4568D',
      badgeCode: 'CERT_AI_01',
      description: 'Online course authorized by Vanderbilt University and offered through Coursera.',
      skills: ['Prompt Engineering', 'ChatGPT', 'Generative AI', 'LLM Workflows'],
      image: '/src/assets/images/Certificate/Certificate1.png',
      pdfUrl: '',
      visible: true
    }
  ],
  contact: {
    heading: 'Contact Me.',
    formHeading: 'Send Me A Message',
    address: 'AT : Ghatkuroda, Tirora, Gondiya, Maharashtra – 441911',
    pinCode: 'PIN: 441911',
    phones: [
      { label: 'Call / WhatsApp', number: '+91 9272150600', raw: '919272150600' },
      { label: 'Call / WhatsApp', number: '+91 8007316645', raw: '918007316645' }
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
    newsletterDefault: true
  },
  footer: {
    roleSubtitle: 'FULL-STACK DEVELOPER // NAVGURUKUL',
    statusText: 'STATUS: ACTIVE',
    locationText: 'LOCATION: INDIA',
    availabilityText: 'AVAILABLE FOR INTERNSHIPS',
    architectureText: 'PORTFOLIO ARCHITECTURE // BUILT WITH REACT 19 & TAILWIND CSS',
    copyrightName: 'Vicky Bhelave',
    showSoundToggle: true,
    showAdminLink: true
  }
};

function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  const hash = scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  try {
    const keyBuf = Buffer.from(keyHex, 'hex');
    const derived = scryptSync(String(password), salt, 64);
    if (keyBuf.length !== derived.length) return false;
    return timingSafeEqual(keyBuf, derived);
  } catch {
    return false;
  }
}

const ensureEnv = () => {
  if (!process.env.ADMIN_USERNAME) process.env.ADMIN_USERNAME = 'admin';
  if (!process.env.ADMIN_PASSWORD) process.env.ADMIN_PASSWORD = 'admin123';
  if (!process.env.SESSION_SECRET) process.env.SESSION_SECRET = 'portfolio-admin-secret-key';
};

const ensureDataStore = () => {
  mkdirSync(DATA_DIR, { recursive: true });
  mkdirSync(UPLOAD_DIR, { recursive: true });
  if (!existsSync(filePath)) {
    writeFileSync(filePath, JSON.stringify({ published: DEFAULT_PORTFOLIO, draft: DEFAULT_PORTFOLIO }, null, 2), 'utf8');
  }
  if (!existsSync(mediaFilePath)) {
    writeFileSync(mediaFilePath, JSON.stringify([], null, 2), 'utf8');
  }
  if (!existsSync(authFilePath)) {
    const initialAuth = {
      username: process.env.ADMIN_USERNAME,
      passwordHash: hashPassword(process.env.ADMIN_PASSWORD),
      updatedAt: new Date().toISOString()
    };
    writeFileSync(authFilePath, JSON.stringify(initialAuth, null, 2), 'utf8');
  }
};

const readAuth = () => {
  ensureDataStore();
  try {
    const parsed = JSON.parse(readFileSync(authFilePath, 'utf8'));
    if (parsed && parsed.username && parsed.passwordHash) return parsed;
  } catch {
    // Re-seed auth store if corrupted
  }
  const fallback = {
    username: process.env.ADMIN_USERNAME,
    passwordHash: hashPassword(process.env.ADMIN_PASSWORD),
    updatedAt: new Date().toISOString()
  };
  writeFileSync(authFilePath, JSON.stringify(fallback, null, 2), 'utf8');
  return fallback;
};

const readMediaLibrary = () => {
  ensureDataStore();
  let stored = [];
  try {
    const parsed = JSON.parse(readFileSync(mediaFilePath, 'utf8'));
    if (Array.isArray(parsed)) stored = parsed;
  } catch {
    stored = [];
  }

  // Reconcile files actually present in public/uploads
  const knownUrls = new Set(stored.map((m) => m.url));
  try {
    const files = readdirSync(UPLOAD_DIR);
    for (const file of files) {
      const url = `/uploads/${file}`;
      if (!knownUrls.has(url)) {
        const full = path.join(UPLOAD_DIR, file);
        const st = statSync(full);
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
            uploadedAt: st.mtime.toISOString()
          });
        }
      }
    }
  } catch {
    // Ignore upload directory scan errors
  }

  return stored;
};

const writeMediaLibrary = (items) => {
  ensureDataStore();
  writeFileSync(mediaFilePath, JSON.stringify(items, null, 2), 'utf8');
};

const normalizePortfolio = (value = {}) => {
  const source = value && typeof value === 'object' ? value : {};
  const base = source.draft && typeof source.draft === 'object'
    ? source.draft
    : source.published && typeof source.published === 'object'
      ? source.published
      : source;

  return {
    ...DEFAULT_PORTFOLIO,
    ...base,
    personalInfo: {
      ...DEFAULT_PORTFOLIO.personalInfo,
      ...(base.personalInfo || {})
    },
    heroMetrics: Array.isArray(base.heroMetrics) ? base.heroMetrics : DEFAULT_PORTFOLIO.heroMetrics,
    about: {
      ...DEFAULT_PORTFOLIO.about,
      ...(base.about || {}),
      paragraphs: Array.isArray(base.about?.paragraphs) ? base.about.paragraphs : DEFAULT_PORTFOLIO.about.paragraphs,
      metrics: Array.isArray(base.about?.metrics) ? base.about.metrics : DEFAULT_PORTFOLIO.about.metrics
    },
    brand: {
      ...DEFAULT_PORTFOLIO.brand,
      ...(base.brand || {})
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
        ...(base.uiSettings?.sectionVisibility || {})
      }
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
      phones: Array.isArray(base.contact?.phones) ? base.contact.phones : DEFAULT_PORTFOLIO.contact.phones
    },
    footer: {
      ...DEFAULT_PORTFOLIO.footer,
      ...(base.footer || {})
    }
  };
};

const readPortfolio = () => {
  ensureDataStore();
  try {
    const raw = readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && ('published' in parsed || 'draft' in parsed)) {
      const published = normalizePortfolio(parsed.published || parsed);
      const draft = normalizePortfolio(parsed.draft || published);
      return {
        published,
        draft,
        publishedAt: parsed.publishedAt || new Date().toISOString(),
        updatedAt: parsed.updatedAt || new Date().toISOString()
      };
    }

    const normalized = normalizePortfolio(parsed || DEFAULT_PORTFOLIO);
    return {
      published: normalized,
      draft: normalized,
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  } catch {
    const normalized = normalizePortfolio(DEFAULT_PORTFOLIO);
    return {
      published: normalized,
      draft: normalized,
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
};

const app = express();
ensureEnv();
ensureDataStore();

app.use(express.json({ limit: '16mb' }));
app.use('/uploads', express.static(UPLOAD_DIR));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 1000 * 60 * 60 * 12
    }
  })
);

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => {
      const rawExt = path.extname(file.originalname || '').toLowerCase();
      const safeExt = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.pdf'].includes(rawExt)
        ? rawExt
        : file.mimetype === 'application/pdf'
          ? '.pdf'
          : '.png';
      cb(null, `${Date.now()}-${randomUUID()}${safeExt}`);
    }
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(new Error('Unsupported file type. Allowed: PNG, JPG, WEBP, GIF, PDF.'));
      return;
    }
    cb(null, true);
  }
});

// Simple in-memory login rate limiter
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
  if (!req.session || !req.session.isAdmin) {
    return res.status(401).json({ error: 'Unauthorized admin access.' });
  }
  next();
};

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Portfolio CMS API is running.' });
});

app.get('/api/portfolio', (req, res) => {
  const state = readPortfolio();
  res.json({
    ...state.published,
    publishedAt: state.publishedAt,
    updatedAt: state.updatedAt
  });
});

app.get('/api/admin/session', (req, res) => {
  res.json({
    authenticated: !!(req.session && req.session.isAdmin),
    username: req.session?.username || null
  });
});

app.post('/api/admin/login', (req, res) => {
  const ip = req.ip || 'local';
  if (!checkLoginRateLimit(ip)) {
    return res.status(429).json({ error: 'Too many login attempts. Please wait a few minutes.' });
  }

  const { username, password } = req.body || {};
  if (typeof username !== 'string' || typeof password !== 'string' || !username.trim() || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const auth = readAuth();
  if (username.trim() === auth.username && verifyPassword(password, auth.passwordHash)) {
    req.session.isAdmin = true;
    req.session.username = auth.username;
    return res.json({ ok: true, message: 'Admin session created.' });
  }

  return res.status(401).json({ error: 'Invalid admin credentials.' });
});

app.post('/api/admin/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ ok: true, message: 'Logged out.' });
  });
});

app.post('/api/admin/password', protectAdmin, (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (typeof currentPassword !== 'string' || typeof newPassword !== 'string' || newPassword.length < 6) {
    return res.status(400).json({ error: 'New password must be at least 6 characters.' });
  }

  const auth = readAuth();
  if (!verifyPassword(currentPassword, auth.passwordHash)) {
    return res.status(401).json({ error: 'Current password is incorrect.' });
  }

  const nextAuth = {
    username: auth.username,
    passwordHash: hashPassword(newPassword),
    updatedAt: new Date().toISOString()
  };
  writeFileSync(authFilePath, JSON.stringify(nextAuth, null, 2), 'utf8');
  return res.json({ ok: true, message: 'Admin password updated securely.' });
});

app.get('/api/admin/portfolio', protectAdmin, (req, res) => {
  const state = readPortfolio();
  res.json({
    ok: true,
    published: state.published,
    draft: state.draft,
    publishedAt: state.publishedAt,
    updatedAt: state.updatedAt,
    mediaLibrary: readMediaLibrary()
  });
});

app.put('/api/admin/portfolio', protectAdmin, (req, res) => {
  const payload = req.body;
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return res.status(400).json({ error: 'Invalid portfolio payload.' });
  }

  const current = readPortfolio();
  const draft = normalizePortfolio(payload);
  const updatedAt = new Date().toISOString();
  const saved = {
    ...current,
    draft,
    updatedAt
  };
  writeFileSync(filePath, JSON.stringify(saved, null, 2), 'utf8');
  return res.json({ ok: true, data: draft, updatedAt, message: 'Draft saved successfully.' });
});

app.post('/api/admin/publish', protectAdmin, (req, res) => {
  const payload = req.body || {};
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return res.status(400).json({ error: 'Invalid portfolio payload.' });
  }

  const current = readPortfolio();
  const draft = normalizePortfolio(payload || current.draft);
  const publishedAt = new Date().toISOString();
  const next = {
    ...current,
    published: draft,
    draft,
    publishedAt,
    updatedAt: publishedAt
  };
  writeFileSync(filePath, JSON.stringify(next, null, 2), 'utf8');
  return res.json({ ok: true, data: draft, publishedAt, message: 'Portfolio published successfully.' });
});

app.post('/api/admin/reset', protectAdmin, (req, res) => {
  const { section } = req.body || {};
  const current = readPortfolio();
  let nextDraft = normalizePortfolio(current.draft);

  if (section && section in DEFAULT_PORTFOLIO) {
    nextDraft = { ...nextDraft, [section]: DEFAULT_PORTFOLIO[section] };
  } else {
    nextDraft = normalizePortfolio(DEFAULT_PORTFOLIO);
  }

  const updatedAt = new Date().toISOString();
  writeFileSync(filePath, JSON.stringify({ ...current, draft: nextDraft, updatedAt }, null, 2), 'utf8');
  return res.json({ ok: true, data: nextDraft, message: section ? `Reset ${section} to defaults.` : 'Reset draft to defaults.' });
});

app.get('/api/admin/media', protectAdmin, (req, res) => {
  return res.json({ ok: true, items: readMediaLibrary() });
});

app.post(
  '/api/admin/upload',
  protectAdmin,
  upload.fields([
    { name: 'file', maxCount: 1 },
    { name: 'image', maxCount: 1 }
  ]),
  (req, res) => {
    const uploadedFile = req.files?.file?.[0] || req.files?.image?.[0];
    if (!uploadedFile) {
      return res.status(400).json({ error: 'No valid file uploaded.' });
    }

    const rawCategory = typeof req.body?.category === 'string' ? req.body.category : 'general';
    const category = ALLOWED_MEDIA_CATEGORIES.has(rawCategory) ? rawCategory : 'general';
    const isPdf = uploadedFile.mimetype === 'application/pdf';
    const url = `/uploads/${uploadedFile.filename}`;

    const asset = {
      id: `media-${randomUUID()}`,
      name: uploadedFile.originalname || uploadedFile.filename,
      url,
      type: isPdf ? 'pdf' : 'image',
      mimeType: uploadedFile.mimetype,
      size: uploadedFile.size,
      category,
      uploadedAt: new Date().toISOString()
    };

    const list = readMediaLibrary();
    list.unshift(asset);
    writeMediaLibrary(list);

    return res.json({ ok: true, url, media: asset });
  }
);

app.delete('/api/admin/media/:id', protectAdmin, (req, res) => {
  const { id } = req.params;
  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Media ID is required.' });
  }

  const list = readMediaLibrary();
  const target = list.find((item) => item.id === id);
  if (!target) {
    return res.status(404).json({ error: 'Media item not found.' });
  }

  if (typeof target.url === 'string' && target.url.startsWith('/uploads/')) {
    const safeName = path.basename(target.url);
    const resolved = path.resolve(UPLOAD_DIR, safeName);
    if (resolved.startsWith(UPLOAD_DIR) && existsSync(resolved)) {
      try {
        unlinkSync(resolved);
      } catch {
        // Ignore disk unlink failures
      }
    }
  }

  const filtered = list.filter((item) => item.id !== id);
  writeMediaLibrary(filtered);
  return res.json({ ok: true, items: filtered });
});

app.get('/api/admin/export', protectAdmin, (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(readPortfolio(), null, 2));
});

app.post('/api/admin/import', protectAdmin, (req, res) => {
  const payload = req.body;
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return res.status(400).json({ error: 'Import payload must be an object.' });
  }
  const current = readPortfolio();
  const draft = normalizePortfolio(payload.draft || payload.published || payload);
  const updatedAt = new Date().toISOString();
  const saved = { ...current, draft, updatedAt };
  writeFileSync(filePath, JSON.stringify(saved, null, 2), 'utf8');
  return res.json({ ok: true, data: saved, message: 'Portfolio restored from backup.' });
});

app.use((err, req, res, next) => {
  if (err) {
    return res.status(400).json({ error: err.message || 'Invalid request.' });
  }
  next();
});

if (existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/admin', (req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
  app.get('/admin/*', (req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Portfolio CMS API running on http://localhost:${PORT}`);
});
