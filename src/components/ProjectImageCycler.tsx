import React, { useState, useEffect, useRef } from 'react';
import { Maximize2, ChevronLeft, ChevronRight, Cpu } from 'lucide-react';

interface ProjectImageCyclerProps {
  images: string[];
  title: string;
  status: string;
  onOpenInspect: (index: number) => void;
}

export const ProjectImageCycler: React.FC<ProjectImageCyclerProps> = ({
  images,
  title,
  status,
  onOpenInspect
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const safeImages = images && images.length > 0 ? images : ['/src/assets/images/preview_calcchat_vault_1791614513466.jpg'];

  useEffect(() => {
    // If only 1 image or hovered, do not cycle automatically
    if (safeImages.length <= 1) return;

    // 2-second repeat interval as requested ("2 second bdhh dhusri ase 4 aaterhn achiye repet repet")
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % safeImages.length);
    }, 2000);

    timerRef.current = interval;

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [safeImages.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % safeImages.length);
  };

  return (
    <div 
      className="relative aspect-video w-full overflow-hidden border border-zinc-200 bg-zinc-100 rounded-xl group/preview cursor-pointer select-none shadow-2xs"
      onClick={() => onOpenInspect(currentIndex)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Images with smooth crossfade transition */}
      {safeImages.map((imgSrc, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            currentIndex === idx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={imgSrc}
            alt={`${title} Preview ${idx + 1}`}
            className="w-full h-full object-cover object-top group-hover/preview:scale-105 transition-transform duration-700 ease-out"
            referrerPolicy="no-referrer"
          />
        </div>
      ))}

      {/* Gentle bottom scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 z-10 pointer-events-none" />

      {/* Top Status Strip */}
      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono text-zinc-900 border border-zinc-200 rounded-md shadow-2xs flex items-center gap-1.5 z-20 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-semibold">{status}</span>
        {safeImages.length > 1 && (
          <span className="text-[10px] text-zinc-500 border-l border-zinc-200 pl-1.5 ml-1 font-mono">
            {currentIndex + 1}/{safeImages.length}
          </span>
        )}
      </div>

      {/* Image navigation arrow controls */}
      {safeImages.length > 1 && (
        <div className="absolute inset-y-0 inset-x-2 flex items-center justify-between z-30 opacity-0 group-hover/preview:opacity-100 transition-opacity duration-200">
          <button
            onClick={handlePrev}
            className="p-1.5 rounded-md bg-white/90 hover:bg-black text-black hover:text-white border border-zinc-200 transition-colors cursor-pointer shadow-xs"
            aria-label="𝑷𝒓𝒆𝒗𝒊𝒐𝒖𝒔 𝑺𝒍𝒊𝒅𝒆"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="p-1.5 rounded-md bg-white/90 hover:bg-black text-black hover:text-white border border-zinc-200 transition-colors cursor-pointer shadow-xs"
            aria-label="𝑵𝒆𝒙𝒕 𝑺𝒍𝒊𝒅𝒆"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Slide Progress Indicator Dots at Bottom-Left */}
      {safeImages.length > 1 && (
        <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md border border-zinc-200 shadow-2xs">
          {safeImages.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(dotIdx);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === dotIdx
                  ? 'w-5 bg-black'
                  : 'w-2 bg-zinc-300 hover:bg-zinc-500'
              }`}
              aria-label={`Go to image ${dotIdx + 1}`}
            />
          ))}
        </div>
      )}

      {/* Click-to-inspect hint */}
      <div className="absolute bottom-3 right-3 z-20">
        <div className="px-2.5 sm:px-3 py-1.5 rounded-md bg-white/95 backdrop-blur-md border border-zinc-200 text-xs font-mono text-zinc-900 group-hover/preview:bg-[#FF6A00] group-hover/preview:text-black group-hover/preview:border-[#FF6A00] transition-all flex items-center gap-1.5 shadow-2xs">
          <Cpu className="w-3.5 h-3.5 text-[#FF6A00] group-hover/preview:text-black transition-colors" />
          <span className="text-[10px] sm:text-[11px] font-bold tracking-wider">𝑺𝒀𝑺𝑻𝑬𝑴 𝑺𝑷𝑬𝑪𝑺</span>
        </div>
      </div>
    </div>
  );
};
