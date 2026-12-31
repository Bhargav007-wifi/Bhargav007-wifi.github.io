import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bot, Film, Globe, LayoutGrid } from 'lucide-react';
import { SERVICES } from '../data/profile';
import { GlassCard } from './GlassCard';

const serviceIcon = (id: string) => {
  switch (id) {
    case 'portfolio-bio':
      return <LayoutGrid className="h-5 w-5 text-cyan-300" />;
    case 'web-apps':
      return <Globe className="h-5 w-5 text-blue-300" />;
    case 'discord-systems':
      return <Bot className="h-5 w-5 text-violet-300" />;
    default:
      return <Film className="h-5 w-5 text-fuchsia-300" />;
  }
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative py-16 sm:py-24 px-4 sm:px-6 scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.16em] text-cyan-300/90">
              Freelance Services
            </div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              What I Build
            </h2>
          </div>
          <a
            href="#contact"
            className="text-xs font-mono text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1 transition-colors"
          >
            <span>Book a project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <GlassCard className="rounded-3xl p-6 h-full">
                <div className="flex flex-col h-full justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="h-10 w-10 rounded-2xl bg-white/[0.06] border border-white/[0.12] flex items-center justify-center">
                        {serviceIcon(service.id)}
                      </span>
                      <span className="rounded-full bg-white/[0.05] border border-white/[0.1] px-2.5 py-1 text-[11px] font-mono text-slate-300">
                        Est. {service.turnaround}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white tracking-tight">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-white/[0.045] border border-white/[0.08] px-2.5 py-1 text-[11px] font-mono text-cyan-100/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
