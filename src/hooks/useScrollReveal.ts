import { useEffect } from 'react';

/**
 * Custom hook that handles repeated scroll reveal animations using Intersection Observer.
 * Observes all elements marked with [data-reveal].
 * Re-triggers on scroll up and scroll down when elements enter/leave viewport.
 */
export function useScrollReveal() {
  useEffect(() => {
    // If reduced motion is preferred, reveal everything immediately
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        el.classList.add('is-revealed');
      });
      return;
    }

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Element entered viewport: add revealed class
          entry.target.classList.add('is-revealed');
        } else {
          // Element left viewport: remove class so it can re-trigger on subsequent scroll
          entry.target.classList.remove('is-revealed');
        }
      });
    };

    const observerOptions: IntersectionObserverInit = {
      root: null, // viewport
      rootMargin: '0px 0px -30px 0px', // triggers when element reaches near bottom of viewport
      threshold: 0.05 // 5% visibility required
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const observeAll = () => {
      const elements = document.querySelectorAll('[data-reveal]');
      elements.forEach((el) => observer.observe(el));
    };

    observeAll();

    // In case dynamic tabs (like About tabs or filter changes) add/modify DOM elements
    const mutationObserver = new MutationObserver(() => {
      observeAll();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}
