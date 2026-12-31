import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, Sparkles, Waves, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { FluxIntensity } from './FluidBackground';

interface NavbarProps {
  intensity: FluxIntensity;
  onToggleIntensity: () => void;
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Community', href: '#community' },
  { label: 'Games & VFX', href: '#games-vfx' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  intensity,
  onToggleIntensity,
  onOpenPalette,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-3.5 sm:top-5 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-4xl pointer-events-auto">
        <nav
          aria-label="Primary navigation"
          className="liquid-glass liquid-glass-nav rounded-full px-2.5 sm:px-3.5 py-2 flex items-center justify-between gap-2"
        >
          {/* Frosted-Glass JB Monogram Badge */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 pl-0.5 pr-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            aria-label={`${PROFILE.monogram} — Back to top`}
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#00F5FF]/30 via-cyan-400/20 to-purple-500/35 border border-cyan-300/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_22px_-4px_rgba(0,245,255,0.65),0_0_20px_-6px_rgba(168,85,247,0.55)] transition-transform duration-200 group-hover:scale-105">
              <span className="text-xs font-extrabold tracking-tight text-white">
                {PROFILE.monogram}
              </span>
            </span>
            <span className="hidden sm:inline text-xs font-semibold tracking-wide text-slate-200 group-hover:text-white transition-colors">
              {PROFILE.displayName}
            </span>
          </a>

          {/* Center Desktop Smooth-Scroll Links */}
          <div className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.07] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Controls: Flux Toggle + Command Palette + Mobile Menu */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleIntensity}
              title={`Flux intensity: ${intensity === 'vibrant' ? 'Vibrant' : 'Calm'}`}
              className={`h-8 px-2.5 sm:px-3 rounded-full text-[11px] font-mono font-medium inline-flex items-center gap-1.5 border transition-all cursor-pointer active:scale-95 ${
                intensity === 'vibrant'
                  ? 'bg-gradient-to-r from-cyan-400/20 to-purple-500/25 border-cyan-300/45 text-cyan-100 shadow-[0_0_20px_-4px_rgba(0,245,255,0.55),0_0_18px_-6px_rgba(168,85,247,0.5)]'
                  : 'bg-white/[0.05] border-white/[0.12] text-slate-300 hover:text-white hover:bg-white/[0.09]'
              }`}
              aria-label={`Switch flux intensity (currently ${intensity})`}
            >
              {intensity === 'vibrant' ? (
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              ) : (
                <Waves className="h-3.5 w-3.5 text-slate-400" />
              )}
              <span className="hidden xs:inline sm:inline capitalize">{intensity}</span>
            </button>

            <button
              type="button"
              onClick={onOpenPalette}
              className="h-8 px-2.5 sm:px-3 rounded-full bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.14] text-slate-200 hover:text-white inline-flex items-center gap-1.5 text-[11px] font-mono transition-colors cursor-pointer active:scale-95"
              aria-label="Open command palette"
            >
              <Command className="h-3.5 w-3.5 text-cyan-300" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden h-8 w-8 rounded-full bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.12] text-slate-200 inline-flex items-center justify-center cursor-pointer active:scale-95"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Floating Glass Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mt-2 liquid-glass rounded-2xl p-2 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:text-white hover:bg-white/[0.08] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
