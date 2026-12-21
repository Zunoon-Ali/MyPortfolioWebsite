const MOBILE_LAYOUT = '(pointer: coarse), (max-width: 767px)';

/** Adds lightweight, reversible viewport reveals to project cards on mobile. */
export function observeMobileProjectCards(root: HTMLElement, selector: string): () => void {
  if (!window.matchMedia(MOBILE_LAYOUT).matches) return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return () => {};

  const cards = Array.from(root.querySelectorAll<HTMLElement>(selector));
  if (!cards.length) return () => {};

  root.classList.add('mobile-scroll-reveal-ready');
  cards.forEach((card) => card.classList.add('mobile-scroll-reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-mobile-revealed', entry.isIntersecting);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  cards.forEach((card) => observer.observe(card));
  return () => {
    observer.disconnect();
    root.classList.remove('mobile-scroll-reveal-ready');
    cards.forEach((card) => card.classList.remove('mobile-scroll-reveal', 'is-mobile-revealed'));
  };
}
