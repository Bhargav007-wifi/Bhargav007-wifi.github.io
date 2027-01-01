import React from 'react';
import { PROFILE } from '../data/profile';
import { BarcodeStamp } from './ZineArtwork';

interface ContactFooterProps {
  onCopyDiscord: () => void;
  onCopyEmail: () => void;
  onOpenPalette: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  onCopyDiscord,
  onCopyEmail,
  onOpenPalette,
}) => {
  return (
    <footer
      id="contact"
      className="relative w-full bg-[#FFE600] text-[#0A0A0B] overflow-x-hidden halftone-ink"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14">
        {/* Bold Calling-Card Contact Banner */}
        <div className="bg-[#0A0A0B] text-[#F5F5F0] border-[4px] border-[#0A0A0B] shadow-[10px_10px_0_#E60026] p-6 sm:p-9 mb-10">
          <div className="flex flex-wrap items-start justify-between gap-6 pb-6 mb-7 border-b-[3px] border-[#FFE600]">
            <div>
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="bg-[#E60026] text-[#F5F5F0] px-2.5 py-1 font-mono text-xs font-bold">
                  [04/ CONTACT]
                </span>
                <span className="bg-[#FFE600] text-[#0A0A0B] px-2.5 py-1 font-mono text-xs font-bold">
                  {PROFILE.availability}
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide leading-none text-[#F5F5F0]">
                SEND A CALLING CARD // LET&apos;S BUILD.
              </h2>
              <p className="mt-3 text-sm text-[#F5F5F0]/80 max-w-2xl font-medium">
                Fastest response on Discord (<span className="text-[#FFE600] font-mono font-bold">{PROFILE.discordUsername}</span>) or direct email. Open for freelance web apps, Discord bots, creator hubs, and 60 FPS motion edits.
              </p>
            </div>

            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Freelance Project Inquiry')}`}
              className="zine-snap -skew-x-12 bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#F5F5F0] px-6 py-3.5 shadow-[5px_5px_0_#FFE600] hover:bg-[#FFE600] hover:text-[#0A0A0B] hover:border-[#0A0A0B]"
            >
              <span className="inline-block skew-x-12 font-mono text-xs sm:text-sm font-bold tracking-wider">
                [ START A PROJECT ↗ ]
              </span>
            </a>
          </div>

          {/* All Direct Contact & Social Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* 01 — Discord Handle (Copy) */}
            <div className="bg-[#141418] border-[2px] border-[#FFE600] p-4 shadow-[4px_4px_0_#E60026] flex flex-col justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#FFE600]">01 // DISCORD DM</div>
                <div className="mt-1 font-display text-2xl tracking-wider text-[#F5F5F0]">
                  {PROFILE.discordUsername}
                </div>
              </div>
              <button
                type="button"
                onClick={onCopyDiscord}
                className="zine-snap w-full bg-[#FFE600] text-[#0A0A0B] border-[2px] border-[#0A0A0B] py-2 font-mono text-xs font-bold hover:bg-[#F5F5F0] cursor-pointer"
              >
                [ COPY DISCORD HANDLE ]
              </button>
            </div>

            {/* 02 — Email (Copy + Mailto) */}
            <div className="bg-[#141418] border-[2px] border-[#F5F5F0] p-4 shadow-[4px_4px_0_#FFE600] flex flex-col justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#E60026]">02 // DIRECT EMAIL</div>
                <div className="mt-1 font-mono text-xs sm:text-sm font-bold text-[#F5F5F0] break-all">
                  {PROFILE.email}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="zine-snap bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] py-2 font-mono text-[11px] font-bold hover:bg-[#FFE600] cursor-pointer"
                >
                  [ COPY EMAIL ]
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="zine-snap inline-flex items-center justify-center bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#F5F5F0] py-2 font-mono text-[11px] font-bold hover:bg-[#FFE600] hover:text-[#0A0A0B] hover:border-[#0A0A0B]"
                >
                  [ MAILTO ↗ ]
                </a>
              </div>
            </div>

            {/* 03 — vision Discord Server */}
            <div className="bg-[#141418] border-[2px] border-[#E60026] p-4 shadow-[4px_4px_0_#F5F5F0] flex flex-col justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#E60026]">03 // COMMUNITY SERVER</div>
                <div className="mt-1 font-display text-2xl tracking-wider text-[#F5F5F0]">
                  VISION DISCORD
                </div>
              </div>
              <a
                href={PROFILE.discordInviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="zine-snap block w-full text-center bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#F5F5F0] py-2 font-mono text-xs font-bold hover:bg-[#FFE600] hover:text-[#0A0A0B] hover:border-[#0A0A0B]"
              >
                [ JOIN VISION SERVER ⚡ ]
              </a>
            </div>

            {/* 04 — Vision Hub Website */}
            <div className="bg-[#141418] border-[2px] border-[#FFE600] p-4 shadow-[4px_4px_0_#000000] flex flex-col justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#FFE600]">04 // WEB PORTAL</div>
                <div className="mt-1 font-display text-2xl tracking-wider text-[#F5F5F0]">
                  VISION HUB
                </div>
              </div>
              <a
                href={PROFILE.visionHubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="zine-snap block w-full text-center bg-[#FFE600] text-[#0A0A0B] border-[2px] border-[#0A0A0B] py-2 font-mono text-xs font-bold hover:bg-[#F5F5F0]"
              >
                [ VISIT VISONHUB.VERCEL.APP ↗ ]
              </a>
            </div>

            {/* 05 — GitHub Profile */}
            <div className="bg-[#141418] border-[2px] border-[#F5F5F0] p-4 shadow-[4px_4px_0_#E60026] flex flex-col justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#F5F5F0]/75">05 // CODE REPOSITORIES</div>
                <div className="mt-1 font-display text-2xl tracking-wider text-[#F5F5F0]">
                  GITHUB // {PROFILE.githubHandle}
                </div>
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="zine-snap block w-full text-center bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] py-2 font-mono text-xs font-bold hover:bg-[#FFE600]"
              >
                [ OPEN GITHUB PROFILE ↗ ]
              </a>
            </div>

            {/* 06 — TikTok VFX Edits */}
            <div className="bg-[#141418] border-[2px] border-[#E60026] p-4 shadow-[4px_4px_0_#FFE600] flex flex-col justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#E60026]">06 // 60 FPS VFX EDITS</div>
                <div className="mt-1 font-display text-2xl tracking-wider text-[#F5F5F0]">
                  TIKTOK // {PROFILE.tiktokHandle}
                </div>
              </div>
              <a
                href={PROFILE.editsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="zine-snap block w-full text-center bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#F5F5F0] py-2 font-mono text-xs font-bold hover:bg-[#FFE600] hover:text-[#0A0A0B] hover:border-[#0A0A0B]"
              >
                [ WATCH EDITS ↗ ]
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Zine Colophon */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t-[3px] border-[#0A0A0B] pt-6">
          <div className="flex items-center gap-4 flex-wrap">
            <BarcodeStamp code={PROFILE.barcodeId} />
            <div className="font-mono text-xs font-bold leading-snug">
              <div>© 2027 {PROFILE.displayName} ({PROFILE.monogram})</div>
              <div className="text-[#E60026]">KINETIC ZINE SYSTEM // ZERO BLUR // 60 FPS</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenPalette}
              className="zine-snap bg-[#0A0A0B] text-[#FFE600] border-[2px] border-[#0A0A0B] px-3.5 py-2 font-mono text-xs font-bold shadow-[4px_4px_0_#E60026] hover:bg-[#F5F5F0] hover:text-[#0A0A0B] cursor-pointer"
            >
              [ ⌘K TERMINAL ]
            </button>
            <a
              href="#top"
              className="zine-snap bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-3.5 py-2 font-mono text-xs font-bold shadow-[4px_4px_0_#0A0A0B] hover:bg-[#E60026] hover:text-[#F5F5F0]"
            >
              [ TOP ↑ ]
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
