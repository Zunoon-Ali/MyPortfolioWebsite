import { useEffect, useRef, useState } from 'react';
import { FiBox, FiCode, FiCpu, FiDatabase, FiLayers, FiShoppingBag } from 'react-icons/fi';

export function safeMediaUrl(value?: string | null) {
  if (!value || value.startsWith('//') || value.includes('\\')) return undefined;
  if (value.startsWith('/')) return value;
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : undefined; }
  catch { return undefined; }
}

export function ProjectSymbol({ category, title }: { category?: string; title: string }) {
  const kind = category + ' ' + title;
  const Icon = /commerce|store|shop|pink|print|fashion/i.test(kind) ? FiShoppingBag
    : /erp|inventory|business|database|pos/i.test(kind) ? FiDatabase
    : /ai|automation|3d|blueprint/i.test(kind) ? FiCpu
    : /design|motion|creative/i.test(kind) ? FiLayers : /gaming/i.test(kind) ? FiBox : FiCode;
  return <span className="project-symbol" aria-hidden="true"><Icon /></span>;
}

export function ProjectMedia({ image, video, title, controls = false }: {
  image?: string | null; video?: string | null; title: string; controls?: boolean;
}) {
  const src = safeMediaUrl(image);
  const clip = safeMediaUrl(video);
  const [failed, setFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || controls || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void element.play().catch(() => {});
      else element.pause();
    }, { threshold: .6 });
    observer.observe(element);
    return () => { observer.disconnect(); element.pause(); };
  }, [clip, controls, failed]);
  if (clip && !failed) return <div className="project-media">
    <video ref={ref} src={clip} poster={src} muted={!controls} loop={!controls} playsInline
      controls={controls} preload="metadata" aria-label={title + ' video preview'} onError={() => setFailed(true)} />
  </div>;
  if (src && !imageFailed) return <div className="project-media"><img src={src} alt={title + ' screenshot'} loading="lazy" decoding="async" onError={() => setImageFailed(true)} /></div>;
  return null;
}
