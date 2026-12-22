import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  EASE_SMOOTH,
  ScrollReveal,
  VIEWPORT_CONFIG,
  slideUpVariants
} from './MotionPrimitives';
import { 
  ArrowRight, 
  Layers, 
  Layout, 
  Server, 
  Sliders, 
  Wrench, 
  Rocket, 
  ExternalLink, 
  Github, 
  Linkedin, 
  ChevronDown, 
  CheckCircle2, 
  Code2, 
  Database, 
  Terminal, 
  Cpu, 
  Laptop, 
  Globe, 
  ArrowUpRight,
  ShieldCheck,
  Send,
  Workflow,
  Search,
  Check,
  CreditCard,
  AppWindow,
  TrendingUp,
  Sparkles
} from 'lucide-react';

interface ServicesPageProps {
  onNavigateToContact: () => void;
  onNavigateToProjects: () => void;
  onScrollToTop?: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigateToContact,
  onNavigateToProjects,
  onScrollToTop
}) => {
  // Accordion state for FAQ
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const scrollToCoreServices = () => {
    const el = document.getElementById('core-services');
    if (el) {
      const topOffset = el.offsetTop - 70;
      window.scrollTo({
        top: Math.max(0, topOffset),
        behavior: 'smooth'
      });
    }
  };

  // Section 2: Core Services Data (15 Professional Services)
  const coreServices = [
    {
      number: "01",
      title: "Full-Stack Web Development",
      description: "End-to-end web application development combining responsive user interfaces, scalable server logic, APIs, and databases.",
      technologies: ["React.js", "Next.js", "Node.js", "MongoDB"],
      icon: Layers
    },
    {
      number: "02",
      title: "Frontend Development",
      description: "Clean, interactive, and fast user interfaces built with modern components, semantic markup, and smooth user experiences.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
      icon: Layout
    },
    {
      number: "03",
      title: "Backend Development",
      description: "Reliable server-side architecture, authentication flows, business logic, and secure data handling for web applications.",
      technologies: ["Node.js", "Express.js", "Authentication", "Security"],
      icon: Server
    },
    {
      number: "04",
      title: "React.js Development",
      description: "Modular single-page applications and reusable UI component systems engineered for speed and maintainability.",
      technologies: ["React.js", "Hooks", "State Management", "TypeScript"],
      icon: Code2
    },
    {
      number: "05",
      title: "Next.js Development",
      description: "Modern Next.js websites with server-side rendering, fast page transitions, and search-friendly routing.",
      technologies: ["Next.js", "SSR", "App Router", "SEO"],
      icon: Globe
    },
    {
      number: "06",
      title: "Node.js & Express.js Development",
      description: "Lightweight, scalable backend services and middleware built with Node.js and Express.js for production workloads.",
      technologies: ["Node.js", "Express.js", "Middleware", "Async I/O"],
      icon: Terminal
    },
    {
      number: "07",
      title: "REST API Development & Integration",
      description: "Well-structured RESTful APIs and seamless integration of third-party services, webhooks, and external platforms.",
      technologies: ["REST APIs", "JSON", "Webhooks", "Postman"],
      icon: Workflow
    },
    {
      number: "08",
      title: "MongoDB Database Design & Management",
      description: "Structured database schemas, efficient indexing, CRUD operations, and reliable data modeling in MongoDB.",
      technologies: ["MongoDB", "Mongoose", "Schemas", "Indexing"],
      icon: Database
    },
    {
      number: "09",
      title: "Responsive Website Development",
      description: "Mobile-first websites designed to look crisp and work smoothly across phones, tablets, laptops, and large displays.",
      technologies: ["Mobile-First", "Flexbox", "CSS Grid", "Tailwind CSS"],
      icon: Laptop
    },
    {
      number: "10",
      title: "Custom Admin Dashboard Development",
      description: "Intuitive admin panels that let teams easily update website text, images, products, and content without touching code.",
      technologies: ["Admin UI", "CMS Controls", "Role Access", "Analytics"],
      icon: Sliders
    },
    {
      number: "11",
      title: "Custom Web Application Development",
      description: "Tailored web applications built around your exact business workflow, user roles, and real-time feature requirements.",
      technologies: ["Custom Logic", "MERN Stack", "Firebase", "Socket.IO"],
      icon: AppWindow
    },
    {
      number: "12",
      title: "Payment Gateway Integration",
      description: "Secure online checkout flows, payment verification webhooks, and order status handling for digital services and stores.",
      technologies: ["Checkout Flows", "Webhooks", "Verification", "APIs"],
      icon: CreditCard
    },
    {
      number: "13",
      title: "Website Deployment & Hosting",
      description: "Production builds, domain configuration, environment setup, and smooth cloud deployment with continuous updates.",
      technologies: ["Vercel", "Render", "GitHub", "Custom Domains"],
      icon: Rocket
    },
    {
      number: "14",
      title: "Website Maintenance & Bug Fixing",
      description: "Fast troubleshooting, UI layout repairs, performance cleanup, dependency updates, and ongoing technical support.",
      technologies: ["Debugging", "UI Fixes", "Performance", "Updates"],
      icon: Wrench
    },
    {
      number: "15",
      title: "SEO Optimization",
      description: "Clean semantic HTML, metadata tuning, Core Web Vitals improvements, and search-engine visibility enhancements.",
      technologies: ["Meta Tags", "Core Web Vitals", "Semantic HTML", "Analytics"],
      icon: TrendingUp
    }
  ];

  // Section 3: What I Can Build Data
  const whatICanBuild = [
    {
      id: "business-landing",
      number: "01",
      title: "Business Websites & Landing Pages",
      summary: "Company websites, service pages, and product landing pages.",
      description: "High-conversion, clean, responsive digital presences engineered for brand identity, fast load speeds, and seamless user journeys across all screen sizes.",
      tags: ["Modern Layouts", "SEO Optimized", "Responsive UI"],
      image: "/src/assets/images/preview_trivotours_travel_1791614554934.jpg",
      badge: "CONVERSION & BRAND"
    },
    {
      id: "fullstack-apps",
      number: "02",
      title: "Full-Stack Web Applications",
      summary: "Interactive applications with backend services and database integration.",
      description: "Scalable MERN architectures with modular component design, structured API routes, dynamic state management, and real-time database transactions.",
      tags: ["React 19", "Node.js", "Express", "MongoDB"],
      image: "/src/assets/images/preview_calcchat_vault_1791614513466.jpg",
      badge: "FULL-STACK MERN"
    },
    {
      id: "saas-dashboards",
      number: "03",
      title: "SaaS Dashboards & Admin Panels",
      summary: "Management interfaces, user dashboards, and content administration tools.",
      description: "Intuitive administration interfaces powered by Next.js and Payload CMS, allowing non-technical teams to author content, update media, and manage application data.",
      tags: ["Payload CMS", "Admin UI", "Next.js SSR"],
      image: "/src/assets/images/preview_niancreation_cms_1791614542469.jpg",
      badge: "CMS & ADMIN"
    },
    {
      id: "auth-apps",
      number: "04",
      title: "Authentication-Based Applications",
      summary: "Applications with sign-in flows and user-specific functionality.",
      description: "Protected route architectures featuring Google OAuth, Firebase Auth, JWT validation, custom session guards, and role-based permissions.",
      tags: ["Firebase Auth", "Google Sign-In", "Protected Routes"],
      image: "/src/assets/images/preview_calcchat_vault_1791614513466.jpg",
      badge: "SECURE ACCESS"
    },
    {
      id: "chat-realtime",
      number: "05",
      title: "Chat & Real-Time Applications",
      summary: "Messaging and real-time features where supported by the technology stack.",
      description: "Bidirectional real-time messaging, WebRTC calling protocols, live presence indicators, and instant event synchronization using Socket.IO.",
      tags: ["Socket.IO", "WebRTC", "Real-Time Sync"],
      image: "/src/assets/images/calcchat_chat_feed_1791869840108.jpg",
      badge: "BIDIRECTIONAL"
    },
    {
      id: "ai-apps",
      number: "06",
      title: "AI-Integrated Applications",
      summary: "Practical applications using supported AI APIs and tools.",
      description: "Practical web applications augmented with Google Gemini generative APIs, Python Streamlit prototypes, and structured prompt engineering pipelines.",
      tags: ["Google Gemini AI", "Python", "Streamlit"],
      image: "/src/assets/images/calcchat_gemini_ai_1791869877646.jpg",
      badge: "AI AUGMENTED"
    }
  ];

  // Section 4: Technology Stack Data
  const techCategories = [
    {
      category: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind CSS"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs"]
    },
    {
      category: "Database & Authentication",
      skills: ["MongoDB", "Firebase", "Google Authentication"]
    },
    {
      category: "AI & Python",
      skills: ["Python", "Streamlit", "Prompt Engineering", "AI-assisted development"]
    },
    {
      category: "Tools & Deployment",
      skills: ["Git", "GitHub", "Vercel", "Render"]
    }
  ];

  // Section 5: Development Process
  const processSteps = [
    {
      step: "01",
      title: "Discovery & Planning",
      description: "Understand the requirements, objectives, key features, and expected outcomes.",
      details: ["Requirement gathering & scope definition", "Architecture & data structure planning", "UI/UX flow mapping"]
    },
    {
      step: "02",
      title: "Development",
      description: "Plan the application structure and develop the required frontend, backend, and database functionality.",
      details: ["Responsive component construction", "REST API & server logic implementation", "Database schema & auth setup"]
    },
    {
      step: "03",
      title: "Testing & Refinement",
      description: "Test important functionality, fix bugs, check responsive layouts, and improve the user experience.",
      details: ["Cross-browser & mobile viewport audits", "Endpoint testing & error boundary checks", "Performance & layout polish"]
    },
    {
      step: "04",
      title: "Deployment & Handover",
      description: "Deploy the application on an appropriate supported platform, verify the available functionality, and share the completed deliverables.",
      details: ["Production build & edge deployment (Vercel/Render)", "Environment configuration & verification", "Source code repository handover"]
    }
  ];

  // Section 6: Why Work With Me
  const whyWorkWithMe = [
    {
      title: "Full-Stack Perspective",
      description: "An understanding of how frontend interfaces, backend logic, APIs, and databases work together to deliver a cohesive product.",
      icon: Layers
    },
    {
      title: "Practical Project Experience",
      description: "Experience contributing to web development projects and implementing real application features that users rely on.",
      icon: Laptop
    },
    {
      title: "AI-Assisted Workflow",
      description: "Responsible use of AI tools to support coding, debugging, learning, and problem-solving, speeding up iteration cycles.",
      icon: Sparkles
    },
    {
      title: "Responsive Development",
      description: "Focus on creating usable, intuitive interfaces across mobile, tablet, laptop, and ultra-wide desktop displays.",
      icon: Layout
    },
    {
      title: "Continuous Learning",
      description: "A willingness to learn new tools, improve existing skills, and solve technical problems with tenacity and curiosity.",
      icon: Cpu
    },
    {
      title: "Clear Communication",
      description: "A focus on understanding requirements and communicating progress, architectural choices, and technical decisions clearly.",
      icon: CheckCircle2
    }
  ];

  // Section 7: Featured Projects Data
  const featuredProjects = [
    {
      number: "01",
      title: "CalcChat: Secret Calculator Chat & Vault",
      description: "Full-stack real-time private chat, calling, and encrypted vault web application disguised behind an interactive calculator entry.",
      areas: "Full-stack development, authentication, database integration, messaging features, and application functionality.",
      technologies: ["React 19", "Node.js", "Express.js", "Socket.IO", "MongoDB", "Firebase", "WebRTC", "Google Gemini AI"],
      liveUrl: "https://calc-chat-ten.vercel.app/",
      githubUrl: "https://github.com/vickybhelave/calc-chat",
      image: "/src/assets/images/preview_calcchat_vault_1791614513466.jpg"
    },
    {
      number: "02",
      title: "TrivoTours Internship",
      description: "Production-grade travel and booking web application engineered for speed, responsive booking-flow UX, and fluid animations.",
      areas: "Website UI improvements, responsive layouts, booking-related features, animations, and feature integration where applicable.",
      technologies: ["React", "Next.js", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Firebase"],
      liveUrl: "https://trivotours.com/",
      githubUrl: null, // Omit source code button when not public/available
      image: "/src/assets/images/preview_trivotours_travel_1791614554934.jpg"
    },
    {
      number: "03",
      title: "NianCreation Website & CMS",
      description: "Dynamic modern web experience integrated with Payload CMS for non-technical content authoring of text, images, and buttons.",
      areas: "Next.js, React.js, Payload CMS, website UI, and content management functionality where applicable.",
      technologies: ["Next.js", "React", "Payload CMS", "Tailwind CSS", "MongoDB", "Vercel"],
      liveUrl: "https://niancreation.com/",
      githubUrl: null, // Omit source code button when private client repo
      image: "/src/assets/images/preview_niancreation_cms_1791614542469.jpg"
    }
  ];

  // Section 8: FAQs Data
  const faqs = [
    {
      q: "What types of projects do you work on?",
      a: "I work on websites, full-stack web applications, admin dashboards, API integrations, and other projects aligned with my skills and experience."
    },
    {
      q: "Can you improve an existing website?",
      a: "Yes. I can help with supported bug fixes, responsive improvements, feature updates, and integrations."
    },
    {
      q: "Which technologies do you use?",
      a: "My primary technologies include React.js, Next.js, JavaScript, Node.js, Express.js, MongoDB, and Firebase, along with Python and AI-assisted development tools."
    },
    {
      q: "How can I discuss a project with you?",
      a: "You can reach me through the contact options on my portfolio or connect with me on LinkedIn and share your project requirements."
    },
    {
      q: "Do you work on both frontend and backend?",
      a: "Yes. My focus is full-stack web development, including frontend interfaces, backend functionality, APIs, and database integration."
    },
    {
      q: "How do you approach project delivery?",
      a: "I begin by understanding the requirements, then develop and test the relevant features before preparing the project for deployment or handover."
    }
  ];

  return (
    <div className="w-full">
      {/* =========================================================================
          SECTION 1: HERO
          ========================================================================= */}
      <section 
        id="services-hero"
        className="w-full mt-0 mb-6 sm:mb-8 bg-white border-b border-zinc-200/90 shadow-[0_10px_35px_rgba(0,0,0,0.05)] rounded-b-[28px] sm:rounded-b-[36px] lg:rounded-b-[42px] overflow-hidden"
      >
        <div className="w-full max-w-[1600px] mx-auto min-h-[calc(90vh-4rem)] flex flex-col justify-center pt-8 sm:pt-12 pb-14 sm:pb-20 px-4 sm:px-8 xl:px-14 cyber-grid relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center flex-1 z-10">
            
            {/* Hero Left Content */}
            <ScrollReveal direction="left" className="lg:col-span-7 xl:col-span-8 space-y-6">
              
              {/* Small Label */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-[#FF6A00]/30 text-[#FF6A00] text-xs font-mono font-semibold tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
                WHAT I OFFER / SERVICES
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-black font-sans-modern text-zinc-900 tracking-tight leading-[1.1]">
                Building Digital Experiences{' '}
                <span className="bg-gradient-to-r from-[#FF6A00] via-[#FFA726] to-[#FF8C38] bg-clip-text text-transparent">
                  That Work.
                </span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans-modern leading-relaxed max-w-3xl">
                I help turn ideas into functional, responsive, and scalable digital products through full-stack development, modern web technologies, and AI-assisted workflows.
              </p>

              {/* Two CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={scrollToCoreServices}
                  className="px-6 py-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-xs tracking-wider uppercase transition-all shadow-[0_4px_16px_rgba(255,106,0,0.3)] hover:shadow-[0_6px_20px_rgba(255,106,0,0.45)] cursor-pointer flex items-center gap-2 hover:-translate-y-0.5"
                >
                  <span>𝑬𝒙𝒑𝒍𝒐𝒓𝒆 𝑴𝒚 𝑺𝒆𝒓𝒗𝒊𝒄𝒆𝒔</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onNavigateToContact}
                  className="px-6 py-3.5 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-50 hover:border-[#FF6A00] text-zinc-800 font-sans-modern font-bold text-xs tracking-wider uppercase transition-all shadow-xs cursor-pointer flex items-center gap-2 hover:-translate-y-0.5"
                >
                  <span>𝑳𝒆𝒕'𝒔 𝑫𝒊𝒔𝒄𝒖𝒔𝒔 𝒂 𝑷𝒓𝒐𝒋𝒆𝒄𝒕</span>
                  <Send className="w-3.5 h-3.5 text-[#FF6A00]" />
                </button>
              </div>

              {/* Verified Trust Strip */}
              <div className="pt-4 border-t border-zinc-200/80 flex flex-wrap items-center gap-6 text-xs font-mono text-zinc-500">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>3+ 𝑷𝑹𝑶𝑫𝑼𝑪𝑻𝑰𝑶𝑵 𝑩𝑼𝑰𝑳𝑫𝑺</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>𝑴𝑬𝑹𝑵 & 𝑵𝑬𝑿𝑻.𝑱𝑺 𝑺𝑻𝑨𝑪𝑲</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>𝑹𝑬𝑺𝑷𝑶𝑵𝑺𝑰𝑽𝑬 & 𝑨𝑪𝑪𝑬𝑺𝑺𝑰𝑩𝑳𝑬</span>
                </div>
              </div>

            </ScrollReveal>

            {/* Hero Right Visual: Developer Architecture Blueprint Card */}
            <ScrollReveal direction="right" delay={0.1} className="lg:col-span-5 xl:col-span-4">
              <div className="relative rounded-2xl bg-zinc-950 text-white p-6 sm:p-7 border border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.25)] overflow-hidden">
                {/* Subtle cyber background grid */}
                <div className="absolute inset-0 bg-radial from-zinc-800/20 to-transparent pointer-events-none" />

                {/* Card Header Bar */}
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-[11px] font-mono text-zinc-400">𝒔𝒆𝒓𝒗𝒊𝒄𝒆𝒔_𝒎𝒂𝒏𝒊𝒇𝒆𝒔𝒕.𝒕𝒔</span>
                </div>

                {/* Card Code Blueprint */}
                <div className="space-y-3 font-mono text-xs text-zinc-300">
                  <div className="text-zinc-500">// 𝑬𝒏𝒈𝒊𝒏𝒆𝒆𝒓𝒊𝒏𝒈 𝑷𝒓𝒐𝒇𝒊𝒍𝒆 & 𝑺𝒆𝒓𝒗𝒊𝒄𝒆𝒔</div>
                  <div>
                    <span className="text-[#FF6A00]">𝒄𝒐𝒏𝒔𝒕</span> <span className="text-blue-400">𝒅𝒆𝒗𝒆𝒍𝒐𝒑𝒆𝒓</span> = &#123;
                  </div>
                  <div className="pl-4 space-y-1 text-zinc-300">
                    <div>𝒏𝒂𝒎𝒆: <span className="text-emerald-400">"{PERSONAL_INFO.name}"</span>,</div>
                    <div>𝒓𝒐𝒍𝒆: <span className="text-emerald-400">"𝑭𝒖𝒍𝒍-𝑺𝒕𝒂𝒄𝒌 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒆𝒓"</span>,</div>
                    <div>𝒄𝒐𝒓𝒆: [<span className="text-orange-300">"𝑹𝒆𝒂𝒄𝒕"</span>, <span className="text-orange-300">"𝑵𝒆𝒙𝒕.𝒋𝒔"</span>, <span className="text-orange-300">"𝑵𝒐𝒅𝒆.𝒋𝒔"</span>, <span className="text-orange-300">"𝑴𝒐𝒏𝒈𝒐𝑫𝑩"</span>],</div>
                    <div>𝒔𝒕𝒂𝒕𝒖𝒔: <span className="text-emerald-400">"𝑨𝒗𝒂𝒊𝒍𝒂𝒃𝒍𝒆 𝒇𝒐𝒓 𝑷𝒓𝒐𝒋𝒆𝒄𝒕𝒔"</span>,</div>
                    <div>𝒍𝒐𝒄𝒂𝒕𝒊𝒐𝒏: <span className="text-zinc-400">"𝑴𝒂𝒉𝒂𝒓𝒂𝒔𝒉𝒕𝒓𝒂, 𝑰𝒏𝒅𝒊𝒂"</span>,</div>
                    <div>𝒂𝒊𝑾𝒐𝒓𝒌𝒇𝒍𝒐𝒘: <span className="text-purple-300">𝒕𝒓𝒖𝒆</span></div>
                  </div>
                  <div>&#125;;</div>

                  <div className="pt-2 text-zinc-500">// 𝑫𝒆𝒍𝒊𝒗𝒆𝒓𝒚 𝑪𝒐𝒎𝒎𝒊𝒕𝒎𝒆𝒏𝒕𝒔</div>
                  <div className="bg-zinc-900/90 rounded-xl p-3 border border-zinc-800 space-y-2 text-[11px]">
                    <div className="flex items-center gap-2 text-zinc-300">
                      <span className="text-[#FF6A00]">✓</span> Clean, maintainable code standards
                    </div>
                    <div className="flex items-center gap-2 text-zinc-300">
                      <span className="text-[#FF6A00]">✓</span> Fully responsive mobile-first UI
                    </div>
                    <div className="flex items-center gap-2 text-zinc-300">
                      <span className="text-[#FF6A00]">✓</span> Direct developer communication
                    </div>
                  </div>
                </div>

              </div>
            </ScrollReveal>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2: CORE SERVICES
          ========================================================================= */}
      <section 
        id="core-services"
        className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6"
      >
        <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 mb-2 tracking-wider font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
                <span>𝑺𝑬𝑪𝑻𝑰𝑶𝑵 <span className="text-[#FF6A00] font-bold">02</span> // 𝑪𝑨𝑷𝑨𝑩𝑰𝑳𝑰𝑻𝑰𝑬𝑺 𝑴𝑨𝑻𝑹𝑰𝑿</span>
              </div>
              <div className="relative inline-block">
                <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
                  <span className="text-[#FF6A00] mr-2 font-mono">//</span>
                  CORE SERVICES
                </h2>
                <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" className="text-xs font-mono text-zinc-500 max-w-xs text-left md:text-right">
              <div>𝑺𝑬𝑹𝑽𝑰𝑪𝑬𝑺 𝑶𝑭𝑭𝑬𝑹𝑬𝑫: <span className="text-[#FF6A00] font-bold">15 𝑺𝑷𝑬𝑪𝑰𝑨𝑳𝑰𝒁𝑨𝑻𝑰𝑶𝑵𝑺</span></div>
              <div>𝑺𝑻𝑨𝑪𝑲: 𝑴𝑶𝑫𝑬𝑹𝑵 𝑴𝑬𝑹𝑵 & 𝑵𝑬𝑿𝑻.𝑱𝑺</div>
            </ScrollReveal>
          </div>

          {/* 15 Cards Grid (5 balanced rows of 3 on desktop, 2 on tablet, 1 on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {coreServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.number}
                  variants={slideUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.55, ease: EASE_SMOOTH, delay: (index % 3) * 0.07 }}
                  className="group relative h-full bg-white border border-zinc-200/90 hover:border-[#FF6A00] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-2xs hover:shadow-[0_16px_32px_-6px_rgba(255,106,0,0.18)] hover:-translate-y-1.5"
                >
                  <div>
                    {/* Top row: Number and Icon */}
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs font-bold text-zinc-400 group-hover:text-[#FF6A00] transition-colors">
                        SERVICE #{service.number}
                      </span>
                      <div className="w-11 h-11 rounded-xl bg-orange-50/70 border border-[#FF6A00]/20 flex items-center justify-center text-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-black group-hover:scale-105 transition-all">
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-sans-modern font-bold text-lg text-zinc-900 mb-2.5 group-hover:text-[#FF6A00] transition-colors leading-snug">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="font-sans-modern text-xs sm:text-sm text-zinc-600 leading-relaxed mb-5">
                      {service.description}
                    </p>
                  </div>

                  {/* Technology Badges */}
                  <div className="pt-4 border-t border-zinc-100">
                    <div className="text-[10px] font-mono font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Focus Areas
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[11px] font-mono bg-zinc-50 border border-zinc-200 text-zinc-700 rounded-md group-hover:border-[#FF6A00]/40 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: WHAT I CAN BUILD
          ========================================================================= */}
      <section 
        id="what-i-can-build"
        className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6"
      >
        <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 mb-2 tracking-wider font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
                <span>𝑺𝑬𝑪𝑻𝑶𝑵 <span className="text-[#FF6A00] font-bold">03</span> // 𝑨𝑷𝑷𝑳𝑰𝑪𝑨𝑻𝑰𝑶𝑵 𝑨𝑹𝑪𝑯𝑰𝑻𝑬𝑪𝑻𝑼𝑹𝑬𝑺</span>
              </div>
              <div className="relative inline-block">
                <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
                  <span className="text-[#FF6A00] mr-2 font-mono">//</span>
                  WHAT I CAN BUILD
                </h2>
                <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" className="text-xs font-mono text-zinc-500 max-w-xs text-left md:text-right">
              <div>𝑷𝑹𝑶𝑱𝑬𝑪𝑻 𝑻𝒀𝑷𝑬𝑺: <span className="text-[#FF6A00] font-bold">06 𝑪𝑨𝑻𝑬𝑮𝑶𝑹𝑰𝑬𝑺</span></div>
              <div>𝑽𝑬𝑹𝑰𝑭𝑰𝑬𝑫 𝑷𝑶𝑹𝑻𝑭𝑶𝑳𝑰𝑶 𝑬𝑿𝑨𝑴𝑷𝑳𝑬𝑺</div>
            </ScrollReveal>
          </div>

          {/* 6 Grid items */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whatICanBuild.map((item, idx) => (
              <motion.div
                key={item.id}
                variants={slideUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, ease: EASE_SMOOTH, delay: (idx % 3) * 0.07 }}
                className="group relative bg-white border border-zinc-200/90 hover:border-[#FF6A00] rounded-2xl overflow-hidden transition-all duration-300 shadow-2xs hover:shadow-[0_16px_36px_-6px_rgba(255,106,0,0.2)] hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Visual Preview Header */}
                <div className="relative h-48 sm:h-52 w-full bg-zinc-950 overflow-hidden border-b border-zinc-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    loading="lazy"
                  />
                  {/* Subtle dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-black/80 backdrop-blur-md text-[#FF6A00] border border-[#FF6A00]/40">
                      {item.badge}
                    </span>
                  </div>

                  {/* Number */}
                  <div className="absolute bottom-3 right-3 text-xs font-mono font-bold text-white/80">
                    TYPE #{item.number}
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-sans-modern font-bold text-lg text-zinc-900 group-hover:text-[#FF6A00] transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="font-sans-modern text-xs font-semibold text-zinc-500 mb-2.5">
                      {item.summary}
                    </p>
                    <p className="font-sans-modern text-xs sm:text-sm text-zinc-600 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="pt-3 border-t border-zinc-100 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[10px] font-mono bg-zinc-50 border border-zinc-200 text-zinc-700 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: TECHNOLOGY STACK
          ========================================================================= */}
      <section 
        id="services-tech-stack"
        className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6"
      >
        <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 mb-2 tracking-wider font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
                <span>𝑺𝑬𝑪𝑻𝑰𝑶𝑵 <span className="text-[#FF6A00] font-bold">04</span> // 𝑽𝑬𝑹𝑰𝑭𝑰𝑬𝑫 𝑻𝑶𝑶𝑳𝑪𝑯𝑨𝑰𝑵</span>
              </div>
              <div className="relative inline-block">
                <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
                  <span className="text-[#FF6A00] mr-2 font-mono">//</span>
                  TECHNOLOGY STACK
                </h2>
                <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" className="text-xs font-mono text-zinc-500 max-w-xs text-left md:text-right">
              <div>𝑷𝑹𝑨𝑪𝑻𝑰𝑪𝑨𝑳 𝑺𝑲𝑰𝑳𝑳𝑺𝑬𝑻: <span className="text-[#FF6A00] font-bold">100% 𝑹𝑬𝑳𝑬𝑽𝑨𝑵𝑻</span></div>
              <div>𝑵𝑶 𝑨𝑹𝑩𝑰𝑻𝑹𝑨𝑹𝒀 𝑷𝑬𝑹𝑪𝑬𝑵𝑻𝑨𝑮𝑬𝑺</div>
            </ScrollReveal>
          </div>

          {/* Categorized Tech Badges */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techCategories.map((group, index) => (
              <motion.div
                key={group.category}
                variants={slideUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, ease: EASE_SMOOTH, delay: (index % 3) * 0.07 }}
                className="bg-zinc-50/80 border border-zinc-200/90 rounded-2xl p-6 hover:border-[#FF6A00] transition-all shadow-2xs hover:shadow-xs"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#FF6A00]" />
                  <h3 className="font-sans-modern font-bold text-base text-zinc-900">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-mono font-medium bg-white border border-zinc-200 text-zinc-800 rounded-lg shadow-2xs hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5: MY DEVELOPMENT PROCESS
          ========================================================================= */}
      <section 
        id="development-process"
        className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6"
      >
        <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 mb-2 tracking-wider font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
                <span>𝑺𝑬𝑪𝑻𝑰𝑶𝑵 <span className="text-[#FF6A00] font-bold">05</span> // 𝑫𝑬𝑳𝑰𝑽𝑬𝑹𝒀 𝑴𝑬𝑻𝑯𝑶𝑫𝑶𝑳𝑶𝑮𝒀</span>
              </div>
              <div className="relative inline-block">
                <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
                  <span className="text-[#FF6A00] mr-2 font-mono">//</span>
                  MY DEVELOPMENT PROCESS
                </h2>
                <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" className="text-xs font-mono text-zinc-500 max-w-xs text-left md:text-right">
              <div>𝑬𝑿𝑬𝑪𝑼𝑻𝑰𝑶𝑵 𝑻𝑰𝑴𝑬𝑳𝑰𝑵𝑬: <span className="text-[#FF6A00] font-bold">04 𝑺𝑻𝑹𝑼𝑪𝑻𝑼𝑹𝑬𝑫 𝑺𝑻𝑬𝑷𝑺</span></div>
              <div>𝑹𝑬𝑫𝑼𝑪𝑰𝑵𝑮 𝑴𝑶𝑻𝑰𝑶𝑵 𝑨𝑾𝑨𝑹𝑬</div>
            </ScrollReveal>
          </div>

          {/* 4-Step Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {processSteps.map((item, index) => (
              <motion.div
                key={item.step}
                variants={slideUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, ease: EASE_SMOOTH, delay: index * 0.08 }}
                className="group relative bg-zinc-50/70 border border-zinc-200/90 hover:border-[#FF6A00] rounded-2xl p-6 transition-all duration-300 hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Step Number Top */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-9 h-9 rounded-xl bg-black text-[#FF6A00] border border-[#FF6A00]/40 flex items-center justify-center font-mono font-bold text-xs shadow-2xs group-hover:border-[#FF6A00]">
                      {item.step}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400 font-semibold">
                      PHASE {item.step}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-sans-modern font-bold text-lg text-zinc-900 group-hover:text-[#FF6A00] transition-colors mb-2.5">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans-modern text-xs sm:text-sm text-zinc-600 leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                {/* Details Checkpoints */}
                <div className="pt-4 border-t border-zinc-200/80 space-y-2">
                  {item.details.map((detail) => (
                    <div key={detail} className="flex items-start gap-2 text-xs font-sans-modern text-zinc-700">
                      <Check className="w-3.5 h-3.5 text-[#FF6A00] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 6: WHY WORK WITH ME?
          ========================================================================= */}
      <section 
        id="why-work-with-me"
        className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6"
      >
        <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 mb-2 tracking-wider font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
                <span>𝑺𝑬𝑪𝑻𝑰𝑶𝑵 <span className="text-[#FF6A00] font-bold">06</span> // 𝑪𝑶𝑳𝑳𝑨𝑩𝑶𝑹𝑨𝑻𝑰𝑶𝑵 𝑷𝑹𝑰𝑵𝑪𝑰𝑷𝑳𝑬𝑺</span>
              </div>
              <div className="relative inline-block">
                <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
                  <span className="text-[#FF6A00] mr-2 font-mono">//</span>
                  WHY WORK WITH ME?
                </h2>
                <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" className="text-xs font-mono text-zinc-500 max-w-xs text-left md:text-right">
              <div>𝑽𝑨𝑳𝑼𝑬𝑺: <span className="text-[#FF6A00] font-bold">𝑯𝑶𝑵𝑬𝑺𝑻 & 𝑽𝑬𝑹𝑰𝑭𝑰𝑨𝑩𝑳𝑬</span></div>
              <div>𝑵𝑶 𝑭𝑨𝑩𝑹𝑰𝑪𝑨𝑻𝑬𝑫 𝑴𝑬𝑻𝑹𝑰𝑪𝑺</div>
            </ScrollReveal>
          </div>

          {/* 6 Feature Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyWorkWithMe.map((item, index) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={slideUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.55, ease: EASE_SMOOTH, delay: (index % 3) * 0.07 }}
                  className="group bg-white border border-zinc-200/90 hover:border-[#FF6A00] rounded-2xl p-6 transition-all duration-300 shadow-2xs hover:shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-[#FF6A00]/30 flex items-center justify-center text-[#FF6A00] mb-4 group-hover:bg-[#FF6A00] group-hover:text-black transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-sans-modern font-bold text-base text-zinc-900 group-hover:text-[#FF6A00] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans-modern text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 7: FEATURED PROJECTS
          ========================================================================= */}
      <section 
        id="featured-projects-preview"
        className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6"
      >
        <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 mb-2 tracking-wider font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
                <span>𝑺𝑬𝑪𝑻𝑰𝑶𝑵 <span className="text-[#FF6A00] font-bold">07</span> // 𝑽𝑬𝑹𝑰𝑭𝑰𝑬𝑫 𝑾𝑶𝑹𝑲 𝑬𝑿𝑨𝑴𝑷𝑳𝑬𝑺</span>
              </div>
              <div className="relative inline-block">
                <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
                  <span className="text-[#FF6A00] mr-2 font-mono">//</span>
                  FEATURED PROJECTS
                </h2>
                <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" className="text-xs font-mono text-zinc-500 max-w-xs text-left md:text-right">
              <div>𝑳𝑰𝑽𝑬 𝑩𝑼𝑰𝑳𝑫𝑺: <span className="text-[#FF6A00] font-bold">03 𝑽𝑬𝑹𝑰𝑭𝑰𝑬𝑫</span></div>
              <button
                onClick={onNavigateToProjects}
                className="text-[#FF6A00] hover:underline font-bold mt-1 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>𝑽𝒊𝒆𝒘 𝑭𝒖𝒍𝒍 𝑷𝒓𝒐𝒋𝒆𝒄𝒕𝒔 𝑨𝒓𝒄𝒉𝒊𝒗𝒆</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </ScrollReveal>
          </div>

          {/* 3 Featured Project Cards */}
          <div className="space-y-8">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.number}
                variants={slideUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.55, ease: EASE_SMOOTH, delay: idx * 0.08 }}
                className="group relative bg-white border border-zinc-200/90 hover:border-[#FF6A00] rounded-2xl overflow-hidden transition-all duration-300 shadow-2xs hover:shadow-md"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left: Project Image */}
                  <div className="lg:col-span-5 h-56 sm:h-64 lg:h-full relative overflow-hidden bg-zinc-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-black/80 backdrop-blur-md text-[#FF6A00] border border-[#FF6A00]/40">
                        PROJECT #{project.number}
                      </span>
                    </div>
                  </div>

                  {/* Right: Project Details */}
                  <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-sans-modern font-bold text-xl sm:text-2xl text-zinc-900 group-hover:text-[#FF6A00] transition-colors mb-2">
                        {project.title}
                      </h3>
                      <p className="font-sans-modern text-xs sm:text-sm text-zinc-600 leading-relaxed mb-3">
                        {project.description}
                      </p>
                      
                      {/* Relevant Areas */}
                      <div className="p-3 bg-zinc-50 border border-zinc-200 rounded-xl text-xs font-sans-modern text-zinc-700">
                        <span className="font-bold text-zinc-900 font-mono text-[11px] uppercase mr-1">𝑹𝒆𝒍𝒆𝒗𝒂𝒏𝒕 𝑨𝒓𝒆𝒂𝒔:</span>
                        {project.areas}
                      </div>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[11px] font-mono bg-zinc-50 border border-zinc-200 text-zinc-700 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* CTA Links */}
                    <div className="pt-2 flex items-center gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-xs"
                      >
                        <span>𝑳𝒊𝒗𝒆 𝑫𝒆𝒎𝒐</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-50 hover:border-[#FF6A00] text-zinc-800 font-sans-modern font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>𝑺𝒐𝒖𝒓𝒄𝒆 𝑪𝒐𝒅𝒆</span>
                        </a>
                      )}
                    </div>

                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 8: FREQUENTLY ASKED QUESTIONS
          ========================================================================= */}
      <section 
        id="services-faq"
        className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6"
      >
        <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white text-zinc-900 border border-zinc-300/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] overflow-hidden py-14 sm:py-18 px-4 sm:px-8 xl:px-14">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <ScrollReveal direction="left">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 mb-2 tracking-wider font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shadow-[0_0_6px_#FF6A00]" />
                <span>𝑺𝑬𝑪𝑻𝑰𝑶𝑵 <span className="text-[#FF6A00] font-bold">08</span> // 𝑪𝑳𝑨𝑹𝑰𝑭𝑰𝑪𝑨𝑻𝑰𝑶𝑵𝑺</span>
              </div>
              <div className="relative inline-block">
                <h2 className="text-3xl sm:text-5xl font-black font-sans-modern text-zinc-900 tracking-tight">
                  <span className="text-[#FF6A00] mr-2 font-mono">//</span>
                  FREQUENTLY ASKED QUESTIONS
                </h2>
                <div className="mt-2.5 h-[3px] w-24 bg-gradient-to-r from-[#FF6A00] to-[#FFA726] rounded-full shadow-[0_0_8px_#FF6A00]" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" className="text-xs font-mono text-zinc-500 max-w-xs text-left md:text-right">
              <div>𝑯𝑶𝑵𝑬𝑺𝑻 𝑬𝑿𝑷𝑬𝑪𝑻𝑨𝑻𝑰𝑶𝑵𝑺: <span className="text-[#FF6A00] font-bold">𝑨𝑪𝑪𝑬𝑺𝑺𝑰𝑩𝑳𝑬 𝑸&𝑨</span></div>
              <div>𝑲𝑬𝒀𝑩𝑶𝑨𝑹𝑫 𝑵𝑨𝑽𝑰𝑮𝑨𝑩𝑳𝑬</div>
            </ScrollReveal>
          </div>

          {/* Accordion List */}
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <motion.div
                  key={index}
                  variants={slideUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.5, ease: EASE_SMOOTH, delay: index * 0.06 }}
                  className={`border rounded-2xl transition-all overflow-hidden ${
                    isOpen 
                      ? 'border-[#FF6A00] bg-orange-50/20 shadow-xs' 
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
                  >
                    <span className="font-sans-modern font-bold text-base sm:text-lg text-zinc-900 flex items-center gap-3">
                      <span className="font-mono text-xs text-[#FF6A00] font-bold">0{index + 1}.</span>
                      {faq.q}
                    </span>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-transform duration-300 ${
                      isOpen 
                        ? 'rotate-180 bg-[#FF6A00] text-black border-[#FF6A00]' 
                        : 'bg-zinc-50 text-zinc-500 border-zinc-200'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div 
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-zinc-600 font-sans-modern leading-relaxed border-t border-zinc-100"
                    >
                      {faq.a}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 9: FINAL CTA
          ========================================================================= */}
      <section 
        id="services-final-cta"
        className="w-full my-6 sm:my-8 px-2 sm:px-4 lg:px-6"
      >
        <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-zinc-950 text-white border border-zinc-800 shadow-[0_20px_60px_rgba(0,0,0,0.3)] overflow-hidden py-16 sm:py-20 px-4 sm:px-8 xl:px-14 relative">
          
          <ScrollReveal direction="center" className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-[#FF6A00]/40 text-[#FF6A00] text-xs font-mono font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse" />
              LET'S COLLABORATE
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-sans-modern tracking-tight leading-tight">
              Let's Turn Your Idea{' '}
              <span className="bg-gradient-to-r from-[#FF6A00] via-[#FFA726] to-[#FF8C38] bg-clip-text text-transparent">
                Into Reality.
              </span>
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-zinc-400 font-sans-modern leading-relaxed max-w-2xl mx-auto">
              Have a project idea, a development challenge, or an application you'd like to discuss? Let's connect and explore how we can build something useful together.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={onNavigateToContact}
                className="px-7 py-4 rounded-xl bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-xs tracking-wider uppercase transition-all shadow-[0_4px_20px_rgba(255,106,0,0.4)] hover:shadow-[0_6px_25px_rgba(255,106,0,0.6)] cursor-pointer flex items-center gap-2 hover:-translate-y-0.5"
              >
                <span>𝑪𝒐𝒏𝒕𝒂𝒄𝒕 𝑴𝒆</span>
                <Send className="w-4 h-4" />
              </button>

              <button
                onClick={onNavigateToProjects}
                className="px-7 py-4 rounded-xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 hover:border-[#FF6A00] text-white font-sans-modern font-bold text-xs tracking-wider uppercase transition-all shadow-xs cursor-pointer flex items-center gap-2 hover:-translate-y-0.5"
              >
                <span>𝑬𝒙𝒑𝒍𝒐𝒓𝒆 𝑴𝒚 𝑷𝒓𝒐𝒋𝒆𝒄𝒕𝒔</span>
                <ArrowRight className="w-4 h-4 text-[#FF6A00]" />
              </button>
            </div>

            {/* Social Links */}
            <div className="pt-8 border-t border-zinc-800/80 flex items-center justify-center gap-4">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-[#FF6A00] hover:border-[#FF6A00] text-xs font-mono flex items-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>𝑮𝒊𝒕𝑯𝒖𝒃 𝑷𝒓𝒐𝒇𝒊𝒍𝒆</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-[#FF6A00] hover:border-[#FF6A00] text-xs font-mono flex items-center gap-2 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>𝑳𝒊𝒏𝒌𝒆𝒅𝑰𝒏 𝑷𝒓𝒐𝒇𝒊𝒍𝒆</span>
              </a>
            </div>

          </ScrollReveal>

        </div>
      </section>
    </div>
  );
};
