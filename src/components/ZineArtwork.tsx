import React from 'react';

/** Crisp yellow cassette tape + lightweight 60 FPS CSS animated equalizer bars for Sonix */
export const SonixCassetteArt: React.FC = () => {
  const barHeights = [36, 74, 52, 92, 64, 100, 44, 84, 58, 96, 48, 76, 38, 86, 62, 42];
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
      {/* Yellow Edgerunners Cassette SVG */}
      <svg
        viewBox="0 0 220 138"
        className="w-full max-w-[200px] h-auto shrink-0 drop-shadow-[4px_4px_0_#000000]"
        aria-hidden="true"
      >
        {/* Outer cassette body */}
        <polygon
          points="0,8 8,0 212,0 220,8 220,130 212,138 8,138 0,130"
          fill="#FFE600"
          stroke="#0A0A0B"
          strokeWidth="4"
        />
        {/* Corner screws */}
        <rect x="10" y="10" width="6" height="6" fill="#0A0A0B" />
        <rect x="204" y="10" width="6" height="6" fill="#0A0A0B" />
        <rect x="10" y="122" width="6" height="6" fill="#0A0A0B" />
        <rect x="204" y="122" width="6" height="6" fill="#0A0A0B" />

        {/* Top paper label block */}
        <rect x="18" y="16" width="184" height="32" fill="#0A0A0B" />
        <rect x="18" y="16" width="54" height="32" fill="#E60026" />
        <text
          x="45"
          y="37"
          textAnchor="middle"
          fill="#F5F5F0"
          fontSize="14"
          fontWeight="900"
          fontFamily="Anton, Impact, sans-serif"
          letterSpacing="1"
        >
          A-SIDE
        </text>
        <text
          x="82"
          y="31"
          fill="#FFE600"
          fontSize="10"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          SONIX // 320KBPS
        </text>
        <text
          x="82"
          y="43"
          fill="#F5F5F0"
          fontSize="8"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          HTTP-206 HI-FI TAPE
        </text>

        {/* Tape window */}
        <rect x="36" y="58" width="148" height="44" fill="#0A0A0B" stroke="#0A0A0B" strokeWidth="3" />
        {/* Left reel */}
        <circle cx="72" cy="80" r="15" fill="#F5F5F0" stroke="#E60026" strokeWidth="3" />
        <circle cx="72" cy="80" r="5" fill="#0A0A0B" />
        <line x1="72" y1="67" x2="72" y2="93" stroke="#0A0A0B" strokeWidth="2.5" />
        <line x1="59" y1="80" x2="85" y2="80" stroke="#0A0A0B" strokeWidth="2.5" />

        {/* Right reel */}
        <circle cx="148" cy="80" r="15" fill="#F5F5F0" stroke="#E60026" strokeWidth="3" />
        <circle cx="148" cy="80" r="5" fill="#0A0A0B" />
        <line x1="148" y1="67" x2="148" y2="93" stroke="#0A0A0B" strokeWidth="2.5" />
        <line x1="135" y1="80" x2="161" y2="80" stroke="#0A0A0B" strokeWidth="2.5" />

        {/* Tape bridge strip */}
        <rect x="92" y="70" width="36" height="20" fill="#1C1C20" stroke="#FFE600" strokeWidth="1.5" />
        <line x1="97" y1="80" x2="123" y2="80" stroke="#E60026" strokeWidth="3" />

        {/* Bottom trapezoid tape head */}
        <polygon points="44,136 56,110 164,110 176,136" fill="#0A0A0B" />
        <rect x="74" y="118" width="12" height="10" fill="#FFE600" />
        <rect x="134" y="118" width="12" height="10" fill="#FFE600" />
        <rect x="102" y="121" width="16" height="6" fill="#E60026" />
      </svg>

      {/* Lightweight GPU-Composited Equalizer Waveform */}
      <div className="flex-1 w-full bg-[#0A0A0B] border-[2px] border-[#FFE600] p-3 shadow-[4px_4px_0_#E60026]">
        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#FFE600] mb-2">
          <span>STREAM // LIVE 206</span>
          <span className="bg-[#E60026] text-[#F5F5F0] px-1.5 py-0.5">60 FPS</span>
        </div>
        <div className="h-[58px] flex items-end justify-between gap-[3px] px-1 border-b-[2px] border-[#FFE600]/40 pb-1">
          {barHeights.map((h, i) => (
            <span
              key={i}
              className="eq-bar flex-1 bg-[#FFE600]"
              style={{
                height: `${h}%`,
                animationDelay: `${(i * 0.085).toFixed(3)}s`,
                animationDuration: `${0.65 + (i % 4) * 0.16}s`,
                backgroundColor: i % 5 === 0 ? '#E60026' : '#FFE600',
              }}
            />
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[9px] font-mono text-[#F5F5F0]/75">
          <span>DENO + JIOSAAVN + SC</span>
          <span>WINDOWS / iOS / APK</span>
        </div>
      </div>
    </div>
  );
};

/** Stark manga eye / biohazard + dark facility silhouette SVG for THE ASHEN FACILITY */
export const AshenFacilityArt: React.FC = () => (
  <svg
    viewBox="0 0 320 120"
    className="w-full h-[98px] bg-[#0A0A0B] border-[2px] border-[#0A0A0B]"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    {/* Crimson slash backdrop */}
    <polygon points="0,0 205,0 165,120 0,120" fill="#E60026" />
    {/* Halftone threat lines */}
    <line x1="172" y1="0" x2="132" y2="120" stroke="#0A0A0B" strokeWidth="6" />
    <line x1="186" y1="0" x2="146" y2="120" stroke="#FFE600" strokeWidth="2.5" />

    {/* Dark facility skyline silhouette */}
    <polygon
      points="0,120 0,88 22,88 22,64 46,64 46,84 64,84 64,52 94,52 94,76 118,76 118,40 132,40 132,80 154,80 154,120"
      fill="#0A0A0B"
    />
    {/* Tiny lit containment windows */}
    <rect x="70" y="60" width="6" height="4" fill="#FFE600" />
    <rect x="80" y="60" width="6" height="4" fill="#E60026" />
    <rect x="122" y="48" width="5" height="5" fill="#FFE600" />

    {/* Stark Manga Eye / Containment Reticle on right */}
    <g transform="translate(238, 60)">
      {/* Outer angular eye contour */}
      <polygon points="-64,0 -22,-30 22,-30 64,0 22,30 -22,30" fill="#F5F5F0" stroke="#0A0A0B" strokeWidth="4" />
      {/* Crimson iris */}
      <circle cx="0" cy="0" r="22" fill="#E60026" stroke="#0A0A0B" strokeWidth="3.5" />
      {/* Biohazard / slit pupil */}
      <polygon points="0,-16 6,0 0,16 -6,0" fill="#0A0A0B" />
      <circle cx="0" cy="0" r="4" fill="#FFE600" />
      {/* Sharp comic speed lines */}
      <line x1="-70" y1="-26" x2="-48" y2="-16" stroke="#E60026" strokeWidth="2.5" />
      <line x1="48" y1="16" x2="70" y2="26" stroke="#E60026" strokeWidth="2.5" />
      <line x1="48" y1="-16" x2="70" y2="-26" stroke="#FFE600" strokeWidth="2" />
    </g>

    {/* Sector warning stamp */}
    <rect x="8" y="8" width="112" height="18" fill="#0A0A0B" />
    <text x="14" y="20" fill="#FFE600" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
      SECTOR-09 // BREACH
    </text>
  </svg>
);

/** Electric yellow & black tactical crosshair / radar SVG for VISION */
export const VisionRadarArt: React.FC = () => (
  <svg
    viewBox="0 0 320 120"
    className="w-full h-[98px] bg-[#0A0A0B] border-[2px] border-[#0A0A0B]"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    {/* Subtle grid lines */}
    <line x1="0" y1="60" x2="320" y2="60" stroke="#FFE600" strokeOpacity="0.22" strokeWidth="1" />
    <line x1="160" y1="0" x2="160" y2="120" stroke="#FFE600" strokeOpacity="0.22" strokeWidth="1" />
    <line x1="80" y1="0" x2="80" y2="120" stroke="#FFE600" strokeOpacity="0.12" strokeWidth="1" />
    <line x1="240" y1="0" x2="240" y2="120" stroke="#FFE600" strokeOpacity="0.12" strokeWidth="1" />

    {/* Center tactical radar */}
    <g transform="translate(160, 60)">
      <circle cx="0" cy="0" r="46" fill="none" stroke="#FFE600" strokeWidth="2" strokeDasharray="8 5" />
      <circle cx="0" cy="0" r="30" fill="none" stroke="#FFE600" strokeWidth="1.5" />
      <circle cx="0" cy="0" r="13" fill="none" stroke="#E60026" strokeWidth="2.5" />
      {/* Rotating sweep wedge */}
      <g className="radar-spin">
        <path d="M0,0 L46,0 A46,46 0 0,0 32,-33 Z" fill="#FFE600" fillOpacity="0.28" />
        <line x1="0" y1="0" x2="46" y2="0" stroke="#FFE600" strokeWidth="2.5" />
      </g>
      {/* Crosshair ticks */}
      <line x1="-58" y1="0" x2="-36" y2="0" stroke="#F5F5F0" strokeWidth="2.5" />
      <line x1="36" y1="0" x2="58" y2="0" stroke="#F5F5F0" strokeWidth="2.5" />
      <line x1="0" y1="-54" x2="0" y2="-36" stroke="#F5F5F0" strokeWidth="2.5" />
      <line x1="0" y1="36" x2="0" y2="54" stroke="#F5F5F0" strokeWidth="2.5" />
      {/* Target blips */}
      <rect x="18" y="-20" width="6" height="6" fill="#E60026" />
      <rect x="-28" y="14" width="5" height="5" fill="#FFE600" />
    </g>

    {/* HUD corner brackets */}
    <polyline points="10,24 10,10 24,10" fill="none" stroke="#FFE600" strokeWidth="2.5" />
    <polyline points="310,24 310,10 296,10" fill="none" stroke="#FFE600" strokeWidth="2.5" />
    <polyline points="10,96 10,110 24,110" fill="none" stroke="#FFE600" strokeWidth="2.5" />
    <polyline points="310,96 310,110 296,110" fill="none" stroke="#FFE600" strokeWidth="2.5" />

    <text x="18" y="25" fill="#FFE600" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
      GROQ-AI // ONLINE
    </text>
    <text x="234" y="104" fill="#F5F5F0" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
      VISION.HUB
    </text>
  </svg>
);

/** Crisp Barcode Stamp SVG (BHARGAV-007-WIFI) */
export const BarcodeStamp: React.FC<{ code: string }> = ({ code }) => {
  const widths = [3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 4, 2, 1, 3, 1, 2, 1, 3];
  let x = 0;
  return (
    <div className="inline-flex flex-col bg-[#F5F5F0] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-3 py-2 shadow-[4px_4px_0_#E60026]">
      <svg viewBox="0 0 118 28" className="w-[152px] h-[28px]" aria-hidden="true">
        {widths.map((w, idx) => {
          const barX = x;
          x += w + 2;
          return <rect key={idx} x={barX} y="0" width={w} height="28" fill="#0A0A0B" />;
        })}
      </svg>
      <div className="mt-1 flex items-center justify-between text-[10px] font-mono font-bold tracking-[0.16em]">
        <span>{code}</span>
        <span className="text-[#E60026]">★</span>
      </div>
    </div>
  );
};

/** Torn-paper horizontal edge divider between zine sections */
export const TornEdgeDivider: React.FC<{
  topColor?: string;
  bottomColor?: string;
  accentColor?: string;
}> = ({ topColor = '#0A0A0B', bottomColor = '#F5F5F0', accentColor = '#E60026' }) => (
  <div className="relative w-full h-8 sm:h-10 overflow-hidden select-none leading-none" aria-hidden="true">
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className="w-full h-full block"
    >
      <rect width="1440" height="48" fill={topColor} />
      <polygon
        fill={accentColor}
        points="0,20 95,8 190,26 305,10 420,28 530,9 655,24 770,7 895,25 1015,11 1140,29 1260,8 1365,22 1440,12 1440,48 0,48"
      />
      <polygon
        fill={bottomColor}
        points="0,28 95,16 190,34 305,18 420,36 530,17 655,32 770,15 895,33 1015,19 1140,37 1260,16 1365,30 1440,20 1440,48 0,48"
      />
    </svg>
  </div>
);
