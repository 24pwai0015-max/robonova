'use client';

import React, { useEffect, useRef } from 'react';

export function SmoothMouseFlow() {
  const auraRef = useRef<HTMLDivElement | null>(null);
  const floatingGridRef = useRef<HTMLDivElement | null>(null);
  const depthPlaneRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Smooth Lerp loop for the floating background & mouse flow
    const animate = () => {
      // Damped physics interpolation (smooth inertia)
      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;

      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      // Normalized coordinates (-1 to +1)
      const normX = (currentX - centerX) / centerX;
      const normY = (currentY - centerY) / centerY;

      // 1. Luminous aura smoothly glides with mouse
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      // 2. Floating Cyber Grid responds dynamically to mouse movement
      if (floatingGridRef.current) {
        const gridShiftX = normX * -24; // Parallax shift opposite to mouse
        const gridShiftY = normY * -20;
        const gridTiltX = normY * 3.5;  // 3D perspective tilt
        const gridTiltY = normX * -3.5;
        floatingGridRef.current.style.transform = `perspective(1000px) translate3d(${gridShiftX}px, ${gridShiftY}px, 0) rotateX(${gridTiltX}deg) rotateY(${gridTiltY}deg)`;
      }

      // 3. Secondary subtle depth plane floating with greater offset
      if (depthPlaneRef.current) {
        const depthShiftX = normX * -40;
        const depthShiftY = normY * -32;
        depthPlaneRef.current.style.transform = `translate3d(${depthShiftX}px, ${depthShiftY}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Interactive Floating Grid (moves and tilts with mouse movement) */}
      <div
        ref={floatingGridRef}
        className="absolute -inset-[60px] opacity-[0.22] will-change-transform"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(158, 198, 68, 0.18) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(158, 198, 68, 0.18) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          transformStyle: 'preserve-3d',
        }}
      />

      {/* 2. Floating Depth Horizon Plane (shifts smoothly on mouse drag) */}
      <div
        ref={depthPlaneRef}
        className="absolute -inset-[80px] opacity-[0.14] will-change-transform"
        style={{
          backgroundImage: `
            radial-gradient(circle 800px at 50% 50%, rgba(158, 198, 68, 0.12), transparent 70%),
            linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '192px 192px',
        }}
      />

      {/* 3. Smooth Luminous Mouse Flow Aura */}
      <div
        ref={auraRef}
        className="absolute -top-[400px] -left-[400px] w-[800px] h-[800px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(158,198,68,0.18) 0%, rgba(132,169,59,0.08) 35%, rgba(255,255,255,0.03) 60%, transparent 75%)',
          filter: 'blur(55px)',
        }}
      />

      {/* 4. Vignette edge framing */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0c0f0a_95%)] pointer-events-none" />
    </div>
  );
}
