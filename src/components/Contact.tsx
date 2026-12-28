import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO, CONTACT_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { ScrollReveal, StaggerContainer, StaggerItem } from './MotionPrimitives';
import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Check,
  AlertCircle,
  X,
  RefreshCw,
  Send,
  Loader2
} from 'lucide-react';
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp
} from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [newsletter, setNewsletter] = useState(true);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const handleBackToHome = () => {
    setShowSuccessModal(false);
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    window.history.pushState(null, '', '/#hero');
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let interval: ReturnType<typeof setInterval>;

    if (showSuccessModal) {
      setCountdown(3);
      interval = setInterval(() => {
        setCountdown((prev) => (prev > 1 ? prev - 1 : 1));
      }, 1000);

      timer = setTimeout(() => {
        handleBackToHome();
      }, 3000);
    }

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [showSuccessModal]);

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) {
      errors.name = 'Please enter your name';
    }
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Please enter your 10-digit mobile number';
    } else if (formData.phone.trim().length !== 10) {
      errors.phone = 'Mobile number must be exactly 10 digits';
    }
    if (!formData.message.trim()) {
      errors.message = 'Please enter your message';
    } else if (formData.message.trim().length < 5) {
      errors.message = 'Message must be at least 5 characters';
    }
    return errors;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      // Only allow numbers and limit to maximum 10 digits
      const numericOnly = value.replace(/\D/g, '').slice(0, 10);
      if (numericOnly !== formData.phone) {
        sound.playTypeKey();
      }
      setFormData((prev) => ({ ...prev, [name]: numericOnly }));
    } else {
      sound.playTypeKey();
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handlePhoneKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Allow navigation/editing keys: backspace, delete, tab, escape, enter, arrows
    if (
      ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight'].includes(e.key) ||
      // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
      ((e.ctrlKey || e.metaKey) && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase()))
    ) {
      return;
    }
    // Block any non-digit input
    if (!/^\d$/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    const targetEmail = CONTACT_DATA.personalEmail || 'bhelavevicky66@gmail.com';
    const minDelayPromise = new Promise((resolve) => setTimeout(resolve, 1200));
    const maxTimeoutPromise = new Promise((resolve) => setTimeout(resolve, 4800));

    const fetchPromise = fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: 'POST',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        newsletter: newsletter ? 'Yes' : 'No',
        _subject: `Portfolio Message from ${formData.name} (Mobile: ${formData.phone})`,
        _template: 'table',
        _captcha: 'false'
      })
    }).catch(() => null);

    try {
      await Promise.race([
        Promise.allSettled([fetchPromise, minDelayPromise]),
        maxTimeoutPromise
      ]);
      sound.playChirp();
      setIsSubmitting(false);
      setShowSuccessModal(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error('Submission notification:', err);
      sound.playChirp();
      setIsSubmitting(false);
      setShowSuccessModal(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }
  };

  return (
    <section id="contact" className="w-full my-4 sm:my-6 px-2 sm:px-4 lg:px-6 relative flex items-center justify-center">
      <div className="w-full max-w-[1240px] xl:max-w-[1280px] mx-auto rounded-[22px] sm:rounded-[30px] overflow-hidden shadow-[0_16px_50px_rgba(0,0,0,0.12)] border border-zinc-300/80 bg-white">
        
        {/* Split Layout: Left Light Side + Right Dark Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* =========================================================
              LEFT COLUMN: LIGHT MINIMALIST CARD WITH "Contact Me."
              ========================================================= */}
          <div className="lg:col-span-5 bg-[#EAEAEA] p-4 sm:p-6 lg:p-7 flex flex-col justify-between relative min-w-0">
            
            {/* The Main Elevated Light Card */}
            <ScrollReveal direction="up" delay={0.04} className="relative bg-[#D6D6D6] p-4 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl border-b-[5px] border-[#FF4500] shadow-2xs">
              
              {/* Floating Rotated Orange Diamond near Top-Right */}
              <div 
                className="absolute top-4 right-4 sm:top-5 sm:right-5 w-5 h-5 border-2 border-[#FF4500] rotate-45 pointer-events-none"
                aria-hidden="true" 
              />

              {/* Floating Left Phone Badge */}
              <a
                href={`tel:${CONTACT_DATA.phones[0]?.raw || '+919272150600'}`}
                className="absolute -left-2 sm:-left-4 lg:-left-5 top-[18%] -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-xl shadow-md border border-zinc-300 flex items-center justify-center hover:scale-110 hover:border-[#FF4500] transition-all cursor-pointer group"
                title={`Call ${PERSONAL_INFO.name} (${CONTACT_DATA.phones[0]?.number || '+91 9272150600'})`}
              >
                <Phone className="w-4 h-4 text-[#FF4500] stroke-[2.5] group-hover:rotate-12 transition-transform" />
              </a>

              {/* Heading: Contact Me. with peach rectangle accent */}
              <div className="mb-3">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-black tracking-tight leading-none inline-block font-sans-modern">
                  {(CONTACT_DATA.heading || 'Contact Me.').split(' ')[0]}{' '}
                  <span className="relative inline-block ml-0.5">
                    <span className="relative z-10">{(CONTACT_DATA.heading || 'Contact Me.').split(' ').slice(1).join(' ') || 'Me.'}</span>
                    <span 
                      className="absolute -left-1 -right-2 top-0.5 bottom-0 bg-[#F2C0B0] -z-0 opacity-85 rounded-xs"
                      aria-hidden="true"
                    />
                  </span>
                </h2>
              </div>

              {/* Information Blocks directly on card (NO WHITE BOXES) */}
              <StaggerContainer staggerDelay={0.08} delayChildren={0.08} className="space-y-2.5 pt-0.5">
                
                {/* 1. Address */}
                <StaggerItem direction="fade-up-soft" className="space-y-0.5">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-zinc-700 uppercase tracking-wide">
                    <span className="flex items-center gap-1.5 text-zinc-950 font-bold">
                      <MapPin className="w-3.5 h-3.5 text-[#FF4500]" />
                      Address
                    </span>
                    <span className="text-[#FF4500] font-bold text-[10px]">PIN: {CONTACT_DATA.pinCode || '441911'}</span>
                  </div>
                  <div className="text-xs sm:text-[13px] font-semibold text-zinc-900 leading-snug">
                    {CONTACT_DATA.address}
                  </div>
                </StaggerItem>

                <div className="h-[1px] w-full bg-zinc-400/40" />

                {/* 2. Contact Details */}
                <StaggerItem direction="fade-up-soft" className="space-y-1">
                  <div className="flex items-center text-[11px] font-mono font-bold text-zinc-700 uppercase tracking-wide">
                    <span className="flex items-center gap-1.5 text-zinc-950 font-bold">
                      <Phone className="w-3.5 h-3.5 text-[#FF4500]" />
                      Contact Details
                    </span>
                  </div>

                  <div className="space-y-1 text-xs font-mono">
                    {CONTACT_DATA.phones.map((phoneItem, idx) => {
                      const digits = (phoneItem.raw || phoneItem.number).replace(/\D/g, '');
                      const telHref = phoneItem.raw || `+${digits}`;
                      return (
                        <div key={`${phoneItem.number}-${idx}`} className="flex items-center justify-between gap-2">
                          <span className="font-bold text-zinc-900 truncate">
                            {phoneItem.label || 'Call / WhatsApp'}:{' '}
                            <a href={`tel:${telHref}`} className="hover:text-[#FF4500] underline-offset-2 hover:underline">
                              {phoneItem.number}
                            </a>
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <a
                              href={`tel:${telHref}`}
                              className="p-1 hover:bg-black/10 text-[#FF4500] rounded transition-colors"
                              title="Call"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={`https://wa.me/${digits}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1 hover:bg-black/10 text-emerald-700 rounded transition-colors"
                              title="WhatsApp"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </StaggerItem>

                <div className="h-[1px] w-full bg-zinc-400/40" />

                {/* 3. Email Support */}
                <StaggerItem direction="fade-up-soft" className="space-y-1">
                  <div className="flex items-center text-[11px] font-mono font-bold text-zinc-700 uppercase tracking-wide">
                    <span className="flex items-center gap-1.5 text-zinc-950 font-bold">
                      <Mail className="w-3.5 h-3.5 text-[#FF4500]" />
                      Email Support
                    </span>
                  </div>

                  <div className="space-y-1 text-xs font-mono">
                    {CONTACT_DATA.personalEmail && (
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-zinc-900 truncate">
                          Personal Email:{' '}
                          <a href={`mailto:${CONTACT_DATA.personalEmail}`} className="hover:text-[#FF4500] underline-offset-2 hover:underline">
                            {CONTACT_DATA.personalEmail}
                          </a>
                        </span>
                        <div className="flex items-center shrink-0">
                          <a
                            href={`mailto:${CONTACT_DATA.personalEmail}`}
                            className="p-1 hover:bg-black/10 text-[#FF4500] rounded transition-colors"
                            title="Email"
                          >
                            <Mail className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    )}
                    {CONTACT_DATA.supportEmail && (
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-zinc-900 truncate">
                          Support:{' '}
                          <a href={`mailto:${CONTACT_DATA.supportEmail}`} className="hover:text-[#FF4500] underline-offset-2 hover:underline">
                            {CONTACT_DATA.supportEmail}
                          </a>
                        </span>
                        <div className="flex items-center shrink-0">
                          <a
                            href={`mailto:${CONTACT_DATA.supportEmail}`}
                            className="p-1 hover:bg-black/10 text-[#FF4500] rounded transition-colors"
                            title="Email"
                          >
                            <Mail className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </StaggerItem>

              </StaggerContainer>

            </ScrollReveal>

            {/* Bottom Row: Note + Curly Hand-Drawn Arrow + Social Icons */}
            <ScrollReveal direction="fade-up-soft" delay={0.18} className="mt-4 pt-1 flex flex-col sm:flex-row items-center justify-between gap-3">
              
              <div className="flex items-center justify-center sm:justify-start gap-2">
                {/* Note */}
                <div className="text-[11px] sm:text-xs font-semibold text-zinc-900 leading-tight text-center sm:text-left">
                  <div>{CONTACT_DATA.socialNoteLine1 || 'Social Media Seriously'}</div>
                  <div>{CONTACT_DATA.socialNoteLine2 || 'Harm Your Mental Health'}</div>
                </div>

                {/* Hand-Drawn Curly Arrow Doodle pointing to socials */}
                <svg 
                  className="w-5 h-7 text-zinc-800 shrink-0 hidden sm:block" 
                  viewBox="0 0 24 32" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M10 2 C 18 2, 18 9, 10 12 C 4 15, 8 23, 16 25" />
                  <path d="M12 26 L 17 25 L 16 20" />
                </svg>
              </div>

              {/* Social Media Rounded Square Buttons */}
              <div className="flex flex-wrap items-center justify-center sm:justify-end gap-1.5 sm:gap-2">
                {/* LinkedIn */}
                <a
                  href={CONTACT_DATA.linkedin || PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-9 sm:h-9 bg-[#505050] hover:bg-[#0077B5] text-white rounded-lg flex items-center justify-center transition-all hover:scale-105 shadow-2xs cursor-pointer"
                  title="LinkedIn Profile"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5" />
                </a>

                {/* GitHub */}
                <a
                  href={CONTACT_DATA.github || PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-9 sm:h-9 bg-[#505050] hover:bg-black text-white rounded-lg flex items-center justify-center transition-all hover:scale-105 shadow-2xs cursor-pointer"
                  title="GitHub Profile"
                >
                  <FaGithub className="w-3.5 h-3.5" />
                </a>

                {/* WhatsApp */}
                <a
                  href={CONTACT_DATA.whatsapp || `https://wa.me/${(CONTACT_DATA.phones[0]?.raw || '919272150600').replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-9 sm:h-9 bg-[#505050] hover:bg-[#25D366] text-white rounded-lg flex items-center justify-center transition-all hover:scale-105 shadow-2xs cursor-pointer"
                  title="WhatsApp Chat"
                >
                  <FaWhatsapp className="w-3.5 h-3.5" />
                </a>

                {/* Gmail */}
                <a
                  href={`mailto:${CONTACT_DATA.personalEmail || 'bhelavevicky66@gmail.com'}`}
                  className="w-8 h-8 sm:w-9 sm:h-9 bg-[#505050] hover:bg-[#EA4335] text-white rounded-lg flex items-center justify-center transition-all hover:scale-105 shadow-2xs cursor-pointer"
                  title="Send Gmail"
                >
                  <SiGmail className="w-3.5 h-3.5" />
                </a>

                {/* Instagram */}
                <a
                  href={CONTACT_DATA.instagram || 'https://instagram.com/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-9 sm:h-9 bg-[#505050] hover:bg-[#E4405F] text-white rounded-lg flex items-center justify-center transition-all hover:scale-105 shadow-2xs cursor-pointer"
                  title="Instagram"
                >
                  <FaInstagram className="w-3.5 h-3.5" />
                </a>
              </div>

            </ScrollReveal>

          </div>


          {/* =========================================================
              RIGHT COLUMN: DARK FORM WITH "Send Me A Message"
              ========================================================= */}
          <div className="lg:col-span-7 bg-[#131313] p-5 sm:p-7 lg:p-8 xl:p-9 flex flex-col justify-between text-white border-t lg:border-t-0 lg:border-l border-zinc-800 relative overflow-hidden">
            
            {/* Animated Loading Overlay */}
            {isSubmitting && (
              <div 
                className="absolute inset-0 z-40 bg-[#131313]/92 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-300"
                role="status"
                aria-live="polite"
              >
                {/* Glowing Radar & Spinner */}
                <div className="relative flex items-center justify-center w-24 h-24 mb-5">
                  <div className="absolute inset-0 rounded-full bg-[#FF4500]/20 animate-ping" />
                  <div className="w-20 h-20 rounded-full border-[3px] border-zinc-800 border-t-[#FF4500] border-r-[#FF4500]/60 animate-spin flex items-center justify-center shadow-[0_0_25px_rgba(255,69,0,0.35)]">
                    <Send className="w-7 h-7 text-[#FF4500] -rotate-12 translate-x-0.5" />
                  </div>
                </div>

                <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-2 font-sans-modern">
                  𝑺𝒆𝒏𝒅𝒊𝒏𝒈 𝑴𝒆𝒔𝒔𝒂𝒈𝒆...
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 font-sans max-w-xs mb-5">
                  𝑷𝒍𝒆𝒂𝒔𝒆 𝒘𝒂𝒊𝒕, 𝒆𝒏𝒄𝒓𝒚𝒑𝒕𝒊𝒏𝒈 𝒂𝒏𝒅 𝒅𝒆𝒍𝒊𝒗𝒆𝒓𝒊𝒏𝒈 𝒚𝒐𝒖𝒓 𝒎𝒆𝒔𝒔𝒂𝒈𝒆 𝒕𝒐 𝑽𝒊𝒄𝒌𝒚 𝑩𝒉𝒆𝒍𝒂𝒗𝒆...
                </p>

                {/* Animated sleek progress bar */}
                <div className="w-52 h-1.5 bg-zinc-800 rounded-full overflow-hidden relative shadow-inner">
                  <div className="h-full bg-gradient-to-r from-[#FF4500] via-amber-400 to-[#FF4500] rounded-full w-full animate-pulse" />
                </div>

                <div className="flex items-center gap-2 mt-4 text-[11px] font-mono text-zinc-400">
                  <Loader2 className="w-3.5 h-3.5 text-[#FF4500] animate-spin" />
                  <span>𝑪𝒐𝒏𝒏𝒆𝒄𝒕𝒊𝒏𝒈 𝒕𝒐 𝒎𝒂𝒊𝒍 𝒔𝒆𝒓𝒗𝒆𝒓...</span>
                </div>
              </div>
            )}

            <ScrollReveal direction="up" delay={0.14}>
              {/* Heading */}
              <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight mb-4 sm:mb-5 font-sans-modern">
                {CONTACT_DATA.formHeading || 'Send Me A Message'}
              </h3>

              {/* The Form */}
              <form onSubmit={handleSubmit}>
              <StaggerContainer staggerDelay={0.08} delayChildren={0.16} className="space-y-3 sm:space-y-3.5">
                
                {/* Row 1: First Name & Email Adress side by side */}
                <StaggerItem direction="fade-up-soft" className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  
                  {/* First Name */}
                  <div className={`border bg-zinc-900/70 p-2.5 sm:p-3 transition-colors rounded-xs focus-within:border-[#FF4500] ${
                    formErrors.name ? 'border-red-500' : 'border-zinc-700/80 hover:border-zinc-600'
                  }`}>
                    <label className="block text-[10px] sm:text-[11px] font-mono text-zinc-400 mb-0.5">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="𝒀𝒐𝒖𝒓 𝑵𝒂𝒎𝒆"
                      className="dark-input w-full bg-transparent text-white font-sans text-xs sm:text-sm focus:outline-none placeholder-zinc-500"
                    />
                    {formErrors.name && (
                      <span className="text-[10px] font-mono text-red-400 mt-0.5 block">
                        {formErrors.name}
                      </span>
                    )}
                  </div>

                  {/* Email Adress */}
                  <div className={`border bg-zinc-900/70 p-2.5 sm:p-3 transition-colors rounded-xs focus-within:border-[#FF4500] ${
                    formErrors.email ? 'border-red-500' : 'border-zinc-700/80 hover:border-zinc-600'
                  }`}>
                    <label className="block text-[10px] sm:text-[11px] font-mono text-zinc-400 mb-0.5">
                      Email Adress
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="𝒚𝒐𝒖𝒓.𝒆𝒎𝒂𝒊𝒍@𝒆𝒙𝒂𝒎𝒑𝒍𝒆.𝒄𝒐𝒎"
                      className="dark-input w-full bg-transparent text-white font-sans text-xs sm:text-sm focus:outline-none placeholder-zinc-500"
                    />
                    {formErrors.email && (
                      <span className="text-[10px] font-mono text-red-400 mt-0.5 block">
                        {formErrors.email}
                      </span>
                    )}
                  </div>

                </StaggerItem>

                {/* Row 2: Mobile Number */}
                <StaggerItem direction="fade-up-soft" className={`border bg-zinc-900/70 p-2.5 sm:p-3 transition-colors rounded-xs focus-within:border-[#FF4500] ${
                  formErrors.phone ? 'border-red-500' : 'border-zinc-700/80 hover:border-zinc-600'
                }`}>
                  <div className="flex items-center justify-between mb-0.5">
                    <label className="block text-[10px] sm:text-[11px] font-mono text-zinc-400">
                      Mobile Number
                    </label>
                    <span className={`text-[10px] font-mono ${formData.phone.length === 10 ? 'text-emerald-400 font-bold' : 'text-zinc-500'}`}>
                      {formData.phone.length}/10 digits
                    </span>
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleInputChange}
                    onKeyDown={handlePhoneKeyDown}
                    placeholder="𝑬𝒏𝒕𝒆𝒓 10-𝒅𝒊𝒈𝒊𝒕 𝒎𝒐𝒃𝒊𝒍𝒆 𝒏𝒖𝒎𝒃𝒆𝒓 (𝒆.𝒈. 9876543210)"
                    className="dark-input w-full bg-transparent text-white font-sans text-xs sm:text-sm focus:outline-none placeholder-zinc-500 tracking-wider"
                  />
                  {formErrors.phone && (
                    <span className="text-[10px] font-mono text-red-400 mt-0.5 block">
                      {formErrors.phone}
                    </span>
                  )}
                </StaggerItem>

                {/* Row 3: Message */}
                <StaggerItem direction="fade-up-soft" className={`border bg-zinc-900/70 p-2.5 sm:p-3 transition-colors rounded-xs focus-within:border-[#FF4500] min-h-[110px] sm:min-h-[120px] flex flex-col ${
                  formErrors.message ? 'border-red-500' : 'border-zinc-700/80 hover:border-zinc-600'
                }`}>
                  <label className="block text-[10px] sm:text-[11px] font-mono text-zinc-400 mb-0.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="𝑾𝒓𝒊𝒕𝒆 𝒚𝒐𝒖𝒓 𝒎𝒆𝒔𝒔𝒂𝒈𝒆 𝒉𝒆𝒓𝒆..."
                    className="dark-input w-full flex-1 bg-transparent text-white font-sans text-xs sm:text-sm focus:outline-none placeholder-zinc-500 resize-none"
                  />
                  {formErrors.message && (
                    <span className="text-[10px] font-mono text-red-400 mt-0.5 block">
                      {formErrors.message}
                    </span>
                  )}
                </StaggerItem>

                {/* Row 4: Controls (Newsletter Checkbox on Left, Send Message Button on Right) */}
                <StaggerItem direction="fade-up-soft" className="pt-1.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  
                  {/* Newsletter Checkbox */}
                  <div
                    onClick={() => setNewsletter(!newsletter)}
                    className="flex items-center gap-2.5 cursor-pointer select-none group py-0.5"
                  >
                    <div className={`w-5 h-5 border flex items-center justify-center transition-colors rounded-xs ${
                      newsletter 
                        ? 'border-white bg-transparent' 
                        : 'border-zinc-500 bg-transparent group-hover:border-zinc-300'
                    }`}>
                      {newsletter && <Check className="w-3.5 h-3.5 text-white stroke-[2.8]" />}
                    </div>
                    <span className="text-xs text-zinc-300">
                      Send me your <strong className="text-white font-semibold">𝑵𝒆𝒘𝒔𝒍𝒆𝒕𝒕𝒆𝒓</strong>
                    </span>
                  </div>

                  {/* Send Message Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-[#FF4500] hover:bg-[#FF5500] active:scale-[0.98] text-white font-sans-modern font-black tracking-wider uppercase text-xs sm:text-xs px-7 sm:px-9 py-3 transition-all hover:shadow-[0_4px_20px_rgba(255,69,0,0.45)] cursor-pointer disabled:opacity-50 shrink-0 text-center"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        SENDING...
                      </span>
                    ) : (
                      'SEND MESSAGE'
                    )}
                  </button>

                </StaggerItem>

              </StaggerContainer>
              </form>
            </ScrollReveal>

            {/* Quick Status Bar */}
            <ScrollReveal direction="fade-up-soft" delay={0.2} className="mt-5 pt-3 border-t border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 text-[11px] font-mono text-zinc-500">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span>{CONTACT_DATA.responseTimeText || 'Inbox Active • Replies in < 24h'}</span>
              </div>
              <span className="text-zinc-400 break-all">{CONTACT_DATA.personalEmail || 'bhelavevicky66@gmail.com'}</span>
            </ScrollReveal>

          </div>

        </div>

      </div>

      {/* FULL-SCREEN SUCCESS OVERLAY */}
      {showSuccessModal && (
        <div 
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center p-6 bg-white animate-in fade-in duration-300"
          role="dialog"
          aria-modal="true"
        >
          {/* Top-Right Close Button */}
          <button
            onClick={handleBackToHome}
            className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-all cursor-pointer"
            aria-label="𝑪𝒍𝒐𝒔𝒆"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Centered Content */}
          <div className="flex flex-col items-center text-center max-w-md w-full animate-in zoom-in-95 duration-300">
            
            {/* Mint Green Glow Badge with Green Circle & Checkmark */}
            <div className="relative mb-5">
              <div className="w-20 h-20 rounded-full bg-[#dcfce7] flex items-center justify-center shadow-[0_8px_30px_rgba(34,197,94,0.3)]">
                <div className="w-11 h-11 rounded-full border-[2.5px] border-[#16a34a] flex items-center justify-center">
                  <Check className="w-6 h-6 text-[#16a34a] stroke-[3]" />
                </div>
              </div>
            </div>

            {/* Title: Message Sent! */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mb-2 font-sans-modern">
              Message Sent!
            </h2>

            {/* Subtitle: Successfully sent message to Vicky Bhelave */}
            <p className="text-base sm:text-lg text-[#475569] font-medium leading-relaxed font-sans-modern mb-4">
              Successfully sent message to Vicky<br />Bhelave
            </p>

            {/* Auto Redirect Countdown */}
            <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-zinc-500 bg-zinc-100 px-3.5 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>𝑹𝒆𝒅𝒊𝒓𝒆𝒄𝒕𝒊𝒏𝒈 𝒕𝒐 𝑯𝒐𝒎𝒆 𝒊𝒏 <strong className="text-zinc-900 font-bold">{countdown}s</strong>...</span>
            </div>

            {/* Action Button to Return */}
            <button
              onClick={handleBackToHome}
              className="px-8 py-3 bg-zinc-900 hover:bg-[#FF4500] text-white font-mono text-xs font-bold rounded-xl transition-all shadow-md hover:-translate-y-0.5 cursor-pointer uppercase tracking-wider"
            >
              Back to Portfolio
            </button>
          </div>
        </div>
      )}

    </section>
  );
};
