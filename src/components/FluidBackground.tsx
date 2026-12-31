import React, { useEffect, useRef } from 'react';

export type FluxIntensity = 'calm' | 'vibrant';

interface FluidBackgroundProps {
  intensity: FluxIntensity;
}

export const FluidBackground: React.FC<FluidBackgroundProps> = ({ intensity }) => {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const isVibrant = intensity === 'vibrant';

  // Desktop-only mouse-following ambient glow (disabled on touch devices, zero React re-renders)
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
      el.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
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
      {/* Subtle top-down obsidian neon atmospheric vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,245,255,0.075),rgba(168,85,247,0.04)_42%,transparent_68%)]" />

      {/* 4 GPU-accelerated drifting Neon Cyan + Electric Purple mesh orbs */}
      <div
        className={`absolute inset-0 transition-[opacity,filter] duration-700 ${
          isVibrant ? 'opacity-100 saturate-[1.35]' : 'opacity-[0.5] saturate-[0.9]'
        }`}
      >
        {/* Orb 1: Neon Cyan (#00F5FF -> #22D3EE) */}
        <div
          className="flux-orb-1 absolute -top-[18%] -left-[12%] h-[54vw] w-[54vw] min-h-[340px] min-w-[340px] max-h-[700px] max-w-[700px] rounded-full blur-[95px] md:blur-[130px]"
          style={{
            background:
              'radial-gradient(circle at 40% 40%, rgba(0, 245, 255, 0.38), rgba(34, 211, 238, 0.18) 50%, transparent 74%)',
          }}
        />

        {/* Orb 2: Electric Neon Purple (#A855F7 -> #9333EA) */}
        <div
          className="flux-orb-2 absolute top-[6%] -right-[14%] h-[52vw] w-[52vw] min-h-[330px] min-w-[330px] max-h-[660px] max-w-[660px] rounded-full blur-[100px] md:blur-[132px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.38), rgba(147, 51, 234, 0.18) 54%, transparent 75%)',
          }}
        />

        {/* Orb 3: Deep Electric Violet (#7C3AED -> #A855F7) */}
        <div
          className="flux-orb-3 absolute -bottom-[22%] left-[12%] h-[56vw] w-[56vw] min-h-[360px] min-w-[360px] max-h-[720px] max-w-[720px] rounded-full blur-[105px] md:blur-[138px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.4), rgba(168, 85, 247, 0.16) 54%, transparent 76%)',
          }}
        />

        {/* Orb 4: Neon Cyan-Purple Counter-Glow (#22D3EE -> #9333EA) */}
        <div
          className="flux-orb-4 absolute bottom-[4%] -right-[8%] h-[42vw] w-[42vw] min-h-[280px] min-w-[280px] max-h-[540px] max-w-[540px] rounded-full blur-[95px] md:blur-[125px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.3), rgba(147, 51, 234, 0.16) 54%, transparent 74%)',
          }}
        />
      </div>

      {/* Soft mouse-following neon cyan-to-purple ambient glow (desktop fine pointer only) */}
      <div
        ref={glowRef}
        className="hidden md:block fixed top-0 left-0 h-[480px] w-[480px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background: isVibrant
            ? 'radial-gradient(circle, rgba(0, 245, 255, 0.17) 0%, rgba(168, 85, 247, 0.12) 44%, transparent 72%)'
            : 'radial-gradient(circle, rgba(34, 211, 238, 0.09) 0%, rgba(147, 51, 234, 0.06) 46%, transparent 72%)',
          filter: 'blur(38px)',
        }}
      />

      {/* Subtle architectural grid lines masked to center-top */}
      <div
        className="absolute inset-0 opacity-[0.032]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 75% 55% at 50% 15%, black 15%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 55% at 50% 15%, black 15%, transparent 80%)',
        }}
      />

      {/* Fine-grain noise overlay */}
      <div className="flux-noise absolute inset-0 opacity-[0.03] mix-blend-overlay" />
    </div>
  );
};
