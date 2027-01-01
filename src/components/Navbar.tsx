import React, { useState } from 'react';
import { Menu, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { code: '01/', label: 'PROJECTS', href: '#projects' },
  { code: '02/', label: 'ARCHIVE', href: '#archive' },
  { code: '03/', label: 'SERVICES', href: '#services' },
  { code: '04/', label: 'CONTACT', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenPalette }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0A0A0B] border-b-[3px] border-[#F5F5F0]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Slanted JB Zine Stamp Logo */}
        <a
          href="#top"
          className="group inline-flex items-center gap-3 shrink-0 focus:outline-none"
          aria-label={`${PROFILE.displayName} Home`}
        >
          <span className="inline-flex items-center justify-center w-11 h-10 bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#F5F5F0] -skew-x-12 shadow-[4px_4px_0_#FFE600] group-hover:bg-[#FFE600] group-hover:text-[#0A0A0B] group-hover:shadow-[4px_4px_0_#E60026] transition-colors">
            <span className="skew-x-12 font-display text-2xl tracking-wider leading-none">
              {PROFILE.monogram}
            </span>
          </span>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-xl tracking-[0.12em] text-[#F5F5F0]">
              {PROFILE.displayName}
            </span>
            <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#FFE600]">
              REBEL // SYS-2027
            </span>
          </div>
        </a>

        {/* Desktop Slanted Bracketed Nav Links */}
        <nav className="hidden lg:flex items-center gap-2" aria-label="Primary Navigation">
          {NAV_LINKS.map((item, idx) => {
            const isPaper = idx % 2 === 0;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`zine-snap inline-block -skew-x-12 border-[2px] px-3.5 py-1.5 font-mono text-xs font-bold tracking-wider ${
                  isPaper
                    ? 'bg-[#F5F5F0] text-[#0A0A0B] border-[#0A0A0B] shadow-[3px_3px_0_#E60026] hover:bg-[#FFE600] hover:text-[#0A0A0B]'
                    : 'bg-[#0A0A0B] text-[#F5F5F0] border-[#F5F5F0] shadow-[3px_3px_0_#FFE600] hover:bg-[#E60026] hover:border-[#0A0A0B]'
                }`}
              >
                <span className="inline-block skew-x-12">
                  [{item.code} {item.label}]
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Status Badge + Command Terminal Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 -skew-x-12 bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#F5F5F0] px-3 py-1.5 shadow-[4px_4px_0_#000000] hover:bg-[#FFE600] hover:text-[#0A0A0B] hover:border-[#0A0A0B] transition-colors"
          >
            <span className="skew-x-12 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider">
              <span className="w-2 h-2 bg-[#FFE600] inline-block animate-pulse" />
              [{PROFILE.availability}]
            </span>
          </a>

          <button
            type="button"
            onClick={onOpenPalette}
            className="zine-snap inline-flex items-center gap-1.5 bg-[#FFE600] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-2.5 py-1.5 font-mono text-xs font-bold shadow-[3px_3px_0_#E60026] hover:bg-[#F5F5F0] cursor-pointer"
            aria-label="Open Command Terminal"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">[⌘K]</span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] shadow-[3px_3px_0_#E60026] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Sharp Zine Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0A0A0B] border-t-[3px] border-[#FFE600] px-4 py-4 space-y-2.5 halftone-dark">
          <div className="bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#F5F5F0] px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider">
            [{PROFILE.availability}]
          </div>
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-3 py-2.5 font-mono text-xs font-bold shadow-[4px_4px_0_#E60026] active:translate-x-0.5 active:translate-y-0.5"
              >
                [{item.code} {item.label}]
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
