'use client';

import { useState, useEffect, useRef } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const posRef = useRef({ x: 0, y: 0 });
  const orbitAngleRef = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Hide on mobile
    if (window.innerWidth < 768) return;

    setIsVisible(true);

    const updateCursor = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isLink = target.closest('a, button, [role="button"], input, textarea, select, .card-hover');
      setIsHovering(!!isLink);
    };

    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mousemove', checkHover);
    document.addEventListener('mouseleave', () => setIsVisible(false));
    document.addEventListener('mouseenter', () => setIsVisible(true));

    const animate = () => {
      if (cursorRef.current && ringRef.current && orbitRef.current) {
        const { x, y } = posRef.current;
        
        cursorRef.current.style.left = `${x}px`;
        cursorRef.current.style.top = `${y}px`;

        const ringX = parseFloat(ringRef.current.style.left || `${x}`) || x;
        const ringY = parseFloat(ringRef.current.style.top || `${y}`) || y;
        
        ringRef.current.style.left = `${ringX + (x - ringX) * 0.15}px`;
        ringRef.current.style.top = `${ringY + (y - ringY) * 0.15}px`;

        orbitAngleRef.current += 2;
        const angle = (orbitAngleRef.current * Math.PI) / 180;
        const radius = 30;
        const orbX = x + Math.cos(angle) * radius;
        const orbY = y + Math.sin(angle) * radius;
        orbitRef.current.style.left = `${orbX}px`;
        orbitRef.current.style.top = `${orbY}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', updateCursor);
      document.removeEventListener('mousemove', checkHover);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Main cursor dot */}
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          width: isHovering ? '20px' : '10px',
          height: isHovering ? '20px' : '10px',
          background: isHovering ? 'transparent' : '#3B5BFF',
          border: isHovering ? '2px solid #3B5BFF' : 'none',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.2s ease, height 0.2s ease, background 0.2s ease',
          mixBlendMode: 'normal',
        }}
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          width: isHovering ? '50px' : '36px',
          height: isHovering ? '50px' : '36px',
          border: `2px solid rgba(59, 91, 255, ${isHovering ? '0.8' : '0.4'})`,
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.2s ease, height 0.2s ease, border-color 0.2s ease',
        }}
      />
      {/* Orbiting dot */}
      <div
        ref={orbitRef}
        style={{
          position: 'fixed',
          width: '7px',
          height: '7px',
          background: '#FFB347',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9997,
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 0 8px rgba(255, 179, 71, 0.8)',
        }}
      />
    </>
  );
}
