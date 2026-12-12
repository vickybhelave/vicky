import React, { useState, useEffect } from 'react';

export const ScrollProgressBar: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScrollProgress = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const progress = Math.min(Math.max((scrollY / docHeight) * 100, 0), 100);
        setScrollProgress(progress);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollProgress);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 pointer-events-none bg-zinc-200 overflow-hidden"
      aria-hidden="true"
    >
      {/* Progress track runner */}
      <div
        className="h-full bg-gradient-to-r from-[#FF6A00] via-[#FFA726] to-[#FF6A00] shadow-[0_0_8px_#FF6A00] transition-[width] duration-75 ease-out relative"
        style={{ width: `${scrollProgress}%` }}
      >
        {/* Head Point */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-[3px] bg-white shadow-[0_0_6px_#FF6A00]" />
      </div>
    </div>
  );
};
