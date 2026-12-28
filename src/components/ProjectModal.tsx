import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { ImageLightboxModal } from './ImageLightboxModal';
import { resolveAssetUrl } from '../utils/assetResolver';
import { sound } from '../utils/audio';
import { 
  X, 
  ExternalLink, 
  Github, 
  Cpu, 
  Layers, 
  CheckCircle, 
  ShieldCheck, 
  Radio,
  Maximize2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  initialImageIndex?: number;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ 
  project, 
  initialImageIndex = 0, 
  onClose 
}) => {
  const [modalImageIndex, setModalImageIndex] = useState(initialImageIndex);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setModalImageIndex(initialImageIndex);
  }, [project, initialImageIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLightboxOpen) onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose, isLightboxOpen]);

  if (!project) return null;

  const rawImages = project.images && project.images.length > 0 
    ? project.images 
    : [project.image];
  const projectImages = rawImages.map((img) => resolveAssetUrl(img));
  const activeImage = projectImages[modalImageIndex] || resolveAssetUrl(project.image);

  return (
    <>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md cursor-pointer animate-fadeIn"
        onClick={onClose}
      >
        
        {/* Modal Dialog Card */}
        <div 
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-zinc-300 rounded-2xl shadow-2xl text-zinc-900 cursor-default"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          {/* Header Telemetry Bar */}
          <div className="sticky top-0 z-20 bg-zinc-50 px-6 py-3.5 border-b border-zinc-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-black font-bold">
                SYSTEM SPEC // OP_{project.number}
              </span>
              <span className="text-zinc-300">|</span>
              <span className="text-xs font-mono text-zinc-600 uppercase font-semibold">
                STATUS: {project.status}
              </span>
            </div>

            <button
              onClick={() => {
                onClose();
              }}
              className="p-1.5 border border-zinc-200 bg-white text-zinc-700 hover:text-[#FF6A00] hover:border-[#FF6A00] rounded-lg transition-colors cursor-pointer"
              aria-label="𝑪𝒍𝒐𝒔𝒆 𝒎𝒐𝒅𝒂𝒍"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Main Visual Preview with Click to Enlarge & Thumbnails */}
            <div className="space-y-3">
              <div 
                className="relative aspect-video w-full overflow-hidden border border-zinc-200 bg-zinc-100 rounded-xl group cursor-pointer shadow-xs"
                onClick={() => setIsLightboxOpen(true)}
              >
                <img
                  src={activeImage}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-80" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono text-zinc-900 border border-zinc-200 rounded-md shadow-2xs flex items-center gap-1.5 font-semibold">
                  <Radio className="w-3 h-3 text-emerald-600 animate-pulse" />
                  <span>𝑳𝑰𝑽𝑬 𝑫𝑬𝑷𝑳𝑶𝒀𝑴𝑬𝑵𝑻 𝑨𝑪𝑻𝑰𝑽𝑬</span>
                </div>

                {/* Enlarge CTA Overlay */}
                <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="px-3 py-1.5 bg-white/95 border border-zinc-200 text-xs font-mono text-black group-hover:text-[#FF6A00] group-hover:border-[#FF6A00] flex items-center gap-1.5 rounded-md shadow-md transition-colors">
                    <Maximize2 className="w-3.5 h-3.5 text-[#FF6A00]" />
                    <span>𝑬𝑿𝑷𝑨𝑵𝑫 𝑽𝑰𝑬𝑾</span>
                  </div>
                </div>
              </div>

              {/* Thumbnails strip if multiple images */}
              {projectImages.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {projectImages.map((img, tIdx) => (
                    <button
                      key={tIdx}
                      onClick={() => setModalImageIndex(tIdx)}
                      className={`relative w-20 aspect-video rounded-lg border transition-all cursor-pointer overflow-hidden shrink-0 ${
                        modalImageIndex === tIdx
                          ? 'border-[#FF6A00] ring-2 ring-[#FF6A00]'
                          : 'border-zinc-200 opacity-70 hover:opacity-100 hover:border-[#FF6A00]'
                      }`}
                    >
                      <img src={img} alt={`Thumb ${tIdx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <span className="absolute bottom-0 right-0 bg-black/80 px-1 text-[9px] font-mono text-white rounded-tl">
                        0{tIdx + 1}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Titles & Roles */}
            <div className="space-y-2">
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                <span className="text-2xl sm:text-3xl font-black font-sans-modern text-[#FF6A00]">
                  {project.number}
                </span>
                <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-sans-modern font-bold text-zinc-900">
                  {project.title}
                </h3>
                <span className="text-xs font-mono text-[#FF6A00] uppercase border border-[#FF6A00]/40 px-2 py-0.5 bg-orange-50 rounded-md font-semibold">
                  ROLE: {project.role}
                </span>
              </div>
              <p className="text-sm font-sans-modern text-zinc-700 font-semibold">
                {project.tagline}
              </p>
            </div>

            {/* Comprehensive Description */}
            <p className="text-sm sm:text-base font-sans-modern text-zinc-600 leading-relaxed">
              {project.fullDescription}
            </p>

            {/* Architecture Highlights */}
            <div className="p-4 border border-zinc-200 bg-zinc-50 rounded-xl space-y-3">
              <div className="text-xs font-mono text-zinc-900 flex items-center gap-2 font-bold">
                <Cpu className="w-3.5 h-3.5 text-[#FF6A00]" />
                <span>𝑨𝑹𝑪𝑯𝑰𝑻𝑬𝑪𝑻𝑼𝑹𝑨𝑳 𝑬𝑿𝑬𝑪𝑼𝑻𝑰𝑶𝑵 𝑯𝑰𝑮𝑯𝑳𝑰𝑮𝑯𝑻𝑺</span>
              </div>
              <div className={project.architectureHighlights.length > 4 ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-2.5'}>
                {project.architectureHighlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-sans-modern text-zinc-700 bg-white p-2.5 border border-zinc-200 rounded-lg">
                    <span className="text-[#FF6A00] font-mono mt-0.5 shrink-0 font-bold">{'>'}</span>
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Arsenal Matrix */}
            <div>
              <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2.5 flex items-center gap-2 font-semibold">
                <Layers className="w-3.5 h-3.5 text-[#FF6A00]" />
                <span>𝑫𝑬𝑷𝑳𝑶𝒀𝑬𝑫 𝑻𝑬𝑪𝑯𝑵𝑶𝑳𝑶𝑮𝑰𝑬𝑺 & 𝑳𝑰𝑩𝑹𝑨𝑹𝑰𝑬𝑺</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-mono border border-zinc-200 bg-zinc-50 text-zinc-800 rounded-md hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTAs */}
            <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-[#FF6A00] hover:bg-[#FFA726] text-black font-sans-modern font-bold text-xs tracking-wider uppercase transition-all flex items-center gap-2 rounded-xl shadow-[0_2px_10px_rgba(255,106,0,0.3)] hover:-translate-y-0.5"
                >
                  <span>𝑶𝑷𝑬𝑵 𝑳𝑰𝑽𝑬 𝑨𝑷𝑷𝑳𝑰𝑪𝑨𝑻𝑰𝑶𝑵</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 border border-zinc-200 bg-zinc-50 text-zinc-900 font-sans-modern font-semibold text-xs tracking-wider uppercase hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors flex items-center gap-2 rounded-xl"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>𝑹𝑬𝑷𝑶𝑺𝑰𝑻𝑶𝑹𝒀</span>
                  </a>
                )}
              </div>

              <button
                onClick={() => {
                  onClose();
                }}
                className="text-xs font-mono text-zinc-500 hover:text-[#FF6A00] transition-colors cursor-pointer"
              >
                [ CLOSE INSPECTOR ]
              </button>
            </div>

          </div>

        </div>

      </div>

    {/* Fullscreen Lightbox for Modal Image Preview */}
    <ImageLightboxModal
      isOpen={isLightboxOpen}
      onClose={() => setIsLightboxOpen(false)}
      images={projectImages}
      currentIndex={modalImageIndex}
      onSelectIndex={(index) => setModalImageIndex(index)}
      title={project.title}
    />
  </>
  );
};
