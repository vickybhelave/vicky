import {
  AboutSectionConfig,
  CertificateItem,
  CmsSkillItem,
  ContactSectionConfig,
  EducationItem,
  ExperienceItem,
  FooterConfig,
  HeroMetricItem,
  HudTelemetry,
  MediaAsset,
  NavItemConfig,
  PortfolioSnapshot,
  Project,
  ServiceItem,
  SkillCategory,
  UiSettings,
  WhatIDoItem
} from '../types';
import { DEFAULT_UI_SETTINGS, applyUiSettings } from '../utils/themeEngine';

export const PERSONAL_INFO = {
  name: '𝑽𝒊𝒄𝒌𝒚 𝑩𝒉𝒆𝒍𝒂𝒗𝒆',
  brandName: '<𝑽𝑩/>',
  brandDomain: '𝑽𝑰𝑪𝑲𝒀.𝑫𝑬𝑽',
  role: '𝑭𝑼𝑳𝑳-𝑺𝑻𝑨𝑪𝑲 𝑫𝑬𝑽𝑬𝑳𝑶𝑷𝑬𝑹',
  rolesCycle: [
    '𝑭𝑼𝑳𝑳-𝑺𝑻𝑨𝑪𝑲 𝑫𝑬𝑽𝑬𝑳𝑶𝑷𝑬𝑹_',
    '𝑹𝑬𝑨𝑪𝑻 & 𝑵𝑶𝑫𝑬.𝑱𝑺 𝑺𝑷𝑬𝑪𝑰𝑨𝑳𝑰𝑺𝑻_',
    '𝑨𝑰-𝑨𝑺𝑺𝑰𝑺𝑻𝑬𝑫 𝑨𝑹𝑪𝑯𝑰𝑻𝑬𝑪𝑻_',
    '𝑩𝑨𝑪𝑲𝑬𝑵𝑫 & 𝑨𝑷𝑰 𝑬𝑵𝑮𝑰𝑵𝑬𝑬𝑹_'
  ],
  bioTagline: "𝑯𝒊, 𝑰'𝒎 𝑽𝒊𝒄𝒌𝒚 𝑩𝒉𝒆𝒍𝒂𝒗𝒆, 𝒂 𝒑𝒂𝒔𝒔𝒊𝒐𝒏𝒂𝒕𝒆 𝑭𝒖𝒍𝒍-𝑺𝒕𝒂𝒄𝒌 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒆𝒓 𝒇𝒓𝒐𝒎 𝑮𝒐𝒏𝒅𝒊𝒂, 𝑴𝒂𝒉𝒂𝒓𝒂𝒔𝒉𝒕𝒓𝒂, 𝑰𝒏𝒅𝒊𝒂. 𝑪𝒖𝒓𝒓𝒆𝒏𝒕𝒍𝒚 𝒑𝒖𝒓𝒔𝒖𝒊𝒏𝒈 𝒂 𝑺𝒐𝒇𝒕𝒘𝒂𝒓𝒆 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒎𝒆𝒏𝒕 𝒄𝒐𝒖𝒓𝒔𝒆 𝒂𝒕 𝑵𝒂𝒗𝑮𝒖𝒓𝒖𝒌𝒖𝒍 𝑭𝒐𝒖𝒏𝒅𝒂𝒕𝒊𝒐𝒏, 𝑫𝒉𝒂𝒓𝒂𝒎𝒔𝒉𝒂𝒍𝒂, 𝒘𝒊𝒕𝒉 𝒉𝒂𝒏𝒅𝒔-𝒐𝒏 𝒆𝒙𝒑𝒆𝒓𝒊𝒆𝒏𝒄𝒆 𝒐𝒏 4 𝒍𝒊𝒗𝒆 𝒘𝒆𝒃 𝒑𝒓𝒐𝒋𝒆𝒄𝒕𝒔.",
  aboutText: [
    "𝑯, 𝑰'𝒎 𝑽𝒊𝒄𝒌𝒚 𝑩𝒉𝒆𝒍𝒂𝒗𝒆, 𝒂 𝑭𝒖𝒍𝒍-𝑺𝒕𝒂𝒄𝒌 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒆𝒓 𝒇𝒓𝒐𝒎 𝑮𝒐𝒏𝒅𝒊𝒂, 𝑴𝒂𝒉𝒂𝒓𝒂𝒔𝒉𝒕𝒓𝒂, 𝑰𝒏𝒅𝒊𝒂. 𝑰'𝒎 𝒄𝒖𝒓𝒓𝒆𝒏𝒕𝒍𝒚 𝒑𝒖𝒓𝒔𝒖𝒊𝒏𝒈 𝒂 𝑺𝒐𝒇𝒕𝒘𝒂𝒓𝒆 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒎𝒆𝒏𝒕 𝒄𝒐𝒖𝒓𝒔𝒆 𝒂𝒕 𝑵𝒂𝒗𝑮𝒖𝒓𝒖𝒌𝒖𝒍 𝑭𝒐𝒖𝒏𝒅𝒂𝒕𝒊𝒐𝒏, 𝑫𝒉𝒂𝒓𝒂𝒎𝒔𝒉𝒂𝒍𝒂, 𝒘𝒉𝒆𝒓𝒆 𝑰'𝒗𝒆 𝒔𝒑𝒆𝒏𝒕 𝒐𝒗𝒆𝒓 𝒂 𝒚𝒆𝒂𝒓 𝒍𝒆𝒂𝒓𝒏𝒊𝒏𝒈 𝒑𝒓𝒐𝒈𝒓𝒂𝒎𝒎𝒊𝒏𝒈 𝒂𝒏𝒅 𝒃𝒖𝒊𝒍𝒅𝒊𝒏𝒈 𝒓𝒆𝒂𝒍-𝒘𝒐𝒓𝒍𝒅 𝒂𝒑𝒑𝒍𝒊𝒄𝒂𝒕𝒊𝒐𝒏𝒔.",
    "𝑰 𝒉𝒂𝒗𝒆 𝒘𝒐𝒓𝒌𝒆𝒅 𝒐𝒏 4 𝒍𝒊𝒗𝒆 𝒘𝒆𝒃 𝒑𝒓𝒐𝒋𝒆𝒄𝒕𝒔 𝒂𝒏𝒅 𝒈𝒂𝒊𝒏𝒆𝒅 𝒑𝒓𝒂𝒄𝒕𝒊𝒄𝒂𝒍 𝒆𝒙𝒑𝒆𝒓𝒊𝒆𝒏𝒄𝒆 𝒕𝒉𝒓𝒐𝒖𝒈𝒉 𝒎𝒚 𝒊𝒏𝒕𝒆𝒓𝒏𝒔𝒉𝒊𝒑 𝒂𝒕 𝑻𝒓𝒊𝒗𝒐𝑻𝒐𝒖𝒓𝒔. 𝑴𝒚 𝒕𝒆𝒄𝒉𝒏𝒊𝒄𝒂𝒍 𝒔𝒌𝒊𝒍𝒍𝒔 𝒊𝒏𝒄𝒍𝒖𝒅𝒆 𝑹𝒆𝒂𝒄𝒕.𝒋𝒔, 𝑵𝒆𝒙𝒕.𝒋𝒔, 𝑱𝒂𝒗𝒂𝑺𝒄𝒓𝒊𝒑𝒕, 𝑵𝒐𝒅𝒆.𝒋𝒔, 𝑬𝒙𝒑𝒓𝒆𝒔𝒔.𝒋𝒔, 𝑴𝒐𝒏𝒈𝒐𝑫𝑩, 𝑭𝒊𝒓𝒆𝒃𝒂𝒔𝒆, 𝒂𝒏𝒅 𝑷𝒚𝒕𝒉𝒐𝒏.",
    "𝑰'𝒎 𝒑𝒂𝒔𝒔𝒊𝒐𝒏𝒂𝒕𝒆 𝒂𝒃𝒐𝒖𝒕 𝒇𝒖𝒍𝒍-𝒔𝒕𝒂𝒄𝒌 𝒅𝒆𝒗𝒆𝒍𝒐𝒑𝒎𝒆𝒏𝒕, 𝑨𝑰-𝒂𝒔𝒔𝒊𝒔𝒕𝒆𝒅 𝒄𝒐𝒅𝒊𝒏𝒈, 𝒂𝒏𝒅 𝒑𝒓𝒐𝒃𝒍𝒆𝒎-𝒔𝒐𝒍𝒗𝒊𝒏𝒈. 𝑴𝒚 𝒈𝒐𝒂𝒍 𝒊𝒔 𝒕𝒐 𝒃𝒆𝒄𝒐𝒎𝒆 𝒂 𝒔𝒌𝒊𝒍𝒍𝒆𝒅 𝑺𝒐𝒇𝒕𝒘𝒂𝒓𝒆 𝑬𝒏𝒈𝒊𝒏𝒆𝒆𝒓 𝒂𝒏𝒅 𝒃𝒖𝒊𝒍𝒅 𝒊𝒎𝒑𝒂𝒄𝒕𝒇𝒖𝒍 𝒅𝒊𝒈𝒊𝒕𝒂𝒍 𝒑𝒓𝒐𝒅𝒖𝒄𝒕𝒔."
  ],
  education: {
    institution: "𝑵𝒂𝒗𝑮𝒖𝒓𝒖𝒌𝒖𝒍, 𝑫𝒉𝒂𝒓𝒂𝒎𝒔𝒉𝒂𝒍𝒂",
    focus: "𝑭𝒖𝒍𝒍-𝑺𝒕𝒂𝒄𝒌 𝑺𝒐𝒇𝒕𝒘𝒂𝒓𝒆 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒎𝒆𝒏𝒕 & 𝑪𝒐𝒎𝒑𝒖𝒕𝒆𝒓 𝑺𝒄𝒊𝒆𝒏𝒄𝒆",
    period: "2024 - 𝑷𝒓𝒆𝒔𝒆𝒏𝒕",
    location: "𝑫𝒉𝒂𝒓𝒂𝒎𝒔𝒉𝒂𝒍𝒂, 𝑯𝒊𝒎𝒂𝒄𝒉𝒂𝒍 𝑷𝒓𝒂𝒅𝒆𝒔𝒉, 𝑰𝒏𝒅𝒊𝒂",
    highlights: [
      "𝑹𝒊𝒈𝒐𝒓𝒐𝒖𝒔 𝒉𝒂𝒏𝒅𝒔-𝒐𝒏 𝒄𝒐𝒅𝒊𝒏𝒈 𝒄𝒖𝒓𝒓𝒊𝒄𝒖𝒍𝒖𝒎 𝒇𝒐𝒄𝒖𝒔𝒊𝒏𝒈 𝒐𝒏 𝑴𝑬𝑹𝑵 𝒔𝒕𝒂𝒄𝒌 𝒂𝒏𝒅 𝒄𝒍𝒆𝒂𝒏 𝒄𝒐𝒅𝒆 𝒔𝒕𝒂𝒏𝒅𝒂𝒓𝒅𝒔.",
      "𝑪𝒐𝒍𝒍𝒂𝒃𝒐𝒓𝒂𝒕𝒊𝒗𝒆 𝒑𝒓𝒐𝒋𝒆𝒄𝒕 𝒔𝒑𝒓𝒊𝒏𝒕𝒔, 𝒔𝒚𝒔𝒕𝒆𝒎 𝒂𝒓𝒄𝒉𝒊𝒕𝒆𝒄𝒕𝒖𝒓𝒆, 𝑮𝒊𝒕 𝒘𝒐𝒓𝒌𝒇𝒍𝒐𝒘𝒔, 𝒂𝒏𝒅 𝒅𝒆𝒑𝒍𝒐𝒚𝒎𝒆𝒏𝒕 𝒑𝒊𝒑𝒆𝒍𝒊𝒏𝒆𝒔.",
      "𝑷𝒆𝒆𝒓-𝒅𝒓𝒊𝒗𝒆𝒏 𝒔𝒐𝒇𝒕𝒘𝒂𝒓𝒆 𝒆𝒏𝒈𝒊𝒏𝒆𝒆𝒓𝒊𝒏𝒈 𝒑𝒓𝒐𝒃𝒍𝒆𝒎 𝒔𝒐𝒍𝒗𝒊𝒏𝒈 𝒂𝒏𝒅 𝒅𝒂𝒕𝒂 𝒔𝒕𝒓𝒖𝒄𝒕𝒖𝒓𝒆𝒔."
    ]
  },
  location: "𝑴𝒂𝒉𝒂𝒓𝒂𝒔𝒉𝒕𝒓𝒂, 𝑰𝒏𝒅𝒊𝒂",
  subLocation: "𝑮𝒉𝒂𝒕𝒌𝒖𝒓𝒐𝒅𝒂, 𝑻𝒊𝒓𝒐𝒓𝒂, 𝑮𝒐𝒏𝒅𝒊𝒚𝒂, 𝑴𝒂𝒉𝒂𝒓𝒂𝒔𝒉𝒕𝒓𝒂 – 441911",
  address: "𝑨𝑻 : 𝑮𝒉𝒂𝒕𝒌𝒖𝒓𝒐𝒅𝒂, 𝑻𝒊𝒓𝒐𝒓𝒂, 𝑮𝒐𝒏𝒅𝒊𝒚𝒂, 𝑴𝒂𝒉𝒂𝒓𝒂𝒔𝒉𝒕𝒓𝒂 – 441911",
  phones: [
    { label: "𝑪𝒂𝒍𝒍 / 𝑾𝒉𝒂𝒕𝒔𝑨𝒑𝒑", number: "+91 9272150600", raw: "919272150600" },
    { label: "𝑪𝒂𝒍𝒍 / 𝑾𝒉𝒂𝒕𝒔𝑨𝒑𝒑", number: "+91 8007316645", raw: "918007316645" }
  ],
  personalEmail: "bhelavevicky66@gmail.com",
  supportEmail: "vickybhelave25@navgurukul.org",
  availability: "𝑨𝑽𝑨𝑰𝑳𝑨𝑩𝑳𝑬 𝑭𝑶𝑹 𝑰𝑵𝑻𝑬𝑹𝑵𝑺𝑯𝑰𝑷𝑺",
  statusBadge: "𝑶𝑷𝑬𝑵 𝑻𝑶 𝑶𝑷𝑷𝑶𝑹𝑻𝑼𝑵𝑰𝑻𝑰𝑬𝑺",
  email: "bhelavevicky66@gmail.com",
  github: "https://github.com/vickybhelave",
  linkedin: "https://linkedin.com/in/vickybhelave",
  resumeUrl: "/resume.pdf",
  heroGreeting: "Hello !",
  heroName: "Vicky Bhelave",
  heroRole: "Full Stack Developer",
  heroBio: "𝐈’𝐦 𝐕𝐢𝐜𝐤𝐲 𝐀𝐬𝐡𝐨𝐤 𝐁𝐡𝐞𝐥𝐚𝐯𝐞, 𝐚 𝐩𝐚𝐬𝐬𝐢𝐨𝐧𝐚𝐭𝐞 𝐅𝐮𝐥𝐥-𝐒𝐭𝐚𝐜𝐤 𝐃𝐞𝐯𝐞𝐥𝐨𝐩𝐞𝐫 𝐰𝐢𝐭𝐡 𝐡𝐚𝐧𝐝𝐬-𝐨𝐧 𝐞𝐱𝐩𝐞𝐫𝐢𝐞𝐧𝐜𝐞 𝐰𝐨𝐫𝐤𝐢𝐧𝐠 𝐨𝐧 𝟑 𝐥𝐢𝐯𝐞 𝐰𝐞𝐛 𝐩𝐫𝐨𝐣𝐞𝐜𝐭𝐬. 𝐈 𝐛𝐮𝐢𝐥𝐝 𝐫𝐞𝐬𝐩𝐨𝐧𝐬𝐢𝐯𝐞, 𝐮𝐬𝐞𝐫-𝐟𝐫𝐢𝐞𝐧𝐝𝐥𝐲 𝐚𝐩𝐩𝐥𝐢𝐜𝐚𝐭𝐢𝐨𝐧𝐬 𝐮𝐬𝐢𝐧𝐠 𝐑𝐞𝐚𝐜𝐭.𝐣𝐬, 𝐉𝐚𝐯𝐚𝐒𝐜𝐫𝐢𝐩𝐭, 𝐍𝐨𝐝𝐞.𝐣𝐬, 𝐄𝐱𝐩𝐫𝐞𝐬𝐬.𝐣𝐬, 𝐌𝐨𝐧𝐠𝐨𝐃𝐁, 𝐚𝐧𝐝 𝐅𝐢𝐫𝐞𝐛𝐚𝐬𝐞. 𝐈 𝐞𝐧𝐣𝐨𝐲 𝐬𝐨𝐥𝐯𝐢𝐧𝐠 𝐩𝐫𝐨𝐛𝐥𝐞𝐦𝐬, 𝐢𝐧𝐭𝐞𝐠𝐫𝐚𝐭𝐢𝐧𝐠 𝐀𝐏𝐈𝐬, 𝐚𝐧𝐝 𝐮𝐬𝐢𝐧𝐠 𝐀𝐈 𝐭𝐨𝐨𝐥𝐬 𝐭𝐨 𝐛𝐮𝐢𝐥𝐝 𝐞𝐟𝐟𝐢𝐜𝐢𝐞𝐧𝐭 𝐝𝐢𝐠𝐢𝐭𝐚𝐥 𝐬𝐨𝐥𝐮𝐭𝐢𝐨𝐧𝐬.",
  heroStatusBadge: "READY TO BUILD",
  heroCtaPrimaryText: "EXPLORE MY WORK",
  heroCtaPrimaryLink: "#projects",
  heroCtaSecondaryText: "VIEW RESUME",
  heroCtaSecondaryLink: "/resume.pdf",
  heroCtaTertiaryText: "CONTACT ME",
  heroCtaTertiaryLink: "#contact",
  heroBackgroundImage: "",
  heroLayout: "split" as "split" | "centered",
  portraitImage: "/src/assets/images/vicky_profile_portrait.jpg",
  portraitZoom: 1,
  portraitPosX: 50,
  portraitPosY: 50,
  portraitWidth: 420,
  portraitAspect: "1/1",
  portraitCustomHeight: 420,
  portraitFit: "cover",
  portraitShape: "circle" as "circle" | "rounded" | "square",
  portraitRadius: 9999
};

export const HERO_METRICS: HeroMetricItem[] = [
  { id: "m1", value: "1+", label: "Year of Learning", iconName: "GraduationCap" },
  { id: "m2", value: "1,200+", label: "Hours of Code", iconName: "Code2" },
  { id: "m3", value: "5+", label: "Technologies Learned", iconName: "Cpu" },
  { id: "m4", value: "10+", label: "Projects Built", iconName: "Rocket" }
];

export const ABOUT_DATA: AboutSectionConfig = {
  heading: "ABOUT ME",
  paragraphs: [
    "Hi, I'm Vicky Bhelave, a Full-Stack Developer from Gondia, Maharashtra, India. I'm currently pursuing a Software Development course at NavGurukul Foundation, Dharamshala, where I've spent over a year learning programming and building real-world applications.",
    "I have worked on 4 live web projects and gained practical experience through my internship at TrivoTours. My technical skills include React.js, Next.js, JavaScript, Node.js, Express.js, MongoDB, Firebase, and Python.",
    "I'm passionate about full-stack development, AI-assisted coding, and problem-solving. My goal is to become a skilled Software Engineer and build impactful digital products."
  ],
  primaryCtaText: "Explore 4 Live Projects",
  secondaryCtaText: "Get In Touch",
  downloadCvText: "Download CV",
  viewResumeText: "View Resume",
  metrics: [
    { value: "4+", labelLine1: "Months", labelLine2: "experience" },
    { value: "20+", labelLine1: "Projects", labelLine2: "completed" },
    { value: "15+", labelLine1: "Skills", labelLine2: "mastered" }
  ]
};

export const CMS_SKILLS: CmsSkillItem[] = [
  { id: "html5", name: "HTML5", category: "FULL_STACK", iconName: "SiHtml5", color: "#E34F26", visible: true },
  { id: "css3", name: "CSS3", category: "FULL_STACK", iconName: "SiCss", color: "#1572B6", visible: true },
  { id: "tailwind", name: "Tailwind CSS", category: "FULL_STACK", iconName: "SiTailwindcss", color: "#06B6D4", visible: true },
  { id: "javascript", name: "JavaScript (ES6+)", category: "FULL_STACK", iconName: "SiJavascript", color: "#F7DF1E", visible: true },
  { id: "react", name: "React.js", category: "FULL_STACK", iconName: "SiReact", color: "#00D8FF", visible: true },
  { id: "nodejs", name: "Node.js", category: "FULL_STACK", iconName: "SiNodedotjs", color: "#539E43", visible: true },
  { id: "express", name: "Express.js", category: "FULL_STACK", iconName: "SiExpress", color: "#18181b", visible: true },
  { id: "mongodb", name: "MongoDB", category: "FULL_STACK", iconName: "SiMongodb", color: "#47A248", visible: true },
  { id: "wordpress", name: "WordPress", category: "FULL_STACK", iconName: "SiWordpress", color: "#21759B", visible: true },
  { id: "python", name: "Python", category: "FULL_STACK", iconName: "SiPython", color: "#3776AB", visible: true },
  { id: "numpy", name: "NumPy", category: "FULL_STACK", iconName: "SiNumpy", color: "#013243", visible: true },
  { id: "streamlit", name: "Streamlit", category: "FULL_STACK", iconName: "SiStreamlit", color: "#FF4B4B", visible: true },
  { id: "git", name: "Git", category: "TOOLS_DEPLOYMENT", iconName: "SiGit", color: "#F05032", visible: true },
  { id: "github", name: "GitHub", category: "TOOLS_DEPLOYMENT", iconName: "SiGithub", color: "#18181b", visible: true },
  { id: "vscode", name: "VS Code", category: "TOOLS_DEPLOYMENT", iconName: "VscVscode", color: "#007ACC", visible: true },
  { id: "vercel", name: "Vercel", category: "TOOLS_DEPLOYMENT", iconName: "SiVercel", color: "#18181b", visible: true },
  { id: "netlify", name: "Netlify", category: "TOOLS_DEPLOYMENT", iconName: "SiNetlify", color: "#00C7B7", visible: true },
  { id: "render", name: "Render", category: "TOOLS_DEPLOYMENT", iconName: "SiRender", color: "#18181b", visible: true },
  { id: "windsurf", name: "Windsurf", category: "TOOLS_DEPLOYMENT", iconName: "SiWindsurf", color: "#00C7B7", visible: true },
  { id: "antigravity", name: "Antigravity", category: "TOOLS_DEPLOYMENT", iconName: "Antigravity", color: "#FF6A00", visible: true }
];

export const SERVICES_DATA: ServiceItem[] = [
  { id: "srv-01", number: "01", title: "Full-Stack Web Development", description: "End-to-end web application development combining responsive user interfaces, scalable server logic, APIs, and databases.", technologies: ["React.js", "Next.js", "Node.js", "MongoDB"], iconName: "Layers", visible: true },
  { id: "srv-02", number: "02", title: "Frontend Development", description: "Clean, interactive, and fast user interfaces built with modern components, semantic markup, and smooth user experiences.", technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"], iconName: "Layout", visible: true },
  { id: "srv-03", number: "03", title: "Backend Development", description: "Reliable server-side architecture, authentication flows, business logic, and secure data handling for web applications.", technologies: ["Node.js", "Express.js", "Authentication", "Security"], iconName: "Server", visible: true },
  { id: "srv-04", number: "04", title: "React.js Development", description: "Modular single-page applications and reusable UI component systems engineered for speed and maintainability.", technologies: ["React.js", "Hooks", "State Management", "TypeScript"], iconName: "Code2", visible: true },
  { id: "srv-05", number: "05", title: "Next.js Development", description: "Modern Next.js websites with server-side rendering, fast page transitions, and search-friendly routing.", technologies: ["Next.js", "SSR", "App Router", "SEO"], iconName: "Globe", visible: true },
  { id: "srv-06", number: "06", title: "Node.js & Express.js Development", description: "Lightweight, scalable backend services and middleware built with Node.js and Express.js for production workloads.", technologies: ["Node.js", "Express.js", "Middleware", "Async I/O"], iconName: "Terminal", visible: true },
  { id: "srv-07", number: "07", title: "REST API Development & Integration", description: "Well-structured RESTful APIs and seamless integration of third-party services, webhooks, and external platforms.", technologies: ["REST APIs", "JSON", "Webhooks", "Postman"], iconName: "Workflow", visible: true },
  { id: "srv-08", number: "08", title: "MongoDB Database Design & Management", description: "Structured database schemas, efficient indexing, CRUD operations, and reliable data modeling in MongoDB.", technologies: ["MongoDB", "Mongoose", "Schemas", "Indexing"], iconName: "Database", visible: true },
  { id: "srv-09", number: "09", title: "Responsive Website Development", description: "Mobile-first websites designed to look crisp and work smoothly across phones, tablets, laptops, and large displays.", technologies: ["Mobile-First", "Flexbox", "CSS Grid", "Tailwind CSS"], iconName: "Laptop", visible: true },
  { id: "srv-10", number: "10", title: "Custom Admin Dashboard Development", description: "Intuitive admin panels that let teams easily update website text, images, products, and content without touching code.", technologies: ["Admin UI", "CMS Controls", "Role Access", "Analytics"], iconName: "Sliders", visible: true },
  { id: "srv-11", number: "11", title: "Custom Web Application Development", description: "Tailored web applications built around your exact business workflow, user roles, and real-time feature requirements.", technologies: ["Custom Logic", "MERN Stack", "Firebase", "Socket.IO"], iconName: "AppWindow", visible: true },
  { id: "srv-12", number: "12", title: "Payment Gateway Integration", description: "Secure online checkout flows, payment verification webhooks, and order status handling for digital services and stores.", technologies: ["Checkout Flows", "Webhooks", "Verification", "APIs"], iconName: "CreditCard", visible: true },
  { id: "srv-13", number: "13", title: "Website Deployment & Hosting", description: "Production builds, domain configuration, environment setup, and smooth cloud deployment with continuous updates.", technologies: ["Vercel", "Render", "GitHub", "Custom Domains"], iconName: "Rocket", visible: true },
  { id: "srv-14", number: "14", title: "Website Maintenance & Bug Fixing", description: "Fast troubleshooting, UI layout repairs, performance cleanup, dependency updates, and ongoing technical support.", technologies: ["Debugging", "UI Fixes", "Performance", "Updates"], iconName: "Wrench", visible: true },
  { id: "srv-15", number: "15", title: "SEO Optimization", description: "Clean semantic HTML, metadata tuning, Core Web Vitals improvements, and search-engine visibility enhancements.", technologies: ["Meta Tags", "Core Web Vitals", "Semantic HTML", "Analytics"], iconName: "TrendingUp", visible: true }
];

export const CONTACT_DATA: ContactSectionConfig = {
  heading: "Contact Me.",
  formHeading: "Send Me A Message",
  address: "AT : Ghatkuroda, Tirora, Gondiya, Maharashtra – 441911",
  pinCode: "PIN: 441911",
  phones: [
    { label: "Call / WhatsApp", number: "+91 9272150600", raw: "919272150600" },
    { label: "Call / WhatsApp", number: "+91 8007316645", raw: "918007316645" }
  ],
  personalEmail: "bhelavevicky66@gmail.com",
  supportEmail: "vickybhelave25@navgurukul.org",
  instagram: "https://www.instagram.com/vicky_bhelave",
  whatsapp: "https://wa.me/919272150600",
  linkedin: "https://linkedin.com/in/vickybhelave",
  github: "https://github.com/vickybhelave",
  socialNoteLine1: "Social Media Seriously",
  socialNoteLine2: "Harm Your Mental Health",
  responseTimeText: "Inbox Active • Replies in < 24h",
  newsletterDefault: true
};

export const FOOTER_DATA: FooterConfig = {
  roleSubtitle: "FULL-STACK DEVELOPER // NAVGURUKUL",
  statusText: "STATUS: ACTIVE",
  locationText: "LOCATION: INDIA",
  availabilityText: "AVAILABLE FOR INTERNSHIPS",
  architectureText: "PORTFOLIO ARCHITECTURE // BUILT WITH REACT 19 & TAILWIND CSS",
  copyrightName: "Vicky Bhelave",
  showSoundToggle: true,
  showAdminLink: true
};

export const BRAND_DATA = {
  titlePrimary: "Port",
  titleAccent: "folio",
  logoUrl: "/favicon.png?v=2"
};

export const UI_SETTINGS: UiSettings = {
  ...DEFAULT_UI_SETTINGS,
  sectionOrder: [...DEFAULT_UI_SETTINGS.sectionOrder],
  sectionVisibility: { ...DEFAULT_UI_SETTINGS.sectionVisibility }
};

export const MEDIA_LIBRARY: MediaAsset[] = [];

export const INITIAL_HUD: HudTelemetry = {
  systemStatus: "𝑶𝑵𝑳𝑰𝑵𝑬",
  location: "𝑰𝑵𝑫𝑰𝑨",
  role: "𝑭𝑼𝑳𝑳-𝑺𝑻𝑨𝑪𝑲 𝑫𝑬𝑽𝑬𝑳𝑶𝑷𝑬𝑹",
  projectsCount: "𝑹𝑬𝑨𝑳-𝑾𝑶𝑹𝑳𝑫 𝑨𝑷𝑷𝑳𝑰𝑪𝑨𝑻𝑰𝑶𝑵𝑺",
  currentStatus: "𝑶𝑷𝑬𝑵 𝑻𝑶 𝑶𝑷𝑷𝑶𝑹𝑻𝑼𝑵𝑰𝑻𝑰𝑬𝑺",
  ping: 18,
  uptime: "99.98%"
};

export function applyPortfolioSnapshot(snapshot: Record<string, any>) {
  if (!snapshot || typeof snapshot !== 'object') return;

  if (snapshot.personalInfo && typeof snapshot.personalInfo === 'object') {
    Object.assign(PERSONAL_INFO, snapshot.personalInfo);
  }

  if (Array.isArray(snapshot.aboutText)) {
    PERSONAL_INFO.aboutText = snapshot.aboutText;
  }

  if (Array.isArray(snapshot.heroMetrics)) {
    HERO_METRICS.splice(0, HERO_METRICS.length, ...snapshot.heroMetrics);
  }

  if (snapshot.about && typeof snapshot.about === 'object') {
    Object.assign(ABOUT_DATA, snapshot.about);
  }

  if (Array.isArray(snapshot.cmsSkills) && snapshot.cmsSkills.length > 0) {
    CMS_SKILLS.splice(0, CMS_SKILLS.length, ...snapshot.cmsSkills);
  }

  if (Array.isArray(snapshot.services) && snapshot.services.length > 0) {
    SERVICES_DATA.splice(0, SERVICES_DATA.length, ...snapshot.services);
  }

  if (Array.isArray(snapshot.navigation)) {
    NAV_LINKS.splice(0, NAV_LINKS.length, ...snapshot.navigation);
  }

  if (Array.isArray(snapshot.projects)) {
    PROJECTS_DATA.splice(0, PROJECTS_DATA.length, ...snapshot.projects);
  }

  if (Array.isArray(snapshot.skills)) {
    SKILL_CATEGORIES.splice(0, SKILL_CATEGORIES.length, ...snapshot.skills);
  }

  if (Array.isArray(snapshot.experience)) {
    EXPERIENCE_DATA.splice(0, EXPERIENCE_DATA.length, ...snapshot.experience);
  }

  if (Array.isArray(snapshot.education)) {
    EDUCATION_DATA.splice(0, EDUCATION_DATA.length, ...snapshot.education);
  }

  if (Array.isArray(snapshot.certificates)) {
    CERTIFICATES_DATA.splice(0, CERTIFICATES_DATA.length, ...snapshot.certificates);
  }

  if (snapshot.contact && typeof snapshot.contact === 'object') {
    Object.assign(CONTACT_DATA, snapshot.contact);
    Object.assign(PERSONAL_INFO as any, snapshot.contact);
  }

  if (snapshot.footer && typeof snapshot.footer === 'object') {
    Object.assign(FOOTER_DATA, snapshot.footer);
  }

  if (snapshot.brand && typeof snapshot.brand === 'object') {
    Object.assign(BRAND_DATA, snapshot.brand);
  }

  if (snapshot.uiSettings && typeof snapshot.uiSettings === 'object') {
    Object.assign(UI_SETTINGS, {
      ...DEFAULT_UI_SETTINGS,
      ...snapshot.uiSettings,
      sectionOrder: Array.isArray(snapshot.uiSettings.sectionOrder)
        ? snapshot.uiSettings.sectionOrder
        : DEFAULT_UI_SETTINGS.sectionOrder,
      sectionVisibility: {
        ...DEFAULT_UI_SETTINGS.sectionVisibility,
        ...(snapshot.uiSettings.sectionVisibility || {})
      }
    });
    applyUiSettings(UI_SETTINGS);
  }

  if (Array.isArray(snapshot.mediaLibrary)) {
    MEDIA_LIBRARY.splice(0, MEDIA_LIBRARY.length, ...snapshot.mediaLibrary);
  }

  if (snapshot.theme && typeof snapshot.theme === 'object' && typeof document !== 'undefined') {
    const root = document.documentElement;
    Object.entries(snapshot.theme).forEach(([key, value]) => {
      if (typeof value === 'string') {
        root.style.setProperty(`--${key}`, value);
      }
    });
  }
}

export function getPortfolioSnapshot(): PortfolioSnapshot {
  return JSON.parse(
    JSON.stringify({
      personalInfo: PERSONAL_INFO,
      heroMetrics: HERO_METRICS,
      about: ABOUT_DATA,
      cmsSkills: CMS_SKILLS,
      projects: PROJECTS_DATA,
      skills: SKILL_CATEGORIES,
      experience: EXPERIENCE_DATA,
      education: EDUCATION_DATA,
      certificates: CERTIFICATES_DATA,
      services: SERVICES_DATA,
      contact: CONTACT_DATA,
      footer: FOOTER_DATA,
      navigation: NAV_LINKS,
      brand: BRAND_DATA,
      uiSettings: UI_SETTINGS,
      mediaLibrary: MEDIA_LIBRARY
    })
  ) as PortfolioSnapshot;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "calcchat",
    number: "01",
    title: "CalcChat",
    tagline: "Private Messaging & Communication Platform",
    description: "",
    fullDescription: "CalcChat is a modern, full-stack private messaging platform that combines a secret calculator vault with real-time communication features. It allows users to access private conversations through a calculator-based interface while providing secure and seamless communication. The platform supports one-to-one and group messaging, voice and video calling, media sharing, and end-to-end encrypted communication. It also includes user authentication, friend management, profiles, stories, and advanced message privacy features to deliver a smooth and convenient communication experience.",
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Firebase",
      "Tailwind CSS"
    ],
    liveUrl: "https://calc-chat-ten.vercel.app/",
    githubUrl: "https://github.com/vickybhelave/calc-chat",
    image: "/src/assets/images/calcchat_real_preview.jpg",
    images: [
      "/src/assets/images/calcchat_real_preview.jpg"
    ],
    role: "Full-Stack Developer",
    status: "PRODUCTION",
    architectureHighlights: [
      "Private Calculator-Based Access",
      "User Authentication & Account Management",
      "One-to-One Real-Time Messaging",
      "Group Chats & Group Management",
      "Voice and Video Calling",
      "End-to-End Encrypted Messaging",
      "Image, Video & Media Sharing",
      "Friend Requests & Blocking",
      "User Profiles and Stories",
      "Message Reply, Forward & Save",
      "View-Once Messages",
      "24-Hour Auto-Delete Messages",
      "Email Verification & Password Recovery",
      "Responsive User Interface"
    ]
  },
  {
    id: "vilo",
    number: "02",
    title: "Vilo",
    tagline: "Online Meeting & Communication Platform",
    description: "",
    fullDescription: "Vilo is a full-stack online meeting and real-time communication platform built with React.js, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB, WebRTC, Firebase, and Gemini AI. It delivers authentication, instant meetings, calendar booking, participant management, HD video/audio calls, screen sharing, group & private chat, Gmail invitations, email reminders, notifications, live captions, multilingual translation, polls, AI meeting summaries, attendance tracking, and recurring meeting scheduling.",
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "WebRTC",
      "Firebase",
      "Gemini AI"
    ],
    liveUrl: "https://vilo-meeting-platform.vercel.app/",
    githubUrl: "https://github.com/vickybhelave",
    image: "/src/assets/images/preview_vilo_meeting_platform.jpg",
    images: [
      "/src/assets/images/preview_vilo_meeting_platform.jpg"
    ],
    role: "Full-Stack Developer",
    status: "PRODUCTION",
    architectureHighlights: [
      "User Authentication & Participant Management",
      "Instant Meetings & Calendar Booking",
      "Real-Time WebRTC Video & Audio Calls",
      "HD Screen Sharing & Media Controls",
      "Group & Private Real-Time Chat",
      "Gmail Invitations & Email Reminders",
      "Push & In-App Meeting Notifications",
      "Live Captions & Multilingual Translation",
      "Interactive Live Polls & Engagement",
      "Gemini AI Meeting Summaries",
      "Automated Attendance Tracking",
      "Recurring Meeting Scheduling"
    ]
  },
  {
    id: "github-profile-finder",
    number: "03",
    title: "GitHub Profile Finder",
    tagline: "Real-Time GitHub Developer Search & Profile Explorer",
    description: "An interactive developer explorer web app that fetches live GitHub user profiles, repository counts, followers, following stats, and profile details using the GitHub REST API.",
    fullDescription: "A fast, modern GitHub Profile Explorer built with React, Tailwind CSS, and the GitHub REST API. Users can search any GitHub username in real time to inspect developer avatars, bios, public repositories, followers, following metrics, and jump directly to their GitHub profiles through a sleek dark interface deployed on Vercel.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "GitHub REST API",
      "Vercel"
    ],
    liveUrl: "https://github-profile-explorer-black.vercel.app/",
    githubUrl: "https://github.com/vickybhelave",
    image: "/src/assets/images/preview_github_profile_finder.jpg",
    images: [
      "/src/assets/images/preview_github_profile_finder.jpg"
    ],
    role: "Frontend Developer",
    status: "DEPLOYED",
    architectureHighlights: [
      "Instant GitHub username search powered by live GitHub REST API",
      "Real-time display of Repositories, Followers, and Following stats",
      "Clean dark-slate responsive UI with Tailwind CSS & Inter typography",
      "Direct external link integration to inspect full developer profiles"
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "𝑭𝒓𝒐𝒏𝒕𝒆𝒏𝒅 𝑬𝒏𝒈𝒊𝒏𝒆𝒆𝒓𝒊𝒏𝒈",
    code: "𝑭𝑹𝑶𝑵𝑻𝑬𝑵𝑫_𝑴𝑶𝑫",
    description: "𝑴𝒐𝒅𝒆𝒓𝒏 𝒄𝒐𝒎𝒑𝒐𝒏𝒆𝒏𝒕 𝒂𝒓𝒄𝒉𝒊𝒕𝒆𝒄𝒕𝒖𝒓𝒆𝒔, 𝒓𝒆𝒂𝒄𝒕𝒊𝒗𝒆 𝒔𝒕𝒂𝒕𝒆𝒔, 𝒂𝒏𝒅 𝒇𝒍𝒖𝒊𝒅 𝒓𝒆𝒔𝒑𝒐𝒏𝒔𝒊𝒗𝒆 𝒅𝒆𝒔𝒊𝒈𝒏.",
    skills: [
      { 
        name: "𝑹𝒆𝒂𝒄𝒕.𝒋𝒔", 
        focus: "𝑪𝒐𝒎𝒑𝒐𝒏𝒆𝒏𝒕 𝒂𝒓𝒄𝒉𝒊𝒕𝒆𝒄𝒕𝒖𝒓𝒆, 𝒉𝒐𝒐𝒌𝒔, 𝒔𝒕𝒂𝒕𝒆 𝒍𝒊𝒇𝒆𝒄𝒚𝒄𝒍𝒆 & 𝒅𝒚𝒏𝒂𝒎𝒊𝒄 𝑺𝑷𝑨𝒔", 
        iconName: "𝑺𝒊𝑹𝒆𝒂𝒄𝒕",
        color: "#61DAFB",
        proficiency: 95,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑹𝒆𝒂𝒄𝒕 19", "𝑪𝒖𝒔𝒕𝒐𝒎 𝑯𝒐𝒐𝒌𝒔", "𝑺𝒕𝒂𝒕𝒆 𝑳𝒊𝒇𝒆𝒄𝒚𝒄𝒍𝒆"]
      },
      { 
        name: "𝑵𝒆𝒙𝒕.𝒋𝒔", 
        focus: "𝑺𝑺𝑹, 𝑺𝑺𝑮, 𝒂𝒑𝒑 𝒓𝒐𝒖𝒕𝒊𝒏𝒈, 𝒉𝒚𝒅𝒓𝒂𝒕𝒊𝒐𝒏 & 𝒘𝒆𝒃 𝒑𝒆𝒓𝒇𝒐𝒓𝒎𝒂𝒏𝒄𝒆", 
        iconName: "𝑺𝒊𝑵𝒆𝒙𝒕𝒅𝒐𝒕𝒋𝒔",
        color: "#FFFFFF",
        proficiency: 90,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑨𝒑𝒑 𝑹𝒐𝒖𝒕𝒆𝒓", "𝑺𝑺𝑹 / 𝑺𝑺𝑮", "𝑨𝑷𝑰 𝑹𝒐𝒖𝒕𝒆𝒔"]
      },
      { 
        name: "𝑻𝒚𝒑𝒆𝑺𝒄𝒓𝒊𝒑𝒕", 
        focus: "𝑻𝒚𝒑𝒆 𝒔𝒂𝒇𝒆𝒕𝒚, 𝒊𝒏𝒕𝒆𝒓𝒇𝒂𝒄𝒆𝒔, 𝒔𝒕𝒓𝒊𝒄𝒕 𝒈𝒆𝒏𝒆𝒓𝒊𝒄𝒔 & 𝒔𝒕𝒂𝒕𝒊𝒄 𝒗𝒂𝒍𝒊𝒅𝒂𝒕𝒊𝒐𝒏", 
        iconName: "𝑺𝒊𝑻𝒚𝒑𝒆𝒔𝒄𝒓𝒊𝒑𝒕",
        color: "#3178C6",
        proficiency: 92,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑮𝒆𝒏𝒆𝒓𝒊𝒄𝒔", "𝑺𝒕𝒓𝒊𝒄𝒕 𝑻𝒚𝒑𝒆𝒔", "𝑰𝒏𝒕𝒆𝒓𝒇𝒂𝒄𝒆𝒔"]
      },
      { 
        name: "𝑱𝒂𝒗𝒂𝑺𝒄𝒓𝒊𝒑𝒕 (𝑬𝑺6+)", 
        focus: "𝑨𝒔𝒚𝒏𝒄𝒉𝒓𝒐𝒏𝒐𝒖𝒔 𝒑𝒓𝒐𝒈𝒓𝒂𝒎𝒎𝒊𝒏𝒈, 𝒄𝒍𝒐𝒔𝒖𝒓𝒆𝒔, 𝒑𝒓𝒐𝒎𝒊𝒔𝒆𝒔 & 𝒎𝒐𝒅𝒆𝒓𝒏 𝑫𝑶𝑴", 
        iconName: "𝑺𝒊𝑱𝒂𝒗𝒂𝒔𝒄𝒓𝒊𝒑𝒕",
        color: "#F7DF1E",
        proficiency: 95,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑬𝑺6+", "𝑨𝒔𝒚𝒏𝒄 / 𝑨𝒘𝒂𝒊𝒕", "𝑬𝒗𝒆𝒏𝒕 𝑳𝒐𝒐𝒑"]
      },
      { 
        name: "𝑻𝒂𝒊𝒍𝒘𝒊𝒏𝒅 𝑪𝑺𝑺", 
        focus: "𝑫𝒆𝒔𝒊𝒈𝒏 𝒔𝒚𝒔𝒕𝒆𝒎𝒔, 𝒖𝒕𝒊𝒍𝒊𝒕𝒚-𝒇𝒊𝒓𝒔𝒕 𝒔𝒕𝒚𝒍𝒊𝒏𝒈, 𝒈𝒓𝒊𝒅/𝒇𝒍𝒆𝒙 & 𝒂𝒏𝒊𝒎𝒂𝒕𝒊𝒐𝒏𝒔", 
        iconName: "𝑺𝒊𝑻𝒂𝒊𝒍𝒘𝒊𝒏𝒅𝒄𝒔𝒔",
        color: "#38BDF8",
        proficiency: 94,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑹𝒆𝒔𝒑𝒐𝒏𝒔𝒊𝒗𝒆", "𝑪𝒖𝒔𝒕𝒐𝒎 𝑫𝒆𝒔𝒊𝒈𝒏", "𝑴𝒊𝒄𝒓𝒐-𝒂𝒏𝒊𝒎𝒂𝒕𝒊𝒐𝒏𝒔"]
      },
      { 
        name: "𝑯𝑻𝑴𝑳5", 
        focus: "𝑺𝒆𝒎𝒂𝒏𝒕𝒊𝒄 𝒎𝒂𝒓𝒌𝒖𝒑, 𝒂𝒄𝒄𝒆𝒔𝒔𝒊𝒃𝒊𝒍𝒊𝒕𝒚 (𝒂11𝒚) & 𝒎𝒐𝒅𝒆𝒓𝒏 𝒃𝒓𝒐𝒘𝒔𝒆𝒓 𝑨𝑷𝑰𝒔", 
        iconName: "𝑺𝒊𝑯𝒕𝒎𝒍5",
        color: "#E34F26",
        proficiency: 96,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑺𝒆𝒎𝒂𝒏𝒕𝒊𝒄 𝑯𝑻𝑴𝑳", "𝑨𝒄𝒄𝒆𝒔𝒔𝒊𝒃𝒊𝒍𝒊𝒕𝒚", "𝑴𝒐𝒅𝒆𝒓𝒏 𝑫𝑶𝑴"]
      },
      { 
        name: "𝑪𝑺𝑺3", 
        focus: "𝑭𝒍𝒆𝒙𝒃𝒐𝒙, 𝑪𝑺𝑺 𝑮𝒓𝒊𝒅 𝒍𝒂𝒚𝒐𝒖𝒕𝒔, 𝒌𝒆𝒚𝒇𝒓𝒂𝒎𝒆 𝒕𝒓𝒂𝒏𝒔𝒊𝒕𝒊𝒐𝒏𝒔 & 𝒈𝒍𝒂𝒔𝒔𝒎𝒐𝒓𝒑𝒉𝒊𝒔𝒎", 
        iconName: "𝑺𝒊𝑪𝒔𝒔",
        color: "#1572B6",
        proficiency: 92,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑭𝒍𝒆𝒙𝒃𝒐𝒙", "𝑪𝑺𝑺 𝑮𝒓𝒊𝒅", "𝑻𝒓𝒂𝒏𝒔𝒇𝒐𝒓𝒎𝒔"]
      }
    ]
  },
  {
    category: "𝑩𝒂𝒄𝒌𝒆𝒏𝒅 & 𝑺𝒚𝒔𝒕𝒆𝒎𝒔",
    code: "𝑩𝑨𝑪𝑲𝑬𝑵𝑫_𝑪𝑶𝑹𝑬",
    description: "𝑺𝒄𝒂𝒍𝒂𝒃𝒍𝒆 𝒔𝒆𝒓𝒗𝒆𝒓 𝒓𝒖𝒏𝒕𝒊𝒎𝒆𝒔, 𝑹𝑬𝑺𝑻𝒇𝒖𝒍 𝑨𝑷𝑰 𝒆𝒏𝒅𝒑𝒐𝒊𝒏𝒕𝒔, 𝒂𝒏𝒅 𝒓𝒆𝒂𝒍-𝒕𝒊𝒎𝒆 𝒄𝒐𝒎𝒎𝒖𝒏𝒊𝒄𝒂𝒕𝒊𝒐𝒏.",
    skills: [
      { 
        name: "𝑵𝒐𝒅𝒆.𝒋𝒔", 
        focus: "𝑬𝒗𝒆𝒏𝒕-𝒅𝒓𝒊𝒗𝒆𝒏 𝒓𝒖𝒏𝒕𝒊𝒎𝒆, 𝒔𝒕𝒓𝒆𝒂𝒎𝒔, 𝒔𝒆𝒓𝒗𝒆𝒓 𝒘𝒐𝒓𝒌𝒇𝒍𝒐𝒘𝒔 & 𝑰/𝑶 𝒉𝒂𝒏𝒅𝒍𝒊𝒏𝒈", 
        iconName: "𝑺𝒊𝑵𝒐𝒅𝒆𝒅𝒐𝒕𝒋𝒔",
        color: "#5FA04E",
        proficiency: 92,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑬𝒗𝒆𝒏𝒕 𝑳𝒐𝒐𝒑", "𝑺𝒕𝒓𝒆𝒂𝒎𝒔", "𝑽8 𝑬𝒏𝒈𝒊𝒏𝒆"]
      },
      { 
        name: "𝑬𝒙𝒑𝒓𝒆𝒔𝒔.𝒋𝒔", 
        focus: "𝑹𝑬𝑺𝑻𝒇𝒖𝒍 𝒂𝒓𝒄𝒉𝒊𝒕𝒆𝒄𝒕𝒖𝒓𝒆, 𝒄𝒖𝒔𝒕𝒐𝒎 𝒎𝒊𝒅𝒅𝒍𝒆𝒘𝒂𝒓𝒆 𝒑𝒊𝒑𝒆𝒍𝒊𝒏𝒆𝒔 & 𝒓𝒐𝒖𝒕𝒊𝒏𝒈", 
        iconName: "𝑺𝒊𝑬𝒙𝒑𝒓𝒆𝒔𝒔",
        color: "#E2E8F0",
        proficiency: 94,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑴𝒊𝒅𝒅𝒍𝒆𝒘𝒂𝒓𝒆", "𝑹𝑬𝑺𝑻", "𝑪𝒐𝒏𝒕𝒓𝒐𝒍𝒍𝒆𝒓𝒔"]
      },
      { 
        name: "𝑺𝒐𝒄𝒌𝒆𝒕.𝑰𝑶", 
        focus: "𝑩𝒊-𝒅𝒊𝒓𝒆𝒄𝒕𝒊𝒐𝒏𝒂𝒍 𝒓𝒆𝒂𝒍-𝒕𝒊𝒎𝒆 𝒆𝒗𝒆𝒏𝒕𝒔, 𝒄𝒉𝒂𝒕 𝒓𝒐𝒐𝒎𝒔 & 𝒄𝒐𝒏𝒏𝒆𝒄𝒕𝒊𝒐𝒏 𝒔𝒕𝒂𝒕𝒆", 
        iconName: "𝑺𝒊𝑺𝒐𝒄𝒌𝒆𝒕𝒅𝒐𝒕𝒊𝒐",
        color: "#FFFFFF",
        proficiency: 90,
        level: "𝑷𝒓𝒐𝒇𝒊𝒄𝒊𝒆𝒏𝒕",
        tags: ["𝑾𝒆𝒃𝑺𝒐𝒄𝒌𝒆𝒕𝒔", "𝑹𝒐𝒐𝒎𝒔", "𝑹𝒆𝒂𝒍-𝑻𝒊𝒎𝒆"]
      },
      { 
        name: "𝑾𝒆𝒃𝑹𝑻𝑪", 
        focus: "𝑷𝒆𝒆𝒓-𝒕𝒐-𝒑𝒆𝒆𝒓 𝒂𝒖𝒅𝒊𝒐/𝒗𝒊𝒅𝒆𝒐 𝒔𝒕𝒓𝒆𝒂𝒎𝒊𝒏𝒈, 𝒅𝒂𝒕𝒂 𝒄𝒉𝒂𝒏𝒏𝒆𝒍𝒔 & 𝑰𝑪𝑬 𝒔𝒊𝒈𝒏𝒂𝒍𝒊𝒏𝒈", 
        iconName: "𝑺𝒊𝑾𝒆𝒃𝒓𝒕𝒄",
        color: "#FF6A00",
        proficiency: 86,
        level: "𝑷𝒓𝒐𝒇𝒊𝒄𝒊𝒆𝒏𝒕",
        tags: ["𝑷2𝑷", "𝑽𝒐𝒊𝒄𝒆 & 𝑽𝒊𝒅𝒆𝒐 𝑪𝒂𝒍𝒍", "𝑫𝒂𝒕𝒂 𝑪𝒉𝒂𝒏𝒏𝒆𝒍𝒔"]
      },
      { 
        name: "𝑹𝑬𝑺𝑻 𝑨𝑷𝑰𝒔", 
        focus: "𝑺𝒄𝒂𝒍𝒂𝒃𝒍𝒆 𝒆𝒏𝒅𝒑𝒐𝒊𝒏𝒕 𝒅𝒆𝒔𝒊𝒈𝒏, 𝒔𝒕𝒂𝒕𝒖𝒔 𝒄𝒐𝒏𝒕𝒓𝒂𝒄𝒕𝒔, 𝒗𝒂𝒍𝒊𝒅𝒂𝒕𝒊𝒐𝒏 & 𝒂𝒖𝒕𝒉 𝒈𝒖𝒂𝒓𝒅𝒔", 
        iconName: "𝑵𝒆𝒕𝒘𝒐𝒓𝒌",
        color: "#38BDF8",
        proficiency: 94,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑯𝑻𝑻𝑷 / 𝑹𝑬𝑺𝑻", "𝑱𝑺𝑶𝑵", "𝑱𝑾𝑻 𝑨𝒖𝒕𝒉"]
      }
    ]
  },
  {
    category: "𝑫𝒂𝒕𝒂𝒃𝒂𝒔𝒆𝒔 & 𝑪𝒍𝒐𝒖𝒅 𝑺𝒕𝒐𝒓𝒂𝒈𝒆",
    code: "𝑫𝑨𝑻𝑨𝑩𝑨𝑺𝑬_𝑺𝑽𝑪",
    description: "𝑷𝒆𝒓𝒔𝒊𝒔𝒕𝒆𝒏𝒕 𝒅𝒂𝒕𝒂 𝒔𝒕𝒓𝒖𝒄𝒕𝒖𝒓𝒆𝒔, 𝒅𝒐𝒄𝒖𝒎𝒆𝒏𝒕 𝒅𝒂𝒕𝒂𝒃𝒂𝒔𝒆𝒔, 𝒂𝒏𝒅 𝒄𝒍𝒐𝒖𝒅 𝒎𝒆𝒅𝒊𝒂 𝒅𝒆𝒍𝒊𝒗𝒆𝒓𝒚.",
    skills: [
      { 
        name: "𝑴𝒐𝒏𝒈𝒐𝑫𝑩", 
        focus: "𝑴𝒐𝒏𝒈𝒐𝒐𝒔𝒆 𝒎𝒐𝒅𝒆𝒍𝒔, 𝒂𝒈𝒈𝒓𝒆𝒈𝒂𝒕𝒊𝒐𝒏𝒔, 𝒊𝒏𝒅𝒆𝒙𝒊𝒏𝒈 & 𝒅𝒐𝒄𝒖𝒎𝒆𝒏𝒕 𝒔𝒄𝒉𝒆𝒎𝒂𝒔", 
        iconName: "𝑺𝒊𝑴𝒐𝒏𝒈𝒐𝒅𝒃",
        color: "#47A248",
        proficiency: 92,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑴𝒐𝒏𝒈𝒐𝒐𝒔𝒆", "𝑨𝒈𝒈𝒓𝒆𝒈𝒂𝒕𝒊𝒐𝒏𝒔", "𝑰𝒏𝒅𝒆𝒙𝒊𝒏𝒈"]
      },
      { 
        name: "𝑭𝒊𝒓𝒆𝒃𝒂𝒔𝒆", 
        focus: "𝑨𝒖𝒕𝒉𝒆𝒏𝒕𝒊𝒄𝒂𝒕𝒊𝒐𝒏, 𝑭𝒊𝒓𝒆𝒔𝒕𝒐𝒓𝒆 𝒓𝒆𝒂𝒍-𝒕𝒊𝒎𝒆 𝒔𝒚𝒏𝒄, 𝒔𝒆𝒄𝒖𝒓𝒊𝒕𝒚 𝒓𝒖𝒍𝒆𝒔 & 𝒉𝒐𝒔𝒕𝒊𝒏𝒈", 
        iconName: "𝑺𝒊𝑭𝒊𝒓𝒆𝒃𝒂𝒔𝒆",
        color: "#FFCA28",
        proficiency: 90,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑭𝒊𝒓𝒆𝒔𝒕𝒐𝒓𝒆", "𝑨𝒖𝒕𝒉", "𝑹𝒆𝒂𝒍-𝑻𝒊𝒎𝒆 𝑺𝒚𝒏𝒄"]
      },
      { 
        name: "𝑪𝒍𝒐𝒖𝒅𝒊𝒏𝒂𝒓𝒚", 
        focus: "𝑪𝒍𝒐𝒖𝒅 𝒎𝒆𝒅𝒊𝒂 𝒖𝒑𝒍𝒐𝒂𝒅𝒔, 𝒊𝒎𝒂𝒈𝒆/𝒗𝒊𝒅𝒆𝒐 𝒐𝒑𝒕𝒊𝒎𝒊𝒛𝒂𝒕𝒊𝒐𝒏, 𝒕𝒓𝒂𝒏𝒔𝒇𝒐𝒓𝒎𝒂𝒕𝒊𝒐𝒏𝒔 & 𝑪𝑫𝑵", 
        iconName: "𝑺𝒊𝑪𝒍𝒐𝒖𝒅𝒊𝒏𝒂𝒓𝒚",
        color: "#3448C5",
        proficiency: 88,
        level: "𝑷𝒓𝒐𝒇𝒊𝒄𝒊𝒆𝒏𝒕",
        tags: ["𝑴𝒆𝒅𝒊𝒂 𝑪𝑫𝑵", "𝑻𝒓𝒂𝒏𝒔𝒇𝒐𝒓𝒎𝒔", "𝑺𝒆𝒄𝒖𝒓𝒆 𝑼𝒑𝒍𝒐𝒂𝒅𝒔"]
      }
    ]
  },
  {
    category: "𝑷𝒓𝒐𝒈𝒓𝒂𝒎𝒎𝒊𝒏𝒈 & 𝑨𝑰 𝑾𝒐𝒓𝒌𝒇𝒍𝒐𝒘𝒔",
    code: "𝑨𝑰_𝑷𝑹𝑶𝑮𝑹𝑨𝑴𝑴𝑰𝑵𝑮",
    description: "𝑽𝒆𝒓𝒔𝒂𝒕𝒊𝒍𝒆 𝒑𝒓𝒐𝒈𝒓𝒂𝒎𝒎𝒊𝒏𝒈 𝒍𝒂𝒏𝒈𝒖𝒂𝒈𝒆𝒔 𝒂𝒏𝒅 𝒏𝒆𝒙𝒕-𝒈𝒆𝒏 𝑨𝑰 𝒂𝒔𝒔𝒊𝒔𝒕𝒆𝒅 𝒅𝒆𝒗𝒆𝒍𝒐𝒑𝒎𝒆𝒏𝒕 𝒑𝒊𝒑𝒆𝒍𝒊𝒏𝒆𝒔.",
    skills: [
      { 
        name: "𝑷𝒚𝒕𝒉𝒐𝒏", 
        focus: "𝑺𝒄𝒓𝒊𝒑𝒕𝒊𝒏𝒈, 𝒂𝒍𝒈𝒐𝒓𝒊𝒕𝒉𝒎𝒊𝒄 𝒔𝒐𝒍𝒖𝒕𝒊𝒐𝒏𝒔, 𝒅𝒂𝒕𝒂 𝒉𝒂𝒏𝒅𝒍𝒊𝒏𝒈 & 𝒂𝒖𝒕𝒐𝒎𝒂𝒕𝒊𝒐𝒏", 
        iconName: "𝑺𝒊𝑷𝒚𝒕𝒉𝒐𝒏",
        color: "#3776AB",
        proficiency: 88,
        level: "𝑷𝒓𝒐𝒇𝒊𝒄𝒊𝒆𝒏𝒕",
        tags: ["𝑺𝒄𝒓𝒊𝒑𝒕𝒊𝒏𝒈", "𝑫𝒂𝒕𝒂 𝑯𝒂𝒏𝒅𝒍𝒊𝒏𝒈", "𝑶𝑶𝑷"]
      },
      { 
        name: "𝑮𝒐𝒐𝒈𝒍𝒆 𝑮𝒆𝒎𝒊𝒏𝒊 𝑨𝑰", 
        focus: "𝑮𝒆𝒏𝒆𝒓𝒂𝒕𝒊𝒗𝒆 𝑨𝑰 𝑨𝑷𝑰 𝒊𝒏𝒕𝒆𝒈𝒓𝒂𝒕𝒊𝒐𝒏, 𝒎𝒖𝒍𝒕𝒊𝒎𝒐𝒅𝒂𝒍 𝒓𝒆𝒂𝒔𝒐𝒏𝒊𝒏𝒈 & 𝒔𝒎𝒂𝒓𝒕 𝒇𝒆𝒂𝒕𝒖𝒓𝒆𝒔", 
        iconName: "𝑺𝒊𝑮𝒐𝒐𝒈𝒍𝒆𝒈𝒆𝒎𝒊𝒏𝒊",
        color: "#8E75FF",
        proficiency: 92,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑴𝒖𝒍𝒕𝒊𝒎𝒐𝒅𝒂𝒍 𝑳𝑳𝑴", "𝑮𝒆𝒏𝑨𝑰 𝑺𝑫𝑲", "𝑺𝒎𝒂𝒓𝒕 𝑭𝒆𝒂𝒕𝒖𝒓𝒆𝒔"]
      },
      { 
        name: "𝑺𝒕𝒓𝒆𝒂𝒎𝒍𝒊𝒕", 
        focus: "𝑹𝒂𝒑𝒊𝒅 𝒊𝒏𝒕𝒆𝒓𝒂𝒄𝒕𝒊𝒗𝒆 𝒅𝒂𝒕𝒂 𝒂𝒑𝒑𝒔, 𝒑𝒓𝒐𝒕𝒐𝒕𝒚𝒑𝒆𝒔 & 𝒊𝒏𝒕𝒆𝒓𝒂𝒄𝒕𝒊𝒗𝒆 𝒅𝒂𝒔𝒉𝒃𝒐𝒂𝒓𝒅𝒔", 
        iconName: "𝑺𝒊𝑺𝒕𝒓𝒆𝒂𝒎𝒍𝒊𝒕",
        color: "#FF4B4B",
        proficiency: 86,
        level: "𝑷𝒓𝒐𝒇𝒊𝒄𝒊𝒆𝒏𝒕",
        tags: ["𝑫𝒂𝒕𝒂 𝑨𝒑𝒑𝒔", "𝑫𝒂𝒔𝒉𝒃𝒐𝒂𝒓𝒅𝒔", "𝑷𝒓𝒐𝒕𝒐𝒕𝒚𝒑𝒆𝒔"]
      },
      { 
        name: "𝑷𝒓𝒐𝒎𝒑𝒕 𝑬𝒏𝒈𝒊𝒏𝒆𝒆𝒓𝒊𝒏𝒈", 
        focus: "𝑳𝑳𝑴 𝒐𝒓𝒄𝒉𝒆𝒔𝒕𝒓𝒂𝒕𝒊𝒐𝒏, 𝒔𝒕𝒓𝒖𝒄𝒕𝒖𝒓𝒆𝒅 𝒐𝒖𝒕𝒑𝒖𝒕 𝒄𝒐𝒏𝒅𝒊𝒕𝒊𝒐𝒏𝒊𝒏𝒈 & 𝒄𝒉𝒂𝒊𝒏-𝒐𝒇-𝒕𝒉𝒐𝒖𝒈𝒉𝒕", 
        iconName: "𝑺𝒑𝒂𝒓𝒌𝒍𝒆𝒔",
        color: "#FF6A00",
        proficiency: 94,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑺𝒚𝒔𝒕𝒆𝒎 𝑷𝒓𝒐𝒎𝒑𝒕𝒔", "𝑭𝒆𝒘-𝑺𝒉𝒐𝒕", "𝑶𝒓𝒄𝒉𝒆𝒔𝒕𝒓𝒂𝒕𝒊𝒐𝒏"]
      }
    ]
  },
  {
    category: "𝑫𝒆𝒗𝑶𝒑𝒔 & 𝑻𝒐𝒐𝒍𝒄𝒉𝒂𝒊𝒏",
    code: "𝑻𝑶𝑶𝑳𝑺_𝑫𝑬𝑷𝑳𝑶𝒀",
    description: "𝑽𝒆𝒓𝒔𝒊𝒐𝒏 𝒄𝒐𝒏𝒕𝒓𝒐𝒍 𝒘𝒐𝒓𝒌𝒇𝒍𝒐𝒘𝒔, 𝒄𝒍𝒐𝒖𝒅 𝒅𝒆𝒑𝒍𝒐𝒚𝒎𝒆𝒏𝒕𝒔, 𝒂𝒏𝒅 𝑪𝑰/𝑪𝑫 𝒉𝒐𝒔𝒕𝒊𝒏𝒈 𝒑𝒍𝒂𝒕𝒇𝒐𝒓𝒎𝒔.",
    skills: [
      { 
        name: "𝑮𝒊𝒕", 
        focus: "𝑩𝒓𝒂𝒏𝒄𝒉𝒊𝒏𝒈 𝒘𝒐𝒓𝒌𝒇𝒍𝒐𝒘𝒔, 𝒊𝒏𝒕𝒆𝒓𝒂𝒄𝒕𝒊𝒗𝒆 𝒓𝒆𝒃𝒂𝒔𝒆, 𝒔𝒕𝒂𝒈𝒊𝒏𝒈 & 𝒎𝒆𝒓𝒈𝒆 𝒓𝒆𝒔𝒐𝒍𝒖𝒕𝒊𝒐𝒏", 
        iconName: "𝑺𝒊𝑮𝒊𝒕",
        color: "#F05032",
        proficiency: 94,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑩𝒓𝒂𝒏𝒄𝒉𝒊𝒏𝒈", "𝑹𝒆𝒃𝒂𝒔𝒆", "𝑴𝒆𝒓𝒈𝒆 𝑹𝒆𝒔𝒐𝒍𝒖𝒕𝒊𝒐𝒏"]
      },
      { 
        name: "𝑮𝒊𝒕𝑯𝒖𝒃", 
        focus: "𝑹𝒆𝒑𝒐𝒔𝒊𝒕𝒐𝒓𝒚 𝒎𝒂𝒏𝒂𝒈𝒆𝒎𝒆𝒏𝒕, 𝒑𝒖𝒍𝒍 𝒓𝒆𝒒𝒖𝒆𝒔𝒕 𝒓𝒆𝒗𝒊𝒆𝒘𝒔, 𝒄𝒐𝒍𝒍𝒂𝒃𝒐𝒓𝒂𝒕𝒊𝒐𝒏 & 𝒓𝒆𝒍𝒆𝒂𝒔𝒆𝒔", 
        iconName: "𝑺𝒊𝑮𝒊𝒕𝒉𝒖𝒃",
        color: "#F0F6FC",
        proficiency: 94,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑹𝒆𝒑𝒐𝒔𝒊𝒕𝒐𝒓𝒊𝒆𝒔", "𝑷𝑹 𝑹𝒆𝒗𝒊𝒆𝒘𝒔", "𝑪𝒐𝒍𝒍𝒂𝒃𝒐𝒓𝒂𝒕𝒊𝒐𝒏"]
      },
      { 
        name: "𝑷𝒐𝒔𝒕𝒎𝒂𝒏", 
        focus: "𝑨𝑷𝑰 𝒆𝒏𝒅𝒑𝒐𝒊𝒏𝒕 𝒅𝒆𝒃𝒖𝒈𝒈𝒊𝒏𝒈, 𝒄𝒐𝒍𝒍𝒆𝒄𝒕𝒊𝒐𝒏 𝒕𝒆𝒔𝒕𝒊𝒏𝒈, 𝒉𝒆𝒂𝒅𝒆𝒓𝒔 & 𝑩𝒆𝒂𝒓𝒆𝒓 𝒕𝒐𝒌𝒆𝒏𝒔", 
        iconName: "𝑺𝒊𝑷𝒐𝒔𝒕𝒎𝒂𝒏",
        color: "#FF6C37",
        proficiency: 90,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑨𝑷𝑰 𝑻𝒆𝒔𝒕𝒊𝒏𝒈", "𝑬𝒏𝒗𝒊𝒓𝒐𝒏𝒎𝒆𝒏𝒕𝒔", "𝑪𝒐𝒍𝒍𝒆𝒄𝒕𝒊𝒐𝒏𝒔"]
      },
      { 
        name: "𝑽𝒆𝒓𝒄𝒆𝒍", 
        focus: "𝑬𝒅𝒈𝒆 𝒅𝒆𝒑𝒍𝒐𝒚𝒎𝒆𝒏𝒕𝒔, 𝒑𝒓𝒐𝒅𝒖𝒄𝒕𝒊𝒐𝒏 𝒑𝒓𝒆𝒗𝒊𝒆𝒘𝒔, 𝒅𝒐𝒎𝒂𝒊𝒏 𝒓𝒐𝒖𝒕𝒊𝒏𝒈 & 𝒂𝒖𝒕𝒐𝒎𝒂𝒕𝒊𝒄 𝒃𝒖𝒊𝒍𝒅𝒔", 
        iconName: "𝑺𝒊𝑽𝒆𝒓𝒄𝒆𝒍",
        color: "#FFFFFF",
        proficiency: 92,
        level: "𝑨𝒅𝒗𝒂𝒏𝒄𝒆𝒅",
        tags: ["𝑬𝒅𝒈𝒆 𝑫𝒆𝒑𝒍𝒐𝒚", "𝑷𝒓𝒐𝒅𝒖𝒄𝒕𝒊𝒐𝒏 𝑷𝒓𝒆𝒗𝒊𝒆𝒘𝒔", "𝑪𝑰/𝑪𝑫"]
      },
      { 
        name: "𝑵𝒆𝒕𝒍𝒊𝒇𝒚", 
        focus: "𝑺𝒕𝒂𝒕𝒊𝒄 𝒄𝒐𝒏𝒕𝒊𝒏𝒖𝒐𝒖𝒔 𝒅𝒆𝒑𝒍𝒐𝒚𝒎𝒆𝒏𝒕 𝒑𝒊𝒑𝒆𝒍𝒊𝒏𝒆𝒔, 𝒄𝒖𝒔𝒕𝒐𝒎 𝒉𝒆𝒂𝒅𝒆𝒓𝒔 & 𝒇𝒐𝒓𝒎 𝒘𝒆𝒃𝒉𝒐𝒐𝒌𝒔", 
        iconName: "𝑺𝒊𝑵𝒆𝒕𝒍𝒊𝒇𝒚",
        color: "#00C7B7",
        proficiency: 88,
        level: "𝑷𝒓𝒐𝒇𝒊𝒄𝒊𝒆𝒏𝒕",
        tags: ["𝑯𝒐𝒔𝒕𝒊𝒏𝒈", "𝑫𝑵𝑺", "𝑩𝒖𝒊𝒍𝒅 𝑯𝒐𝒐𝒌𝒔"]
      },
      { 
        name: "𝑫𝒐𝒄𝒌𝒆𝒓", 
        focus: "𝑪𝒐𝒏𝒕𝒂𝒊𝒏𝒆𝒓𝒊𝒛𝒂𝒕𝒊𝒐𝒏, 𝑫𝒐𝒄𝒌𝒆𝒓𝒇𝒊𝒍𝒆𝒔, 𝒎𝒖𝒍𝒕𝒊-𝒄𝒐𝒏𝒕𝒂𝒊𝒏𝒆𝒓 𝒄𝒐𝒎𝒑𝒐𝒔𝒆 & 𝒅𝒆𝒗 𝒆𝒏𝒗𝒊𝒓𝒐𝒏𝒎𝒆𝒏𝒕𝒔", 
        iconName: "𝑺𝒊𝑫𝒐𝒄𝒌𝒆𝒓",
        color: "#2496ED",
        proficiency: 88,
        level: "𝑷𝒓𝒐𝒇𝒊𝒄𝒊𝒆𝒏𝒕",
        tags: ["𝑪𝒐𝒏𝒕𝒂𝒊𝒏𝒆𝒓𝒔", "𝑰𝒎𝒂𝒈𝒆𝒔", "𝑫𝒐𝒄𝒌𝒆𝒓 𝑪𝒐𝒎𝒑𝒐𝒔𝒆"]
      },
      { 
        name: "𝑳𝒊𝒏𝒖𝒙", 
        focus: "𝑺𝒉𝒆𝒍𝒍 𝒄𝒐𝒎𝒎𝒂𝒏𝒅𝒔, 𝒑𝒂𝒄𝒌𝒂𝒈𝒆 𝒎𝒂𝒏𝒂𝒈𝒆𝒎𝒆𝒏𝒕, 𝒑𝒓𝒐𝒄𝒆𝒔𝒔 𝒉𝒂𝒏𝒅𝒍𝒊𝒏𝒈 & 𝒆𝒏𝒗𝒊𝒓𝒐𝒏𝒎𝒆𝒏𝒕 𝒄𝒐𝒏𝒇𝒊𝒈", 
        iconName: "𝑺𝒊𝑳𝒊𝒏𝒖𝒙",
        color: "#FCC624",
        proficiency: 85,
        level: "𝑷𝒓𝒐𝒇𝒊𝒄𝒊𝒆𝒏𝒕",
        tags: ["𝑩𝒂𝒔𝒉 / 𝑺𝒉𝒆𝒍𝒍", "𝑪𝑳𝑰 𝑨𝒅𝒎𝒊𝒏𝒊𝒔𝒕𝒓𝒂𝒕𝒊𝒐𝒏", "𝑭𝒊𝒍𝒆 𝑺𝒚𝒔𝒕𝒆𝒎𝒔"]
      }
    ]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    company: "TrivoTours",
    position: "Software Development Engineer Intern",
    workMode: "Remote",
    location: "Remote",
    period: "August 2026 – November 2026",
    status: "CURRENT_ROLE",
    description: "Working on full-stack website development, website management, SEO optimization, analytics, and custom admin dashboard development.",
    responsibilities: [
      "Developed and improved responsive website features and user interfaces.",
      "Worked on full-stack development and backend integrations.",
      "Built and managed custom admin panels to manage website content and data without directly editing code.",
      "Implemented SEO improvements to enhance website visibility on search engines.",
      "Worked with Google Analytics and website performance tracking.",
      "Managed website content, pages, images, and other dynamic information through admin dashboards.",
      "Improved website functionality, user experience, and overall performance."
    ],
    projects: [
      { name: "TrivoTours", url: "https://www.trivotours.com/" },
      { name: "Nian Creation", url: "https://www.niancreation.com/" },
      { name: "Used Car Nearby", url: "https://www.usedcarnearby.com/" }
    ],
    technologies: [
      "React.js",
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "SEO Optimization",
      "Google Analytics",
      "Admin Dashboards",
      "Git",
      "GitHub",
      "Vercel",
      "Render"
    ]
  },
  {
    company: "NavGurukul Foundation",
    position: "Life Skills Coordinator",
    workMode: "Remote",
    location: "Dharamshala, Himachal Pradesh, India · Remote",
    period: "Sep 2026 – Dec 2026 · 4 mos",
    status: "COMPLETED_ROLE",
    description: "As a Life Skills Coordinator at NavGurukul Foundation, I contribute to building a positive, inclusive, and engaging campus environment by supporting students in developing essential life skills and soft skills.",
    responsibilities: [
      "Planned and facilitated engaging life skills activities to support students' personal and professional development.",
      "Encouraged student leadership, teamwork, communication, and active participation.",
      "Coordinated student-led initiatives, campus activities, and community engagement.",
      "Promoted an inclusive campus culture through interactive sessions and collaborative activities.",
      "Supported initiatives such as English Communication Days, House Activities, and Council Engagement.",
      "Encouraged students to take ownership, develop confidence, and build leadership skills.",
      "Monitored student participation and supported their overall soft skills development.",
      "Utilized available resources creatively to design meaningful and engaging activities."
    ],
    projects: [],
    technologies: [
      "Leadership Development",
      "Communication Skills",
      "Teamwork",
      "Student Engagement",
      "Campus Culture",
      "Activity Planning",
      "Soft Skills Development",
      "Public Speaking & Facilitation",
      "Event & House Coordination",
      "Community Building"
    ]
  },
  {
    company: "NavGurukul Foundation",
    position: "Discipline Coordinator (DISCO)",
    workMode: "Remote",
    location: "Dharamshala, Himachal Pradesh, India · Remote",
    period: "Jan 2026 – Apr 2026 · 4 mos",
    status: "COMPLETED_ROLE",
    description: "As a Discipline Coordinator (DISCO) at NavGurukul Foundation, I contribute to maintaining a disciplined, respectful, and structured campus environment. I work closely with students, faculty, and the student council to ensure smooth daily operations and promote accountability.",
    responsibilities: [
      "Coordinated daily academic schedules and encouraged students to maintain punctuality and discipline.",
      "Worked with faculty and student council members to manage campus schedules and daily routines.",
      "Helped organize morning exercise schedules and maintain student participation.",
      "Facilitated conflict resolution among students through fair communication, active listening, and mediation.",
      "Maintained campus decorum by promoting discipline, cleanliness, safety, and mutual respect.",
      "Communicated campus rules, guidelines, and non-negotiable policies to students.",
      "Supported fair and transparent decision-making while addressing disciplinary concerns.",
      "Coordinated room and bed reallocation processes to promote fairness and equal opportunities.",
      "Encouraged students to take responsibility for their actions and maintain a positive learning environment."
    ],
    projects: [],
    technologies: [
      "Conflict Resolution",
      "Discipline Management",
      "Decision-Making",
      "Communication",
      "Active Listening",
      "Student Management",
      "Problem Solving",
      "Team Coordination",
      "Leadership",
      "Empathy",
      "Campus Operations"
    ]
  },
  {
    company: "NavGurukul Foundation",
    position: "Health & Hygiene Coordinator",
    workMode: "Remote",
    location: "Dharamshala, Himachal Pradesh, India · Remote",
    period: "Aug 2025 – Dec 2025 · 5 mos",
    status: "COMPLETED_ROLE",
    description: "As a Health & Hygiene Coordinator at NavGurukul Foundation, I contribute to maintaining a healthy, clean, and wellness-focused campus environment. I work towards promoting students' physical well-being, hygiene awareness, and healthy daily routines.",
    responsibilities: [
      "Coordinated campus health and hygiene initiatives to promote a clean and healthy environment.",
      "Monitored campus hygiene standards and encouraged students to follow proper cleanliness practices.",
      "Organized workout sessions and coordinated daily physical fitness activities.",
      "Promoted awareness about personal hygiene, health, and wellness among students.",
      "Coordinated health-related activities and supported students with basic health guidance.",
      "Helped maintain records of health-related supplies and medicine inventory.",
      "Coordinated with relevant team members regarding medical supplies and campus health requirements.",
      "Supported health awareness sessions and initiatives focused on student well-being.",
      "Encouraged students to develop healthy habits, physical fitness, and personal responsibility.",
      "Contributed to maintaining a safe and supportive campus environment."
    ],
    projects: [],
    technologies: [
      "Health & Wellness",
      "Environment, Health, and Safety (EHS)",
      "Hygiene Management",
      "Workout Coordination",
      "Event Coordination",
      "Student Engagement",
      "Student Well-being",
      "Health Awareness",
      "Team Coordination",
      "Communication",
      "Time Management",
      "Campus Management"
    ]
  }
];

export const EDUCATION_DATA = [
  {
    degree: "Software Engineering Course",
    field: "Full-Stack Web Development",
    institution: "NavGurukul Foundation for Social Welfare",
    period: "June 2025 – Present · 1.5+ Years",
    location: "Himachal Pradesh, India",
    grade: "1.5+ Years",
    highlights: [
      "Studying Software Engineering with a focus on full-stack web development, programming fundamentals, and practical project building.",
      "Building responsive, production-oriented frontend and backend web applications using HTML5, CSS3, JavaScript, and React.js.",
      "Developing strong skills in database management, real-world debugging, and practical project development."
    ],
    skillsGained: [
      "Programming Fundamentals",
      "HTML5, CSS3, JavaScript",
      "React.js",
      "Frontend & Backend Development",
      "Full-Stack Web Development",
      "Database Management",
      "Practical Project Development"
    ]
  },
  {
    degree: "Secondary School Certificate (SSC)",
    field: "Class 10th",
    institution: "Z.P. High School & Jr. College",
    period: "July 2024 – March 2025",
    location: "Tirora, Maharashtra, India",
    grade: "Completed (Class 10th)",
    highlights: [
      "Successfully completed Secondary School Education (Class 10th).",
      "Established a strong foundation in Mathematics, Science, and structured problem-solving."
    ],
    skillsGained: [
      "Secondary School Education",
      "Mathematics",
      "Science",
      "Logical Thinking"
    ]
  },
  {
    degree: "Higher Secondary School Certificate (HSC)",
    field: "Class 12th",
    institution: "Maharashtra State Board",
    period: "2026 – Present",
    location: "India",
    grade: "Currently Pursuing Class 12th",
    highlights: [
      "Currently pursuing Higher Secondary Education (Class 12th) alongside my Software Engineering studies.",
      "Balancing academic board coursework with practical full-stack software engineering and project building."
    ],
    skillsGained: [
      "Higher Secondary Education",
      "Class 12th",
      "Maharashtra State Board",
      "Analytical Skills"
    ]
  }
];

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "cert-01",
    title: "Prompt Engineering for ChatGPT",
    issuer: "Vanderbilt University (Coursera)",
    issueDate: "Jul 7, 2026",
    credentialId: "D2R40PZ4568D",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/D2R40PZ4568D",
    badgeCode: "CERT_AI_01",
    description: "Online course authorized by Vanderbilt University and offered through Coursera, covering effective prompt engineering patterns, structured LLM workflows, and ChatGPT problem-solving techniques.",
    skills: ["Prompt Engineering", "ChatGPT", "Generative AI", "LLM Workflows"],
    image: "/src/assets/images/Certificate/Certificate1.png"
  },
  {
    id: "cert-02",
    title: "Learn GitHub Copilot",
    issuer: "Scrimba (Coursera)",
    issueDate: "Jul 19, 2026",
    credentialId: "OV6QK0ECTPYW",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/OV6QK0ECTPYW",
    badgeCode: "CERT_AI_02",
    description: "Online course authorized by Scrimba and offered through Coursera, focused on AI-assisted software development, code generation, and developer productivity with GitHub Copilot.",
    skills: ["GitHub Copilot", "AI Pair Programming", "Code Generation", "Developer Productivity"],
    image: "/src/assets/images/Certificate/Certificate2.png"
  },
  {
    id: "cert-03",
    title: "Legacy Responsive Web Design V8",
    issuer: "freeCodeCamp",
    issueDate: "Nov 6, 2025",
    credentialId: "FCC-RWD-V8",
    verifyUrl: "https://www.freecodecamp.org/certification/vickybhelave/responsive-web-design",
    badgeCode: "CERT_WEB_03",
    description: "Developer certification representing approximately 300 hours of coursework in HTML, CSS, responsive layouts, Flexbox, CSS Grid, and accessible web design.",
    skills: ["HTML5", "CSS3", "Responsive Web Design", "Flexbox", "CSS Grid"],
    image: "/src/assets/images/Certificate/Certificate3.png"
  },
  {
    id: "cert-04",
    title: "Introduction to HTML5",
    issuer: "University of Michigan (Coursera)",
    issueDate: "Jul 16, 2026",
    credentialId: "RAXAS2VCGX3K",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/RAXAS2VCGX3K",
    badgeCode: "CERT_HTML_04",
    description: "Online course authorized by University of Michigan and offered through Coursera, covering semantic HTML5 markup, document structure, and web accessibility best practices.",
    skills: ["HTML5", "Semantic Markup", "Web Accessibility", "Document Structure"],
    image: "/src/assets/images/Certificate/Certificate4.png"
  },
  {
    id: "cert-05",
    title: "Introduction to CSS3",
    issuer: "University of Michigan (Coursera)",
    issueDate: "Jul 30, 2026",
    credentialId: "59B810GXHOOZ",
    verifyUrl: "https://www.coursera.org/account/accomplishments/verify/59B810GXHOOZ",
    badgeCode: "CERT_CSS_05",
    description: "Online course authorized by University of Michigan and offered through Coursera, covering CSS3 styling, selectors, the box model, positioning, and responsive layout techniques.",
    skills: ["CSS3", "Box Model", "Responsive Layouts", "Web Styling"],
    image: "/src/assets/images/Certificate/Certificate5.png"
  }
];

export const NAV_LINKS: NavItemConfig[] = [
  { id: 'hero', number: '01', label: '𝑯𝒐𝒎𝒆' },
  { id: 'about', number: '02', label: '𝑨𝒃𝒐𝒖𝒕' },
  { id: 'skills', number: '03', label: '𝑺𝒌𝒊𝒍𝒍𝒔' },
  { id: 'projects', number: '04', label: '𝑷𝒓𝒐𝒋𝒆𝒄𝒕𝒔' },
  { id: 'services', number: '05', label: '𝑺𝒆𝒓𝒗𝒊𝒄𝒆𝒔' },
  { id: 'experience', number: '06', label: '𝑬𝒙𝒑𝒆𝒓𝒊𝒆𝒏𝒄𝒆' },
  { id: 'education', number: '07', label: '𝑬𝒅𝒖𝒄𝒂𝒕𝒊𝒐𝒏' },
  { id: 'certificates', number: '08', label: '𝑪𝒆𝒓𝒕𝒊𝒇𝒊𝒄𝒂𝒕𝒆𝒔' },
  { id: 'contact', number: '09', label: '𝑪𝒐𝒏𝒕𝒂𝒄𝒕' }
];

export interface SectionMeta {
  number: string;
  label: string;
  hudTitle: string;
  code: string;
  tagline: string;
}

export const SECTION_METADATA: Record<string, SectionMeta> = {
  hero: {
    number: "01",
    label: "𝑯𝑶𝑴𝑬 𝑷𝒂𝒈𝒆",
    hudTitle: "𝑯𝑶𝑴𝑬 𝑷𝒂𝒈𝒆",
    code: "𝑺𝑬𝑪_01_𝑪𝑶𝑹𝑬",
    tagline: "𝑺𝒀𝑺𝑻𝑬𝑴 𝑰𝑵𝑰𝑻𝑰𝑨𝑳𝑰𝒁𝑬𝑫 // 𝑷𝑹𝑰𝑴𝑨𝑹𝒀 𝑯𝑼𝑫"
  },
  about: {
    number: "02",
    label: "𝑨𝑩𝑶𝑼𝑻 𝑷𝒂𝒈𝒆",
    hudTitle: "𝑨𝑩𝑶𝑼𝑻 𝑷𝒂𝒈𝒆",
    code: "𝑺𝑬𝑪_02_𝑩𝑰𝑶",
    tagline: "𝑨𝑩𝑶𝑼𝑻 𝑻𝑯𝑬 𝑫𝑬𝑽𝑬𝑳𝑶𝑷𝑬𝑹 // 𝑷𝑹𝑶𝑭𝑰𝑳𝑬 & 𝑷𝑯𝑰𝑳𝑶𝑺𝑶𝑷𝑯𝒀"
  },
  skills: {
    number: "03",
    label: "𝑺𝑲𝑰𝑳𝑳𝑺 𝑷𝒂𝒈𝒆",
    hudTitle: "𝑺𝑲𝑰𝑳𝑳𝑺 𝑷𝒂𝒈𝒆",
    code: "𝑺𝑬𝑪_03_𝑻𝑬𝑪𝑯",
    tagline: "𝑻𝑬𝑪𝑯𝑵𝑰𝑪𝑨𝑳 𝑨𝑹𝑺𝑬𝑵𝑨𝑳 // 𝑽𝑬𝑹𝑰𝑭𝑰𝑬𝑫 𝑪𝑨𝑷𝑨𝑩𝑰𝑳𝑰𝑻𝑰𝑬𝑺"
  },
  projects: {
    number: "04",
    label: "𝑷𝑹𝑶𝑱𝑬𝑪𝑻𝑺 𝑷𝒂𝒈𝒆",
    hudTitle: "𝑷𝑹𝑶𝑱𝑬𝑪𝑻𝑺 𝑷𝒂𝒈𝒆",
    code: "𝑺𝑬𝑪_04_𝑶𝑷𝑺",
    tagline: "𝑷𝑹𝑶𝑱𝑬𝑪𝑻 𝑨𝑹𝑪𝑯𝑰𝑽𝑬 // 𝑷𝑹𝑶𝑫𝑼𝑪𝑻𝑰𝑶𝑵 𝑫𝑬𝑷𝑳𝑶𝒀𝑴𝑬𝑵𝑻𝑺"
  },
  services: {
    number: "05",
    label: "𝑺𝑬𝑹𝑽𝑰𝑪𝑬𝑺 𝑷𝒂𝒈𝒆",
    hudTitle: "𝑺𝑬𝑹𝑽𝑰𝑪𝑬𝑺 𝑷𝒂𝒈𝒆",
    code: "𝑺𝑬𝑪_05_𝑺𝑹𝑽",
    tagline: "𝑪𝑳𝑰𝑬𝑵𝑻 𝑺𝑶𝑳𝑼𝑻𝑰𝑶𝑵𝑺 // 𝑭𝑼𝑳𝑳-𝑺𝑻𝑨𝑪𝑲 𝑶𝑭𝑭𝑬𝑹𝑰𝑵𝑮𝑺"
  },
  experience: {
    number: "06",
    label: "𝑬𝑿𝑷𝑬𝑹𝑰𝑬𝑵𝑪𝑬 𝑷𝒂𝒈𝒆",
    hudTitle: "𝑬𝑿𝑷𝑬𝑹𝑰𝑬𝑵𝑪𝑬 𝑷𝒂𝒈𝒆",
    code: "𝑺𝑬𝑪_06_𝑬𝑿𝑷",
    tagline: "𝑭𝑰𝑬𝑳𝑫 𝑬𝑿𝑷𝑬𝑹𝑰𝑬𝑵𝑪𝑬 // 𝑺𝑫𝑬 𝑪𝑨𝑹𝑬𝑬𝑹 𝑻𝑹𝑨𝑪𝑲"
  },
  education: {
    number: "07",
    label: "𝑬𝑫𝑼𝑪𝑨𝑻𝑰𝑶𝑵 𝑷𝒂𝒈𝒆",
    hudTitle: "𝑬𝑫𝑼𝑪𝑨𝑻𝑰𝑶𝑵 𝑷𝒂𝒈𝒆",
    code: "𝑺𝑬𝑪_07_𝑬𝑫𝑼",
    tagline: "𝑨𝑪𝑨𝑫𝑬𝑴𝑰𝑪 & 𝑬𝑵𝑮𝑰𝑵𝑬𝑬𝑹𝑰𝑵𝑮 𝑮𝑹𝑶𝑼𝑵𝑫𝑰𝑵𝑮"
  },
  certificates: {
    number: "08",
    label: "𝑪𝑬𝑹𝑻𝑰𝑭𝑰𝑪𝑨𝑻𝑬𝑺 𝑷𝒂𝒈𝒆",
    hudTitle: "𝑪𝑬𝑹𝑻𝑰𝑭𝑰𝑪𝑨𝑻𝑬𝑺 𝑷𝒂𝒈𝒆",
    code: "𝑺𝑬𝑪_08_𝑪𝑬𝑹𝑻",
    tagline: "𝑨𝑪𝑪𝑹𝑬𝑫𝑰𝑻𝑨𝑻𝑰𝑶𝑵𝑺 & 𝑽𝑬𝑹𝑰𝑭𝑰𝑬𝑫 𝑩𝑨𝑫𝑮𝑬𝑺"
  },
  contact: {
    number: "09",
    label: "𝑪𝑶𝑵𝑻𝑨𝑪𝑻 𝑷𝒂𝒈𝒆",
    hudTitle: "𝑪𝑶𝑵𝑻𝑨𝑪𝑻 𝑷𝒂𝒈𝒆",
    code: "𝑺𝑬𝑪_09_𝑪𝑶𝑴𝑴",
    tagline: "𝑬𝑺𝑻𝑨𝑩𝑳𝑰𝑺𝑯 𝑪𝑶𝑵𝑵𝑬𝑪𝑻𝑰𝑶𝑵 // 𝑻𝑹𝑨𝑵𝑺𝑴𝑰𝑺𝑺𝑰𝑶𝑵"
  }
};

export const WHAT_I_DO_DATA: WhatIDoItem[] = [
  {
    id: "frontend",
    number: "01",
    title: "𝑭𝒓𝒐𝒏𝒕𝒆𝒏𝒅 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒎𝒆𝒏𝒕",
    badge: "𝑴𝑶𝑫𝑬𝑹𝑵 𝑹𝑬𝑨𝑪𝑻 & 𝑵𝑬𝑿𝑻.𝑱𝑺",
    description: "𝑪𝒓𝒂𝒇𝒕𝒊𝒏𝒈 𝒓𝒆𝒔𝒑𝒐𝒏𝒔𝒊𝒗𝒆, 𝒂𝒄𝒄𝒆𝒔𝒔𝒊𝒃𝒍𝒆, 𝒉𝒊𝒈𝒉-𝒑𝒆𝒓𝒇𝒐𝒓𝒎𝒂𝒏𝒄𝒆 𝒘𝒆𝒃 𝒂𝒑𝒑𝒍𝒊𝒄𝒂𝒕𝒊𝒐𝒏𝒔 𝒘𝒊𝒕𝒉 𝒄𝒍𝒆𝒂𝒏 𝒄𝒐𝒎𝒑𝒐𝒏𝒆𝒏𝒕 𝒂𝒓𝒄𝒉𝒊𝒕𝒆𝒄𝒕𝒖𝒓𝒆𝒔, 𝒑𝒊𝒙𝒆𝒍-𝒑𝒆𝒓𝒇𝒆𝒄𝒕 𝒍𝒂𝒚𝒐𝒖𝒕𝒔, 𝒂𝒏𝒅 𝒔𝒎𝒐𝒐𝒕𝒉 𝒂𝒏𝒊𝒎𝒂𝒕𝒊𝒐𝒏𝒔 𝒖𝒔𝒊𝒏𝒈 𝑹𝒆𝒂𝒄𝒕 19, 𝑵𝒆𝒙𝒕.𝒋𝒔, 𝑻𝒚𝒑𝒆𝑺𝒄𝒓𝒊𝒑𝒕, 𝒂𝒏𝒅 𝑻𝒂𝒊𝒍𝒘𝒊𝒏𝒅 𝑪𝑺𝑺.",
    technologies: ["𝑹𝒆𝒂𝒄𝒕 19", "𝑵𝒆𝒙𝒕.𝒋𝒔", "𝑻𝒚𝒑𝒆𝑺𝒄𝒓𝒊𝒑𝒕", "𝑻𝒂𝒊𝒍𝒘𝒊𝒏𝒅 𝑪𝑺𝑺"],
    icon: "layout",
    color: "#61DAFB",
    actionText: "𝑬𝒙𝒑𝒍𝒐𝒓𝒆 𝑭𝒓𝒐𝒏𝒕𝒆𝒏𝒅 𝑷𝒓𝒐𝒋𝒆𝒄𝒕𝒔"
  },
  {
    id: "backend",
    number: "02",
    title: "𝑩𝒂𝒄𝒌𝒆𝒏𝒅 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒎𝒆𝒏𝒕",
    badge: "𝑵𝑶𝑫𝑬.𝑱𝑺 & 𝑹𝑬𝑨𝑳-𝑻𝑰𝑴𝑬 𝑨𝑷𝑰𝒔",
    description: "𝑨𝒓𝒄𝒉𝒊𝒕𝒆𝒄𝒕𝒊𝒏𝒈 𝒓𝒐𝒃𝒖𝒔𝒕, 𝒉𝒊𝒈𝒉-𝒕𝒉𝒓𝒐𝒖𝒈𝒉𝒑𝒖𝒕 𝒔𝒆𝒓𝒗𝒆𝒓 𝒃𝒂𝒄𝒌𝒆𝒏𝒅𝒔, 𝒔𝒆𝒄𝒖𝒓𝒆 𝑹𝑬𝑺𝑻𝒇𝒖𝒍 𝒎𝒊𝒄𝒓𝒐𝒔𝒆𝒓𝒗𝒊𝒄𝒆𝒔, 𝑱𝑾𝑻 𝒂𝒖𝒕𝒉𝒆𝒏𝒕𝒊𝒄𝒂𝒕𝒊𝒐𝒏, 𝒂𝒏𝒅 𝒓𝒆𝒂𝒍-𝒕𝒊𝒎𝒆 𝒃𝒊𝒅𝒊𝒓𝒆𝒄𝒕𝒊𝒐𝒏𝒂𝒍 𝒄𝒐𝒎𝒎𝒖𝒏𝒊𝒄𝒂𝒕𝒊𝒐𝒏 𝒄𝒉𝒂𝒏𝒏𝒆𝒍𝒔 𝒘𝒊𝒕𝒉 𝑺𝒐𝒄𝒌𝒆𝒕.𝑰𝑶 𝒂𝒏𝒅 𝑾𝒆𝒃𝑹𝑻𝑪.",
    technologies: ["𝑵𝒐𝒅𝒆.𝒋𝒔", "𝑬𝒙𝒑𝒓𝒆𝒔𝒔.𝒋𝒔", "𝑺𝒐𝒄𝒌𝒆𝒕.𝑰𝑶", "𝑾𝒆𝒃𝑹𝑻𝑪"],
    icon: "server",
    color: "#68A063",
    actionText: "𝑬𝒙𝒑𝒍𝒐𝒓𝒆 𝑩𝒂𝒄𝒌𝒆𝒏𝒅 𝑺𝒚𝒔𝒕𝒆𝒎𝒔"
  },
  {
    id: "database",
    number: "03",
    title: "𝑫𝒂𝒕𝒂𝒃𝒂𝒔𝒆 & 𝑪𝒍𝒐𝒖𝒅",
    badge: "𝑺𝑪𝑨𝑳𝑨𝑩𝑳𝑬 𝑫𝑨𝑻𝑨 & 𝑪𝑳𝑶𝑼𝑫",
    description: "𝑫𝒆𝒔𝒊𝒈𝒏𝒊𝒏𝒈 𝒐𝒑𝒕𝒊𝒎𝒊𝒛𝒆𝒅 𝑵𝒐𝑺𝑸𝑳 𝒅𝒂𝒕𝒂 𝒔𝒄𝒉𝒆𝒎𝒂𝒔, 𝒓𝒆𝒂𝒍-𝒕𝒊𝒎𝒆 𝒅𝒂𝒕𝒂𝒃𝒂𝒔𝒆 𝒍𝒊𝒔𝒕𝒆𝒏𝒆𝒓𝒔, 𝒔𝒆𝒄𝒖𝒓𝒆 𝒇𝒊𝒍𝒆 𝒔𝒕𝒐𝒓𝒂𝒈𝒆 𝒑𝒊𝒑𝒆𝒍𝒊𝒏𝒆𝒔 𝒘𝒊𝒕𝒉 𝑪𝒍𝒐𝒖𝒅𝒊𝒏𝒂𝒓𝒚, 𝒂𝒏𝒅 𝒉𝒊𝒈𝒉-𝒑𝒆𝒓𝒇𝒐𝒓𝒎𝒂𝒏𝒄𝒆 𝒅𝒂𝒕𝒂𝒃𝒂𝒔𝒆 𝒊𝒏𝒅𝒆𝒙𝒊𝒏𝒈 𝒘𝒊𝒕𝒉 𝑴𝒐𝒏𝒈𝒐𝑫𝑩 𝒂𝒏𝒅 𝑭𝒊𝒓𝒆𝒃𝒂𝒔𝒆.",
    technologies: ["𝑴𝒐𝒏𝒈𝒐𝑫𝑩", "𝑭𝒊𝒓𝒆𝒃𝒂𝒔𝒆", "𝑪𝒍𝒐𝒖𝒅𝒊𝒏𝒂𝒓𝒚", "𝑵𝒐𝑺𝑸𝑳"],
    icon: "database",
    color: "#47A248",
    actionText: "𝑬𝒙𝒑𝒍𝒐𝒓𝒆 𝑫𝒂𝒕𝒂𝒃𝒂𝒔𝒆 𝑨𝒓𝒄𝒉𝒊𝒕𝒆𝒄𝒕𝒖𝒓𝒆"
  },
  {
    id: "ai-tools",
    number: "04",
    title: "𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒆𝒓 𝑻𝒐𝒐𝒍𝒔 & 𝑨𝑰",
    badge: "𝑨𝑰 𝑨𝑪𝑪𝑬𝑳𝑬𝑹𝑨𝑻𝑰𝑶𝑵 & 𝑪𝑰/𝑪𝑫",
    description: "𝑨𝒖𝒈𝒎𝒆𝒏𝒕𝒊𝒏𝒈 𝒘𝒆𝒃 𝒂𝒑𝒑𝒍𝒊𝒄𝒂𝒕𝒊𝒐𝒏𝒔 𝒘𝒊𝒕𝒉 𝑮𝒐𝒐𝒈𝒍𝒆 𝑮𝒆𝒎𝒊𝒏𝒊 𝒈𝒆𝒏𝒆𝒓𝒂𝒕𝒊𝒗𝒆 𝑨𝑰 𝒄𝒂𝒑𝒂𝒃𝒊𝒍𝒊𝒕𝒊𝒆𝒔, 𝒂𝒖𝒕𝒐𝒎𝒂𝒕𝒆𝒅 𝒅𝒆𝒑𝒍𝒐𝒚𝒎𝒆𝒏𝒕 𝒑𝒊𝒑𝒆𝒍𝒊𝒏𝒆𝒔 𝒐𝒏 𝑽𝒆𝒓𝒄𝒆𝒍, 𝒄𝒐𝒍𝒍𝒂𝒃𝒐𝒓𝒂𝒕𝒊𝒗𝒆 𝑮𝒊𝒕 𝒗𝒆𝒓𝒔𝒊𝒐𝒏 𝒄𝒐𝒏𝒕𝒓𝒐𝒍, 𝒂𝒏𝒅 𝑷𝒐𝒔𝒕𝒎𝒂𝒏 𝑨𝑷𝑰 𝒕𝒆𝒔𝒕𝒊𝒏𝒈.",
    technologies: ["𝑮𝒐𝒐𝒈𝒍𝒆 𝑮𝒆𝒎𝒊𝒏𝒊 𝑨𝑰", "𝑮𝒊𝒕", "𝑮𝒊𝒕𝑯𝒖𝒃", "𝑷𝒐𝒔𝒕𝒎𝒂𝒏", "𝑽𝒆𝒓𝒄𝒆𝒍"],
    icon: "sparkles",
    color: "#FFA726",
    actionText: "𝑬𝒙𝒑𝒍𝒐𝒓𝒆 𝑨𝑰 𝑺𝒐𝒍𝒖𝒕𝒊𝒐𝒏𝒔"
  }
];

export const HOMEPAGE_HIGHLIGHTS = [
  {
    number: "01",
    label: "𝑭𝑼𝑳𝑳-𝑺𝑻𝑨𝑪𝑲 𝑺𝑷𝑬𝑪𝑰𝑨𝑳𝑰𝒁𝑨𝑻𝑰𝑶𝑵",
    title: "𝑴𝑬𝑹𝑵 & 𝑵𝒆𝒙𝒕.𝒋𝒔 𝑪𝒐𝒓𝒆",
    description: "𝑬𝒏𝒅-𝒕𝒐-𝒆𝒏𝒅 𝒘𝒆𝒃 𝒂𝒓𝒄𝒉𝒊𝒕𝒆𝒄𝒕𝒖𝒓𝒆𝒔 𝒇𝒓𝒐𝒎 𝒓𝒆𝒔𝒑𝒐𝒏𝒔𝒊𝒗𝒆 𝑼𝑰 𝒕𝒐 𝒔𝒄𝒂𝒍𝒂𝒃𝒍𝒆 𝑨𝑷𝑰𝒔."
  },
  {
    number: "02",
    label: "𝑷𝑹𝑶𝑫𝑼𝑪𝑻𝑰𝑶𝑵 𝑫𝑬𝑷𝑳𝑶𝒀𝑴𝑬𝑵𝑻𝑺",
    title: "3+ 𝑹𝒆𝒂𝒍-𝑾𝒐𝒓𝒍𝒅 𝑨𝒑𝒑𝒔",
    description: "𝑪𝒂𝒍𝒄𝑪𝒉𝒂𝒕, 𝑵𝒊𝒂𝒏𝑪𝒓𝒆𝒂𝒕𝒊𝒐𝒏 𝑪𝑴𝑺, 𝒂𝒏𝒅 𝑻𝒓𝒊𝒗𝒐𝑻𝒐𝒖𝒓𝒔 𝒍𝒊𝒗𝒆 𝒊𝒏 𝒑𝒓𝒐𝒅𝒖𝒄𝒕𝒊𝒐𝒏."
  },
  {
    number: "03",
    label: "𝑬𝑵𝑮𝑰𝑵𝑬𝑬𝑹𝑰𝑵𝑮 𝑫𝑰𝑺𝑪𝑰𝑷𝑳𝑰𝑵𝑬",
    title: "𝑪𝒍𝒆𝒂𝒏 𝑪𝒐𝒅𝒆 & 𝑻𝒆𝒔𝒕𝒊𝒏𝒈",
    description: "𝑴𝒐𝒅𝒖𝒍𝒂𝒓 𝒄𝒐𝒎𝒑𝒐𝒏𝒆𝒏𝒕𝒔, 𝒕𝒚𝒑𝒆 𝒔𝒂𝒇𝒆𝒕𝒚 𝒘𝒊𝒕𝒉 𝑻𝒚𝒑𝒆𝑺𝒄𝒓𝒊𝒑𝒕, 𝒂𝒏𝒅 𝑮𝒊𝒕 𝒘𝒐𝒓𝒌𝒇𝒍𝒐𝒘𝒔."
  },
  {
    number: "04",
    label: "𝑯𝑰𝑹𝑰𝑵𝑮 𝑺𝑻𝑨𝑻𝑼𝑺",
    title: "𝑰𝒏𝒕𝒆𝒓𝒏𝒔𝒉𝒊𝒑 𝑹𝒆𝒂𝒅𝒚",
    description: "𝑶𝒑𝒆𝒏 𝒕𝒐 𝒔𝒐𝒇𝒕𝒘𝒂𝒓𝒆 𝒆𝒏𝒈𝒊𝒏𝒆𝒆𝒓𝒊𝒏𝒈 𝒊𝒏𝒕𝒆𝒓𝒏𝒔𝒉𝒊𝒑𝒔 𝒂𝒏𝒅 𝒅𝒆𝒗𝒆𝒍𝒐𝒑𝒆𝒓 𝒓𝒐𝒍𝒆𝒔."
  }
];

