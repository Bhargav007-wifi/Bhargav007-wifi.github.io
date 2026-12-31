import React, { useEffect, useRef } from 'react';

export type FluxIntensity = 'calm' | 'vibrant';

interface FluidBackgroundProps {
  intensity: FluxIntensity;
}

export const FluidBackground: React.FC<FluidBackgroundProps> = ({ intensity }) => {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const isVibrant = intensity === 'vibrant';

  // Desktop-only mouse-following neon ambient glow (disabled on touch devices, zero React re-renders)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const el = glowRef.current;
    if (!el) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        el.style.opacity = '1';
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;
      el.style.transform = `translate3d(${currentX - 260}px, ${currentY - 260}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-[#04050C] pointer-events-none select-none"
    >
      {/* Rich obsidian-to-neon atmospheric base wash so glass always has luminous color to refract */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isVibrant ? 'opacity-100' : 'opacity-55'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 22% 14%, rgba(0, 245, 255, 0.16), transparent 62%), radial-gradient(ellipse 75% 55% at 78% 18%, rgba(168, 85, 247, 0.18), transparent 64%), radial-gradient(ellipse 85% 60% at 50% 88%, rgba(124, 58, 237, 0.16), transparent 66%)',
        }}
      />

      {/* 5 GPU-accelerated screen-blended Neon Cyan (#00F5FF, #06B6D4) + Electric Purple (#A855F7, #7C3AED) orbs */}
      <div
        className={`absolute inset-0 mix-blend-screen transition-[opacity,filter] duration-700 ${
          isVibrant ? 'opacity-100 saturate-[1.28]' : 'opacity-[0.52] saturate-[0.95]'
        }`}
      >
        {/* Orb 1: Hero Upper-Left / Center-Left Neon Cyan Wave */}
        <div
          className="flux-orb-1 absolute -top-[10%] left-[2%] h-[58vw] w-[58vw] min-h-[380px] min-w-[380px] max-h-[760px] max-w-[760px] rounded-full blur-[72px] md:blur-[96px]"
          style={{
            background:
              'radial-gradient(circle at 42% 42%, rgba(0, 245, 255, 0.54) 0%, rgba(6, 182, 212, 0.32) 42%, transparent 72%)',
          }}
        />

        {/* Orb 2: Hero Upper-Right / Center-Right Electric Neon Purple Wave */}
        <div
          className="flux-orb-2 absolute -top-[6%] right-[0%] h-[60vw] w-[60vw] min-h-[380px] min-w-[380px] max-h-[780px] max-w-[780px] rounded-full blur-[76px] md:blur-[100px]"
          style={{
            background:
              'radial-gradient(circle at 52% 46%, rgba(168, 85, 247, 0.55) 0%, rgba(124, 58, 237, 0.32) 44%, transparent 73%)',
          }}
        />

        {/* Orb 3: Center-Stage Cyan-to-Purple Flowing Wave directly behind Hero & Bento Cards */}
        <div
          className="flux-orb-5 absolute top-[24%] left-[22%] h-[48vw] w-[56vw] min-h-[320px] min-w-[360px] max-h-[640px] max-w-[740px] rounded-full blur-[80px] md:blur-[104px]"
          style={{
            background:
              'radial-gradient(circle at 38% 50%, rgba(6, 182, 212, 0.42) 0%, rgba(168, 85, 247, 0.34) 48%, transparent 74%)',
          }}
        />

        {/* Orb 4: Lower-Left Electric Violet Pool */}
        <div
          className="flux-orb-3 absolute -bottom-[14%] left-[6%] h-[58vw] w-[58vw] min-h-[380px] min-w-[380px] max-h-[760px] max-w-[760px] rounded-full blur-[78px] md:blur-[106px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.54) 0%, rgba(168, 85, 247, 0.28) 46%, transparent 74%)',
          }}
        />

        {/* Orb 5: Lower-Right Neon Cyan Counter-Wave */}
        <div
          className="flux-orb-4 absolute -bottom-[10%] right-[4%] h-[50vw] w-[50vw] min-h-[340px] min-w-[340px] max-h-[660px] max-w-[660px] rounded-full blur-[74px] md:blur-[98px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(0, 245, 255, 0.45) 0%, rgba(6, 182, 212, 0.24) 45%, transparent 73%)',
          }}
        />
      </div>

      {/* Mouse-following neon cyan-to-purple ambient spotlight (desktop fine pointer only) */}
      <div
        ref={glowRef}
        className="hidden md:block fixed top-0 left-0 h-[520px] w-[520px] rounded-full opacity-0 mix-blend-screen transition-opacity duration-500 will-change-transform"
        style={{
          background: isVibrant
            ? 'radial-gradient(circle, rgba(0, 245, 255, 0.28) 0%, rgba(168, 85, 247, 0.2) 44%, transparent 72%)'
            : 'radial-gradient(circle, rgba(6, 182, 212, 0.14) 0%, rgba(124, 58, 237, 0.1) 46%, transparent 72%)',
          filter: 'blur(42px)',
        }}
      />

      {/* Subtle architectural grid lines masked to center-top */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.65) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 18%, black 20%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 18%, black 20%, transparent 82%)',
        }}
      />

      {/* Fine-grain noise overlay */}
      <div className="flux-noise absolute inset-0 opacity-[0.032] mix-blend-overlay" />
    </div>
  );
};
