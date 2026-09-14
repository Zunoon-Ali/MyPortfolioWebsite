import React, { useEffect, useState, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [contextLabel, setContextLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const ringRef = useRef<{ x: number; y: number }>({ x: -100, y: -100 });
  const targetRef = useRef<{ x: number; y: number }>({ x: -100, y: -100 });
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    // Check if device supports fine hover
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    // Smooth trailing ring animation with linear interpolation
    const render = () => {
      const ease = 0.18;
      ringRef.current.x += (targetRef.current.x - ringRef.current.x) * ease;
      ringRef.current.y += (targetRef.current.y - ringRef.current.y) * ease;
      setRingPos({ x: ringRef.current.x, y: ringRef.current.y });
      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    // Context label detection via element hovering
    const handleElementOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest(
        '[data-cursor], button, a, .project-card, .capability-card'
      ) as HTMLElement | null;
      if (target) {
        setIsHovered(true);
        const label = target.getAttribute('data-cursor');
        if (label) {
          setContextLabel(label);
        } else if (target.tagName === 'BUTTON' || target.tagName === 'A') {
          setContextLabel('');
        }
      } else {
        setIsHovered(false);
        setContextLabel('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleElementOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleElementOver);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      <div
        className="custom-cursor-dot"
        style={{
          transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)`,
          opacity: contextLabel ? 0 : 1,
        }}
      />
      <div
        className={`custom-cursor-ring ${isHovered ? 'is-hovering' : ''} ${
          contextLabel ? 'is-context' : ''
        }`}
        style={{
          transform: `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        {contextLabel && (
          <span className="custom-cursor-label">{contextLabel}</span>
        )}
      </div>
    </>
  );
};

export default CustomCursor;
