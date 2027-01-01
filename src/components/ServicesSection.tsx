import React from 'react';
import { PROFILE, SERVICES } from '../data/profile';
import { TornEdgeDivider } from './ZineArtwork';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-[#0A0A0B] text-[#F5F5F0] zine-grid overflow-x-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10 pb-4 border-b-[3px] border-[#FFE600]">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="bg-[#FFE600] text-[#0A0A0B] border-[2px] border-[#0A0A0B] px-2.5 py-1 font-mono text-xs font-bold shadow-[3px_3px_0_#E60026]">
                [03/ SERVICES]
              </span>
              <span className="bg-[#E60026] text-[#F5F5F0] px-2.5 py-1 font-mono text-xs font-bold">
                COMMISSIONS // OPEN
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide leading-none text-[#F5F5F0]">
              COMMISSIONS // WHAT I BUILD
            </h2>
          </div>

          <a
            href="#contact"
            className="zine-snap -skew-x-12 bg-[#E60026] text-[#F5F5F0] border-[2px] border-[#F5F5F0] px-6 py-3 shadow-[6px_6px_0_#FFE600] hover:bg-[#FFE600] hover:text-[#0A0A0B] hover:border-[#0A0A0B]"
          >
            <span className="inline-block skew-x-12 font-mono text-xs sm:text-sm font-bold tracking-wider">
              [ START A PROJECT ↗ ]
            </span>
          </a>
        </div>

        {/* Slanted Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const cardTheme =
              service.accent === 'crimson'
                ? 'bg-[#E60026] text-[#F5F5F0] border-[#F5F5F0] shadow-[7px_7px_0_#FFE600]'
                : service.accent === 'yellow'
                ? 'bg-[#FFE600] text-[#0A0A0B] border-[#0A0A0B] shadow-[7px_7px_0_#E60026]'
                : 'bg-[#F5F5F0] text-[#0A0A0B] border-[#0A0A0B] shadow-[7px_7px_0_#E60026]';

            return (
              <div
                key={service.id}
                className={`relative border-[3px] p-6 flex flex-col justify-between halftone-ink ${cardTheme}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="bg-[#0A0A0B] text-[#FFE600] px-2.5 py-1 font-mono text-xs font-bold border-[2px] border-[#0A0A0B]">
                      {service.code}
                    </span>
                    <span className="bg-[#0A0A0B] text-[#F5F5F0] px-2.5 py-1 font-mono text-[11px] font-bold">
                      ETA // {service.turnaround}
                    </span>
                  </div>

                  <div className="inline-block -skew-x-6 bg-[#0A0A0B] text-[#F5F5F0] px-3 py-1.5 mb-4 border-[2px] border-[#0A0A0B]">
                    <h3 className="skew-x-6 font-display text-2xl sm:text-3xl tracking-wide leading-none">
                      {service.title}
                    </h3>
                  </div>

                  <p
                    className={`text-sm leading-relaxed font-semibold mb-5 p-3 border-[2px] border-[#0A0A0B] ${
                      service.accent === 'crimson'
                        ? 'bg-[#0A0A0B]/90 text-[#F5F5F0]'
                        : 'bg-[#F5F5F0] text-[#0A0A0B]'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Numbered deliverables (NO checkmarks) */}
                  <div className="space-y-1.5 border-t-[2px] border-[#0A0A0B]/30 pt-3">
                    {service.deliverables.map((item, idx) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 font-mono text-xs font-bold"
                      >
                        <span className="bg-[#0A0A0B] text-[#FFE600] px-1.5 py-0.5 text-[10px]">
                          0{idx + 1}
                        </span>
                        <span>— {item}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Project Inquiry: ${service.title}`)}`}
                    className="zine-snap block w-full text-center bg-[#0A0A0B] text-[#F5F5F0] border-[2px] border-[#0A0A0B] py-2.5 font-mono text-xs font-bold tracking-wider shadow-[4px_4px_0_#000000] hover:bg-[#FFE600] hover:text-[#0A0A0B]"
                  >
                    [ START A PROJECT ↗ ]
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TornEdgeDivider topColor="#0A0A0B" bottomColor="#FFE600" accentColor="#E60026" />
    </section>
  );
};
