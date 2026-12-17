import express from 'express';
import session from 'express-session';
import multer from 'multer';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3001);
const IS_PROD = process.env.NODE_ENV === 'production';
const ROOT = path.resolve(__dirname);
const DATA_DIR = path.join(ROOT, 'server', 'data');
const UPLOAD_DIR = path.join(ROOT, 'public', 'uploads');
const DIST_DIR = path.join(ROOT, 'dist');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');

const DEFAULT_PORTFOLIO = {
  personalInfo: {
    name: '𝑽𝒊𝒄𝒌𝒚 𝑩𝒉𝒆𝒍𝒂𝒗𝒆',
    role: '𝑭𝑼𝑳𝑳-𝑺𝑻𝑨𝑪𝑲 𝑫𝑬𝑽𝑬𝑳𝑶𝑷𝑬𝑹',
    bioTagline: "𝑯𝒊, 𝑰'𝒎 𝑽𝒊𝒄𝒌𝒚 𝑩𝒉𝒆𝒍𝒂𝒗𝒆.",
    email: 'bhelavevicky66@gmail.com',
    github: 'https://github.com/vickybhelave',
    linkedin: 'https://linkedin.com/in/vickybhelave',
    resumeUrl: '/resume.pdf',
    heroGreeting: 'Hello !',
    heroName: 'Vicky Bhelave',
    heroRole: 'Full Stack Developer',
    heroBio: 'I’m Vicky Ashok Bhelave, a passionate Full-Stack Developer with hands-on experience working on 3 live web projects. I build responsive, user-friendly applications using React.js, JavaScript, Node.js, Express.js, MongoDB, and Firebase. I enjoy solving problems, integrating APIs, and using AI tools to build efficient digital solutions',
    heroStatusBadge: 'READY TO BUILD',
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
  navigation: [
    { id: 'hero', number: '01', label: '𝑯𝒐𝒎𝒆' },
    { id: 'about', number: '02', label: '𝑨𝒃𝒐𝒖𝒕' },
    { id: 'skills', number: '03', label: '𝑺𝒌𝒊𝒍𝒍𝒔' },
    { id: 'projects', number: '04', label: '𝑷𝒓𝒐𝒋𝒆𝒄𝒕𝒔' },
    { id: 'services', number: '05', label: '𝑺𝒆𝒓𝒗𝒊𝒄𝒆𝒔' },
    { id: 'experience', number: '06', label: '𝑬𝒙𝒑𝒆𝒓𝒊𝒆𝒏𝒄𝒆' },
    { id: 'education', number: '07', label: '𝑬𝒅𝒖𝒄𝒂𝒕𝒊𝒐𝒏' },
    { id: 'certificates', number: '08', label: '𝑪𝒆𝒓𝒕𝒊𝒇𝒊𝒄𝒂𝒕𝒆𝒔' },
    { id: 'contact', number: '09', label: '𝑪𝒐𝒏𝒕𝒂𝒄𝒕' }
  ],
  theme: {
    primary: '#FF6A00',
    secondary: '#4f46e5',
    accent: '#FFA726',
    background: '#ebedf2',
    text: '#18181b',
    border: '#d4d4d8'
  },
  sections: {
    hero: true,
    about: true,
    skills: true,
    projects: true,
    services: false,
    experience: true,
    education: true,
    certificates: true,
    contact: true
  },
  projects: [
    {
      id: 'calcchat',
      number: '01',
      title: 'CalcChat',
      tagline: 'Private Messaging & Communication Platform',
      description: '',
      fullDescription: 'CalcChat is a modern, full-stack private messaging platform that combines a secret calculator vault with real-time communication features. It allows users to access private conversations through a calculator-based interface while providing secure and seamless communication. The platform supports one-to-one and group messaging, voice and video calling, media sharing, and end-to-end encrypted communication. It also includes user authentication, friend management, profiles, stories, and advanced message privacy features to deliver a smooth and convenient communication experience.',
      technologies: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Firebase', 'Tailwind CSS'],
      liveUrl: 'https://calc-chat-ten.vercel.app/',
      githubUrl: 'https://github.com/vickybhelave/calc-chat',
      image: '/src/assets/images/calcchat_real_preview.jpg',
      images: [
        '/src/assets/images/calcchat_real_preview.jpg'
      ],
      architectureHighlights: [
        'Private Calculator-Based Access',
        'User Authentication & Account Management',
        'One-to-One Real-Time Messaging',
        'Group Chats & Group Management',
        'Voice and Video Calling',
        'End-to-End Encrypted Messaging',
        'Image, Video & Media Sharing',
        'Friend Requests & Blocking',
        'User Profiles and Stories',
        'Message Reply, Forward & Save',
        'View-Once Messages',
        '24-Hour Auto-Delete Messages',
        'Email Verification & Password Recovery',
        'Responsive User Interface'
      ],
      role: 'Full-Stack Developer',
      status: 'PRODUCTION'
    }
  ],
  skills: [
    {
      category: 'Frontend Engineering',
      code: 'FRONTEND_MOD',
      description: 'Modern component architecture and responsive design.',
      skills: [
        { name: 'React.js', focus: 'UI architecture', iconName: 'SiReact', color: '#61DAFB', proficiency: 95, level: 'Advanced' },
        { name: 'Next.js', focus: 'SSR and app routing', iconName: 'SiNextdotjs', color: '#FFFFFF', proficiency: 90, level: 'Advanced' },
        { name: 'TypeScript', focus: 'Type safety', iconName: 'SiTypescript', color: '#3178C6', proficiency: 92, level: 'Advanced' }
      ]
    }
  ],
  experience: [
    {
      company: 'TrivoTours',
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
      technologies: [
        'React.js',
        'Next.js',
        'JavaScript',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Firebase',
        'SEO Optimization',
        'Google Analytics',
        'Admin Dashboards',
        'Git',
        'GitHub',
        'Vercel',
        'Render'
      ]
    }
  ],
  education: [
    {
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
      skillsGained: [
        'Programming Fundamentals',
        'HTML5, CSS3, JavaScript',
        'React.js',
        'Frontend & Backend Development',
        'Full-Stack Web Development',
        'Database Management',
        'Practical Project Development'
      ]
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      field: 'Class 10th',
      institution: 'Z.P. High School & Jr. College',
      period: 'July 2024 – March 2025',
      location: 'Tirora, Maharashtra, India',
      grade: 'Completed (Class 10th)',
      highlights: [
        'Successfully completed Secondary School Education (Class 10th).',
        'Established a strong foundation in Mathematics, Science, and structured problem-solving.'
      ],
      skillsGained: ['Secondary School Education', 'Mathematics', 'Science', 'Logical Thinking']
    },
    {
      degree: 'Higher Secondary School Certificate (HSC)',
      field: 'Class 12th',
      institution: 'Maharashtra State Board',
      period: '2026 – Present',
      location: 'India',
      grade: 'Currently Pursuing Class 12th',
      highlights: [
        'Currently pursuing Higher Secondary Education (Class 12th) alongside my Software Engineering studies.',
        'Balancing academic board coursework with practical full-stack software engineering and project building.'
      ],
      skillsGained: ['Higher Secondary Education', 'Class 12th', 'Maharashtra State Board', 'Analytical Skills']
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
      image: '/src/assets/images/Certificate/Certificate1.png'
    },
    {
      id: 'cert-02',
      title: 'Learn GitHub Copilot',
      issuer: 'Scrimba (Coursera)',
      issueDate: 'Jul 19, 2026',
      credentialId: 'OV6QK0ECTPYW',
      verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/OV6QK0ECTPYW',
      badgeCode: 'CERT_AI_02',
      description: 'Online course authorized by Scrimba and offered through Coursera.',
      skills: ['GitHub Copilot', 'AI Pair Programming', 'Code Generation', 'Developer Productivity'],
      image: '/src/assets/images/Certificate/Certificate2.png'
    },
    {
      id: 'cert-03',
      title: 'Legacy Responsive Web Design V8',
      issuer: 'freeCodeCamp',
      issueDate: 'Nov 6, 2025',
      credentialId: 'FCC-RWD-V8',
      verifyUrl: 'https://www.freecodecamp.org/certification/vickybhelave/responsive-web-design',
      badgeCode: 'CERT_WEB_03',
      description: 'Developer certification representing approximately 300 hours of responsive web design coursework.',
      skills: ['HTML5', 'CSS3', 'Responsive Web Design', 'Flexbox', 'CSS Grid'],
      image: '/src/assets/images/Certificate/Certificate3.png'
    },
    {
      id: 'cert-04',
      title: 'Introduction to HTML5',
      issuer: 'University of Michigan (Coursera)',
      issueDate: 'Jul 16, 2026',
      credentialId: 'RAXAS2VCGX3K',
      verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/RAXAS2VCGX3K',
      badgeCode: 'CERT_HTML_04',
      description: 'Online course authorized by University of Michigan and offered through Coursera.',
      skills: ['HTML5', 'Semantic Markup', 'Web Accessibility', 'Document Structure'],
      image: '/src/assets/images/Certificate/Certificate4.png'
    },
    {
      id: 'cert-05',
      title: 'Introduction to CSS3',
      issuer: 'University of Michigan (Coursera)',
      issueDate: 'Jul 30, 2026',
      credentialId: '59B810GXHOOZ',
      verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/59B810GXHOOZ',
      badgeCode: 'CERT_CSS_05',
      description: 'Online course authorized by University of Michigan and offered through Coursera.',
      skills: ['CSS3', 'Box Model', 'Responsive Layouts', 'Web Styling'],
      image: '/src/assets/images/Certificate/Certificate5.png'
    }
  ],
  contact: {
    email: 'bhelavevicky66@gmail.com',
    phone: '+91 9272150600',
    location: 'Gondiya, Maharashtra',
    instagram: 'https://www.instagram.com/vicky_bhelave',
    whatsapp: 'https://wa.me/919272150600',
    newsletter: true
  }
};

const filePath = path.join(DATA_DIR, 'portfolio.json');

const ensureEnv = () => {
  if (!process.env.ADMIN_USERNAME) process.env.ADMIN_USERNAME = 'admin';
  if (!process.env.ADMIN_PASSWORD) process.env.ADMIN_PASSWORD = 'admin123';
  if (!process.env.SESSION_SECRET) process.env.SESSION_SECRET = 'portfolio-admin-secret';
};

const ensureDataStore = () => {
  mkdirSync(DATA_DIR, { recursive: true });
  mkdirSync(UPLOAD_DIR, { recursive: true });
  if (!existsSync(filePath)) {
    writeFileSync(filePath, JSON.stringify(DEFAULT_PORTFOLIO, null, 2), 'utf8');
  }
};

const normalizePortfolio = (value = {}) => {
  const source = value && typeof value === 'object' ? value : {};
  const published = source.published && typeof source.published === 'object' ? source.published : source;
  const draft = source.draft && typeof source.draft === 'object' ? source.draft : published;

  return {
    ...DEFAULT_PORTFOLIO,
    ...published,
    ...draft,
    personalInfo: {
      ...DEFAULT_PORTFOLIO.personalInfo,
      ...(published.personalInfo || {}),
      ...(draft.personalInfo || {})
    },
    theme: {
      ...DEFAULT_PORTFOLIO.theme,
      ...(published.theme || {}),
      ...(draft.theme || {})
    },
    contact: {
      ...DEFAULT_PORTFOLIO.contact,
      ...(published.contact || {}),
      ...(draft.contact || {})
    },
    navigation: Array.isArray(draft.navigation) ? draft.navigation : DEFAULT_PORTFOLIO.navigation,
    projects: Array.isArray(draft.projects) ? draft.projects : DEFAULT_PORTFOLIO.projects,
    skills: Array.isArray(draft.skills) ? draft.skills : DEFAULT_PORTFOLIO.skills,
    experience: Array.isArray(draft.experience) ? draft.experience : DEFAULT_PORTFOLIO.experience,
    education: Array.isArray(draft.education) ? draft.education : DEFAULT_PORTFOLIO.education,
    certificates: Array.isArray(draft.certificates) ? draft.certificates : DEFAULT_PORTFOLIO.certificates,
    sections: {
      ...DEFAULT_PORTFOLIO.sections,
      ...(published.sections || {}),
      ...(draft.sections || {})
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
  } catch (error) {
    const normalized = normalizePortfolio(DEFAULT_PORTFOLIO);
    return {
      published: normalized,
      draft: normalized,
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
};

const writePortfolio = (value) => {
  ensureDataStore();
  const current = readPortfolio();
  const payload = normalizePortfolio(value || current.draft);
  const next = {
    published: normalizePortfolio(current.published),
    draft: payload,
    publishedAt: current.publishedAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  writeFileSync(filePath, JSON.stringify(next, null, 2), 'utf8');
  return next;
};

const app = express();

ensureEnv();

app.use(express.json({ limit: '8mb' }));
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
      maxAge: 1000 * 60 * 60 * 8
    }
  })
);

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname || '.png');
      cb(null, `${Date.now()}-${randomUUID()}${ext}`);
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
    if (!allowed.includes(file.mimetype)) {
      cb(new Error('Unsupported file type'));
      return;
    }
    cb(null, true);
  }
});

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
  const { published } = readPortfolio();
  res.json(published);
});

app.get('/api/admin/session', (req, res) => {
  res.json({ authenticated: !!(req.session && req.session.isAdmin) });
});

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body || {};
  if (
    username === process.env.ADMIN_USERNAME &&
    password === process.env.ADMIN_PASSWORD
  ) {
    req.session.isAdmin = true;
    req.session.username = username;
    return res.json({ ok: true, message: 'Admin session created.' });
  }

  return res.status(401).json({ error: 'Invalid admin credentials.' });
});

app.post('/api/admin/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ ok: true, message: 'Logged out.' });
  });
});

app.get('/api/admin/portfolio', protectAdmin, (req, res) => {
  const state = readPortfolio();
  res.json({
    ok: true,
    published: state.published,
    draft: state.draft,
    publishedAt: state.publishedAt,
    updatedAt: state.updatedAt
  });
});

app.put('/api/admin/portfolio', protectAdmin, (req, res) => {
  const payload = req.body;
  if (!payload || typeof payload !== 'object') {
    return res.status(400).json({ error: 'Invalid portfolio payload.' });
  }

  const current = readPortfolio();
  const draft = normalizePortfolio(payload);
  const saved = {
    ...current,
    draft,
    updatedAt: new Date().toISOString()
  };
  writeFileSync(filePath, JSON.stringify(saved, null, 2), 'utf8');
  return res.json({ ok: true, data: draft, message: 'Draft saved successfully.' });
});

app.post('/api/admin/publish', protectAdmin, (req, res) => {
  const payload = req.body || {};
  if (!payload || typeof payload !== 'object') {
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
  return res.json({ ok: true, data: draft, message: 'Portfolio published successfully.' });
});

app.post('/api/admin/upload', protectAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Image upload failed.' });
  }

  const url = `/uploads/${req.file.filename}`;
  return res.json({ ok: true, url });
});

app.get('/api/admin/export', protectAdmin, (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(readPortfolio(), null, 2));
});

app.post('/api/admin/import', protectAdmin, (req, res) => {
  const payload = req.body;
  if (!payload || typeof payload !== 'object') {
    return res.status(400).json({ error: 'Import payload must be an object.' });
  }
  const saved = writePortfolio({ ...readPortfolio(), ...payload });
  return res.json({ ok: true, data: saved, message: 'Portfolio restored from backup.' });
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
