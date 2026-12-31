import React, { useCallback, useRef } from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  spotlight?: boolean;
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  interactive = true,
  spotlight = true,
  className = '',
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const innerGlowRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (spotlight && e.pointerType === 'mouse' && cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        cardRef.current.style.setProperty('--mx', `${x}px`);
        cardRef.current.style.setProperty('--my', `${y}px`);
        if (innerGlowRef.current) {
          innerGlowRef.current.style.opacity = '1';
          innerGlowRef.current.style.background = `radial-gradient(320px circle at ${x}px ${y}px, rgba(0, 245, 255, 0.13), rgba(168, 85, 247, 0.075) 45%, transparent 72%)`;
        }
      }
      onPointerMove?.(e);
    },
    [spotlight, onPointerMove]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (innerGlowRef.current) {
        innerGlowRef.current.style.opacity = '0';
      }
      onPointerLeave?.(e);
    },
    [onPointerLeave]
  );

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`liquid-glass ${interactive ? 'liquid-glass-interactive' : ''} ${className}`}
      {...rest}
    >
      {spotlight && (
        <div
          ref={innerGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
