export function portfolioMotionIsOff() {
  if (typeof document === 'undefined') return false;
  return document.querySelector('.portfolio-root')?.getAttribute('data-motion') === 'off';
}
