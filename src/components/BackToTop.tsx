'use client';

import { useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { scrollToPreviousSection } from '../lib/smoothScroll';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 480);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top-float${visible ? ' is-visible' : ''}`}
      onClick={scrollToPreviousSection}
      aria-label="Move up one section"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <FiArrowUp aria-hidden="true" />
    </button>
  );
}
