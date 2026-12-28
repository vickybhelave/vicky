import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { resolveAssetUrl } from '../utils/assetResolver';
import { 
  X, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

interface ImageLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  title: string;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  isOpen,
  onClose,
  images,
  currentIndex,
  onSelectIndex,
  title
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onSelectIndex((currentIndex - 1 + images.length) % images.length);
      }
      if (e.key === 'ArrowRight') {
        onSelectIndex((currentIndex + 1) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, currentIndex, images.length, onClose, onSelectIndex]);

  if (!isOpen || images.length === 0) return null;

  const resolvedImages = images.map((img) => resolveAssetUrl(img));
  const currentImage = resolvedImages[currentIndex] || resolvedImages[0];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectIndex((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectIndex((currentIndex + 1) % images.length);
  };

  const modalContent = (
    <div 
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-between bg-black/95 backdrop-blur-xl p-3 sm:p-5 transition-all duration-300 animate-fadeIn cursor-zoom-out select-none"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image preview`}
    >
      {/* Prominent Floating CUT / Close ('X') Button in Top-Right Corner */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="fixed top-3 right-3 sm:top-5 sm:right-6 z-[10020] flex items-center gap-2 px-3 sm:px-3.5 py-2 bg-zinc-900/95 hover:bg-[#FF4500] text-white hover:text-black border-2 border-zinc-600 hover:border-[#FF4500] rounded-full shadow-[0_4px_25px_rgba(0,0,0,0.8)] transition-all duration-200 cursor-pointer group hover:scale-105 active:scale-95"
        title="Close Preview (ESC or click outside)"
        aria-label="Close Preview"
      >
        <span className="text-xs font-mono font-bold tracking-wider uppercase hidden sm:inline">
          Close
        </span>
        <X className="w-5 h-5 stroke-[2.8] group-hover:rotate-90 transition-transform duration-200 text-[#FF4500] group-hover:text-black" />
      </button>

      {/* Top Header Bar */}
      <div 
        className="w-full max-w-6xl flex items-center justify-between border-b border-zinc-800 pb-2.5 pt-1 z-10 pr-16 sm:pr-32 cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 sm:gap-3 truncate">
          <span className="w-2 h-2 rounded-full bg-[#FF4500] animate-pulse shadow-[0_0_8px_#FF4500] shrink-0" />
          <h4 className="text-white font-sans-modern font-bold text-xs sm:text-sm tracking-wide flex items-center gap-2 truncate">
            <span className="truncate">{title}</span>
            <span className="text-[#FF4500] font-mono text-[11px] shrink-0 hidden sm:inline">// 𝑺𝑪𝑹𝑬𝑬𝑵𝑺𝑯𝑶𝑻 𝑷𝑹𝑬𝑽𝑰𝑬𝑾</span>
          </h4>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-mono text-zinc-300 bg-zinc-900 border border-zinc-700 px-2.5 py-0.5 rounded-md">
            <span className="text-[#FF4500] font-bold">{currentIndex + 1}</span> / {images.length}
          </span>
        </div>
      </div>

      {/* Main Image Display with Left/Right Arrows - Clicking anywhere in empty space closes the modal */}
      <div 
        className="relative w-full max-w-6xl flex-1 flex items-center justify-center my-2 cursor-zoom-out"
        onClick={onClose}
      >
        {/* Previous Button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-2 sm:left-4 z-20 p-2.5 sm:p-3 bg-zinc-900/90 hover:bg-[#FF4500] text-white hover:text-black border border-zinc-700 hover:border-[#FF4500] rounded-xl transition-all cursor-pointer shadow-lg backdrop-blur-md hover:scale-105 active:scale-95"
            aria-label="Previous image"
            title="Previous (Left Arrow)"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>
        )}

        {/* Display Image with Clean Frame + Top-Right Cross ('X') Button */}
        <div 
          className="relative max-h-[70vh] sm:max-h-[74vh] w-auto max-w-full border border-zinc-700 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] bg-black cursor-default"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute -top-3.5 -right-3.5 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-zinc-950 hover:bg-[#FF4500] text-white hover:text-black border-2 border-[#FF4500] shadow-[0_4px_18px_rgba(0,0,0,0.75)] flex items-center justify-center transition-all duration-200 cursor-pointer hover:scale-110 active:scale-95"
            aria-label="Close image"
            title="Close"
          >
            <X className="w-5 h-5 stroke-[2.8]" />
          </button>

          <img
            src={currentImage}
            alt={`${title} - Preview ${currentIndex + 1}`}
            className="max-h-[70vh] sm:max-h-[74vh] w-auto max-w-full object-contain rounded-xl transition-all duration-300"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Next Button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-2 sm:right-4 z-20 p-2.5 sm:p-3 bg-zinc-900/90 hover:bg-[#FF4500] text-white hover:text-black border border-zinc-700 hover:border-[#FF4500] rounded-xl transition-all cursor-pointer shadow-lg backdrop-blur-md hover:scale-105 active:scale-95"
            aria-label="Next image"
            title="Next (Right Arrow)"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnails Strip & Click Outside Hint */}
      <div 
        className="w-full max-w-4xl flex flex-col items-center gap-1.5 py-1 z-10 cursor-default"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <div className="flex items-center justify-center gap-2 sm:gap-2.5 overflow-x-auto py-1 px-4 max-w-full">
            {resolvedImages.map((img, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => onSelectIndex(idx)}
                className={`relative w-16 sm:w-20 aspect-video border rounded-lg transition-all cursor-pointer overflow-hidden shrink-0 ${
                  currentIndex === idx 
                    ? 'border-[#FF4500] scale-105 shadow-md ring-2 ring-[#FF4500]' 
                    : 'border-zinc-800 opacity-60 hover:opacity-100 hover:border-[#FF4500]'
                }`}
              >
                <img 
                  src={img} 
                  alt={`Thumbnail ${idx + 1}`} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 bg-black/80 px-1 py-0.2 text-[9px] font-mono text-zinc-300">
                  0{idx + 1}
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="text-[11px] font-mono text-zinc-400 flex items-center gap-2 select-none">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Click outside image to close • Press <strong>ESC</strong> to exit</span>
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined') {
    return createPortal(modalContent, document.body);
  }
  return modalContent;
};
