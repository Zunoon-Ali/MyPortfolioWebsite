import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { FiCpu, FiEye } from 'react-icons/fi';

export const HeroPortraitLens: React.FC = () => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isFullReveal, setIsFullReveal] = useState<boolean>(false);

  // Play AI video ONLY on hover / toggle, pause when cursor leaves
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHovered || isFullReveal) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isHovered, isFullReveal]);

  // GSAP 3D perspective tilt physics
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const xTo = gsap.quickTo(frame, 'rotateY', { duration: 0.4, ease: 'power2.out' });
    const yTo = gsap.quickTo(frame, 'rotateX', { duration: 0.4, ease: 'power2.out' });

    const handleMouseMoveTilt = (e: MouseEvent) => {
      if (!isHovered) return;
      const rect = frame.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotY = (x / (rect.width / 2)) * 10;
      const rotX = -(y / (rect.height / 2)) * 10;
      xTo(rotY);
      yTo(rotX);
    };

    const handleMouseLeaveReset = () => {
      gsap.to(frame, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
      });
    };

    window.addEventListener('mousemove', handleMouseMoveTilt);
    frame.addEventListener('mouseleave', handleMouseLeaveReset);

    return () => {
      window.removeEventListener('mousemove', handleMouseMoveTilt);
      frame.removeEventListener('mouseleave', handleMouseLeaveReset);
    };
  }, [isHovered]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = frameRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const container = frameRef.current;
    if (!container || !e.touches[0]) return;
    const rect = container.getBoundingClientRect();
    const touch = e.touches[0];
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    const y = ((touch.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
    setIsHovered(true);
  };

  return (
    <div className="hero-portrait-wrapper">
      {/* HUD Header Status */}
      <div className="flex items-center justify-between mb-sm px-xs">
        <div className="flex items-center gap-xs">
          <span className="glow-dot" />
          <span className="mono text-xs text-[var(--clr-accent-2)] flex items-center gap-xs">
            <FiCpu className="text-sm" />
            <span>INTERACTIVE SCANNER // 3D HUD</span>
          </span>
        </div>
        <button
          onClick={() => setIsFullReveal(!isFullReveal)}
          className="mono text-xs text-muted hover:text-white transition-colors cursor-pointer flex items-center gap-xs"
        >
          <FiEye className="text-xs" />
          <span>{isFullReveal ? 'Reset Photo' : 'Toggle AI Vision'}</span>
        </button>
      </div>

      {/* 3D Frame Container */}
      <div className="hero-portrait-outer-container">
        <div
          ref={frameRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchMove={handleTouchMove}
          onTouchEnd={() => setIsHovered(false)}
          className="hero-portrait-frame"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Base Layer: Zunoon Ali's Real Photo (Visible by default, crystal clear, NO video) */}
          <img
            src="/assets/zunoon-ali.jpg"
            alt="Zunoon Ali — Software Developer"
            className="portrait-img-real"
          />

          {/* AI Running Video Layer: ACTIVATES & PLAYS ONLY ON HOVER */}
          <div
            className="portrait-ai-video-layer"
            style={{
              opacity: isHovered || isFullReveal ? 1 : 0,
              clipPath: isFullReveal
                ? 'circle(150% at 50% 50%)'
                : isHovered
                ? `circle(110px at ${mousePos.x}% ${mousePos.y}%)`
                : 'circle(0px at 50% 50%)',
              transition: isFullReveal ? 'clip-path 0.5s ease-out' : 'opacity 0.25s ease-out',
            }}
          >
            <video
              ref={videoRef}
              src="/assets/video.mp4"
              loop
              muted
              playsInline
              className="portrait-ai-video-el"
            />
            {/* Cybernetic holographic scanline grid overlay */}
            <div className="portrait-video-scan-grid" />
          </div>

          {/* Glowing Lens Ring Tracking Cursor */}
          {isHovered && !isFullReveal && (
            <div
              className="magical-lens-cursor"
              style={{
                left: `${mousePos.x}%`,
                top: `${mousePos.y}%`,
              }}
            >
              <div className="lens-ring" />
              <div className="lens-crosshair-h" />
              <div className="lens-crosshair-v" />
              <span className="lens-tag">AI ENGINE</span>
            </div>
          )}

          {/* Interactive Hint Pill */}
          <div className="portrait-hint-pill">
            <span className="mono text-xs">
              {isHovered || isFullReveal
                ? 'AI Hologram Active: Streaming Video'
                : 'Hover cursor to activate AI running video'}
            </span>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between mt-sm px-xs text-xs text-muted mono">
        <span className="text-white font-medium">Real Photo // Zunoon Ali</span>
        <span className="text-[var(--clr-accent-2)]">Hover // AI Matrix Stream</span>
      </div>
    </div>
  );
};

export default HeroPortraitLens;
