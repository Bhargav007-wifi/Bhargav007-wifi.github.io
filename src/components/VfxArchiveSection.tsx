import React from 'react';
import { PROFILE, PROJECTS, TECH_ARSENAL, type ProjectItem } from '../data/profile';
import { TornEdgeDivider } from './ZineArtwork';

interface VfxArchiveSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const VfxArchiveSection: React.FC<VfxArchiveSectionProps> = ({ onSelectProject }) => {
  const vfx = PROJECTS.find((p) => p.id === 'vfx-edits')!;

  return (
    <section id="archive" className="relative w-full bg-[#F5F5F0] text-[#0A0A0B] overflow-x-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8 pb-4 border-b-[3px] border-[#0A0A0B]">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="bg-[#0A0A0B] text-[#FFE600] px-2.5 py-1 font-mono text-xs font-bold shadow-[3px_3px_0_#E60026]">
                [02/ ARCHIVE]
              </span>
              <span className="bg-[#E60026] text-[#F5F5F0] px-2 py-1 font-mono text-xs font-bold">
                {vfx.fileNo} // {vfx.kanji}
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide leading-none text-[#0A0A0B]">
              04 / VFX &amp; MOTION
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelectProject(vfx)}
              className="zine-snap bg-[#0A0A0B] text-[#F5F5F0] border-[2px] border-[#0A0A0B] px-4 py-2.5 font-mono text-xs font-bold shadow-[4px_4px_0_#E60026] hover:bg-[#FFE600] hover:text-[#0A0A0B] cursor-pointer"
            >
              [ FILE // 04 DOSSIER ↗ ]
            </button>
            <a
              href={PROFILE.editsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="zine-snap bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#0A0A0B] px-4 py-2.5 font-mono text-xs font-bold shadow-[4px_4px_0_#0A0A0B] hover:bg-[#FFE600] hover:text-[#0A0A0B]"
            >
              [ WATCH {PROFILE.tiktokHandle} ON TIKTOK ↗ ]
            </a>
          </div>
        </div>

        {/* Kinetic Zine Filmstrip Showcase */}
        <div className="bg-[#0A0A0B] text-[#F5F5F0] border-[3px] border-[#0A0A0B] shadow-[8px_8px_0_#E60026] p-5 sm:p-7 mb-12 halftone-dark">
          {/* Top film sprocket strip */}
          <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b-[2px] border-[#FFE600]/40 font-mono text-[11px] font-bold">
            <span className="text-[#FFE600]">TIMELINE // 60.00 FPS MASTER</span>
            <span className="hidden sm:inline text-[#F5F5F0]/70">
              AFTER EFFECTS // PREMIERE PRO // TOPAZ VIDEO AI
            </span>
            <span className="bg-[#E60026] text-[#F5F5F0] px-2 py-0.5">REC ●</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-block -skew-x-12 bg-[#FFE600] text-[#0A0A0B] px-3 py-1 border-[2px] border-[#0A0A0B]">
                <span className="inline-block skew-x-12 font-mono text-xs font-bold tracking-wider">
                  POST-PRODUCTION // VELOCITY &amp; COLOR GRADING
                </span>
              </div>
              <h3 className="font-ui text-2xl sm:text-3xl font-bold uppercase leading-tight">
                FRAME-EXACT COMPOSITING, CUSTOM CC PRESETS &amp; 60 FPS EDIT RECONSTRUCTIONS.
              </h3>
              <p className="text-sm text-[#F5F5F0]/80 leading-relaxed max-w-2xl">
                {vfx.summary}
              </p>

              {/* Numbered technical callouts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { no: '01', label: 'COMPOSITING', detail: '3D camera track, optical glow & kinetic transitions' },
                  { no: '02', label: 'COLOR GRADE', detail: 'Bespoke high-contrast dark LUT & CC presets' },
                  { no: '03', label: '60 FPS MASTER', detail: 'Topaz Video AI temporal upscale & crisp pacing' },
                ].map((spec) => (
                  <div
                    key={spec.no}
                    className="bg-[#141418] border-[2px] border-[#F5F5F0]/70 p-3 shadow-[3px_3px_0_#FFE600]"
                  >
                    <div className="font-mono text-[11px] font-bold text-[#FFE600]">
                      {spec.no} — {spec.label}
                    </div>
                    <p className="mt-1 text-xs text-[#F5F5F0]/80 leading-snug">{spec.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Graphic Zine Frame */}
            <div className="lg:col-span-5">
              <div className="relative bg-[#E60026] border-[3px] border-[#F5F5F0] p-4 shadow-[6px_6px_0_#FFE600] halftone-ink">
                <div className="bg-[#0A0A0B] border-[2px] border-[#0A0A0B] p-4">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#FFE600] mb-3">
                    <span>COMP_01 // 1920x1080</span>
                    <span>00:00:14:58</span>
                  </div>
                  {/* Stylized kinetic keyframe graph SVG */}
                  <svg viewBox="0 0 280 96" className="w-full h-[96px]" aria-hidden="true">
                    <rect width="280" height="96" fill="#0A0A0B" />
                    <line x1="0" y1="24" x2="280" y2="24" stroke="#F5F5F0" strokeOpacity="0.12" />
                    <line x1="0" y1="48" x2="280" y2="48" stroke="#F5F5F0" strokeOpacity="0.12" />
                    <line x1="0" y1="72" x2="280" y2="72" stroke="#F5F5F0" strokeOpacity="0.12" />
                    {/* Sharp velocity curve */}
                    <polyline
                      points="8,82 52,78 78,16 112,72 152,68 186,12 222,66 272,22"
                      fill="none"
                      stroke="#FFE600"
                      strokeWidth="3.5"
                    />
                    <polyline
                      points="8,88 64,62 110,82 162,40 210,78 272,48"
                      fill="none"
                      stroke="#E60026"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                    {/* Keyframe diamonds */}
                    {[
                      [78, 16],
                      [186, 12],
                      [272, 22],
                    ].map(([cx, cy], i) => (
                      <polygon
                        key={i}
                        points={`${cx},${cy - 6} ${cx + 6},${cy} ${cx},${cy + 6} ${cx - 6},${cy}`}
                        fill="#F5F5F0"
                        stroke="#0A0A0B"
                        strokeWidth="2"
                      />
                    ))}
                  </svg>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {vfx.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#F5F5F0] text-[#0A0A0B] px-2 py-0.5 font-mono text-[10px] font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Stack Spec Matrix */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#0A0A0B] px-2.5 py-1 font-mono text-xs font-bold shadow-[3px_3px_0_#0A0A0B]">
              ARSENAL // STACK
            </span>
            <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-[#0A0A0B]">
              TOOLS &amp; RUNTIME SYSTEMS
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TECH_ARSENAL.map((cat, idx) => (
              <div
                key={cat.id}
                className={`border-[3px] border-[#0A0A0B] p-5 ${
                  idx === 1
                    ? 'bg-[#FFE600] text-[#0A0A0B] shadow-[6px_6px_0_#0A0A0B]'
                    : 'bg-[#0A0A0B] text-[#F5F5F0] shadow-[6px_6px_0_#E60026]'
                }`}
              >
                <div className="flex items-center justify-between mb-3 pb-2 border-b-[2px] border-current/25">
                  <span className="font-mono text-[11px] font-bold tracking-widest">
                    [{cat.code}]
                  </span>
                  <span
                    className={`px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      idx === 1 ? 'bg-[#0A0A0B] text-[#FFE600]' : 'bg-[#E60026] text-[#F5F5F0]'
                    }`}
                  >
                    {cat.items.length} TOOLS
                  </span>
                </div>
                <h4 className="font-display text-2xl tracking-wider mb-3">{cat.title}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className={`px-2 py-1 font-mono text-[11px] font-bold border-[1.5px] ${
                        idx === 1
                          ? 'bg-[#F5F5F0] text-[#0A0A0B] border-[#0A0A0B]'
                          : 'bg-[#17171B] text-[#FFE600] border-[#F5F5F0]/50'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <TornEdgeDivider topColor="#F5F5F0" bottomColor="#0A0A0B" accentColor="#E60026" />
    </section>
  );
};
