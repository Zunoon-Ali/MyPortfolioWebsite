let frame = 0;
let stopListening: (() => void) | undefined;

export function scrollToPosition(destination: number) {
  if (typeof window === 'undefined') return;
  cancelAnimationFrame(frame);
  stopListening?.();
  const start = window.scrollY;
  const end = Math.max(0, Math.min(destination, document.documentElement.scrollHeight - window.innerHeight));
  if (document.querySelector('.portfolio-root')?.getAttribute('data-motion') === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(end - start) < 2) {
    window.scrollTo(0, end);
    return;
  }
  const duration = Math.min(1600, Math.max(450, Math.abs(end - start) * .22));
  const started = performance.now();
  const cancel = () => { cancelAnimationFrame(frame); stopListening?.(); };
  const listen = () => {
    window.removeEventListener('wheel', cancel);
    window.removeEventListener('touchstart', cancel);
    window.removeEventListener('keydown', cancel);
    stopListening = undefined;
  };
  stopListening = listen;
  window.addEventListener('wheel', cancel, { passive: true });
  window.addEventListener('touchstart', cancel, { passive: true });
  window.addEventListener('keydown', cancel);
  const tick = (now: number) => {
    const t = Math.min(1, (now - started) / duration);
    const eased = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    window.scrollTo(0, start + (end - start) * eased);
    if (t < 1) frame = requestAnimationFrame(tick);
    else listen();
  };
  frame = requestAnimationFrame(tick);
}

export function scrollToPreviousSection() {
  if (typeof window === 'undefined') return;
  const sections = Array.from(document.querySelectorAll<HTMLElement>('.portfolio-section-shell, .portfolio-footer, .project-archive-main'));
  if (!sections.length) return scrollToPosition(0);
  const current = window.scrollY + 120;
  const previous = [...sections].reverse().find((section) => section.offsetTop < current - 140);
  scrollToPosition(previous?.offsetTop ?? 0);
}

export function scrollToSection(id: string) {
  if (id === 'top') return scrollToPosition(0);
  const element = document.getElementById(id);
  if (element) scrollToPosition(element.getBoundingClientRect().top + window.scrollY - 90);
}
