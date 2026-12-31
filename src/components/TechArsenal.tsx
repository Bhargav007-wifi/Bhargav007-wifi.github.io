import React from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, Cloud, Cpu } from 'lucide-react';
import { TECH_ARSENAL, type TechCategory } from '../data/profile';
import { GlassCard } from './GlassCard';

const categoryIcon = (id: string) => {
  switch (id) {
    case 'web-cloud':
      return <Cloud className="h-5 w-5 text-cyan-300" />;
    case 'games-bots':
      return <Cpu className="h-5 w-5 text-violet-300" />;
    default:
      return <Clapperboard className="h-5 w-5 text-fuchsia-300" />;
  }
};

const pillHoverAccent = (accent: TechCategory['accent']) => {
  switch (accent) {
    case 'cyan':
      return 'hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-cyan-100';
    case 'violet':
      return 'hover:border-violet-300/45 hover:bg-violet-400/10 hover:text-violet-100';
    default:
      return 'hover:border-fuchsia-300/45 hover:bg-fuchsia-400/10 hover:text-fuchsia-100';
  }
};

export const TechArsenal: React.FC = () => {
  return (
    <section id="arsenal" className="relative py-16 sm:py-24 px-4 sm:px-6 scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <div className="text-xs font-mono uppercase tracking-[0.16em] text-cyan-300/90">
            Tools &amp; Technologies
          </div>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Tech Stack &amp; Creative Arsenal
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {TECH_ARSENAL.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <GlassCard className="rounded-3xl p-6 h-full">
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-2xl bg-white/[0.06] border border-white/[0.12] flex items-center justify-center">
                    {categoryIcon(cat.id)}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">{cat.title}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{cat.subtitle}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full bg-white/[0.05] border border-white/[0.11] px-3 py-1.5 text-xs font-mono text-slate-200 transition-colors ${pillHoverAccent(
                        cat.accent
                      )}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
