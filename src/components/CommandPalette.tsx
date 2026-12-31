import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  Film,
  Gamepad2,
  Github,
  Globe,
  Layers,
  Mail,
  MessageSquare,
  Music2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/profile';
import type { FluxIntensity } from './FluidBackground';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  intensity: FluxIntensity;
  onToggleIntensity: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopy: (value: string, label: string) => void;
}

interface PaletteAction {
  id: string;
  group: 'Quick Actions' | 'Navigate' | 'Projects';
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  intensity,
  onToggleIntensity,
  onSelectProject,
  onCopy,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const scrollTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openExternal = (url: string) => {
    onClose();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const actions = useMemo<PaletteAction[]>(
    () => [
      {
        id: 'open-sonix-pwa',
        group: 'Quick Actions',
        label: 'Launch Sonix iOS / Web PWA',
        hint: 'Live App',
        keywords: 'sonix music player pwa ios web stream',
        icon: <Music2 className="h-4 w-4 text-cyan-300" />,
        run: () => openExternal('https://bhargav007-wifi.github.io/Sonix/'),
      },
      {
        id: 'download-sonix-apk',
        group: 'Quick Actions',
        label: 'Download Sonix Android APK',
        hint: 'Latest Release',
        keywords: 'sonix android apk download release',
        icon: <Download className="h-4 w-4 text-cyan-300" />,
        run: () =>
          openExternal(
            'https://github.com/Bhargav007-wifi/Sonix/releases/download/latest/Sonix-Android.apk'
          ),
      },
      {
        id: 'open-vision-hub',
        group: 'Quick Actions',
        label: 'Visit Vision Hub Website (visonhub.vercel.app)',
        hint: 'Live Site',
        keywords: 'vision visonhub vercel website portal hub directory',
        icon: <Globe className="h-4 w-4 text-cyan-300" />,
        run: () => openExternal(PROFILE.visionHubUrl),
      },
      {
        id: 'join-vision',
        group: 'Quick Actions',
        label: `Join "${PROFILE.discordServerName}" Discord Server`,
        hint: 'Community',
        keywords: 'discord server vision community invite join',
        icon: <MessageSquare className="h-4 w-4 text-purple-300" />,
        run: () => openExternal(PROFILE.discordInviteUrl),
      },
      {
        id: 'copy-discord',
        group: 'Quick Actions',
        label: `Copy Discord Username (${PROFILE.discordUsername})`,
        hint: 'Clipboard',
        keywords: 'copy discord handle username contact',
        icon: <Copy className="h-4 w-4 text-emerald-300" />,
        run: () => {
          onCopy(PROFILE.discordUsername, `Copied Discord: ${PROFILE.discordUsername}`);
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        keywords: 'copy email mail contact freelance hire',
        icon: <Mail className="h-4 w-4 text-emerald-300" />,
        run: () => {
          onCopy(PROFILE.email, `Copied Email: ${PROFILE.email}`);
          onClose();
        },
      },
      {
        id: 'open-github',
        group: 'Quick Actions',
        label: `Open GitHub (@${PROFILE.githubHandle})`,
        hint: 'External',
        keywords: 'github profile repos code',
        icon: <Github className="h-4 w-4 text-slate-200" />,
        run: () => openExternal(PROFILE.githubUrl),
      },
      ...(PROFILE.editsUrl
        ? [
            {
              id: 'open-edits',
              group: 'Quick Actions' as const,
              label: 'Watch VFX Edits on TikTok (@perd1ta_)',
              hint: 'TikTok',
              keywords: 'tiktok edits vfx motion perd1ta after effects',
              icon: <Film className="h-4 w-4 text-fuchsia-300" />,
              run: () => openExternal(PROFILE.editsUrl),
            },
          ]
        : []),
      {
        id: 'toggle-flux',
        group: 'Quick Actions',
        label: `Switch Flux Intensity to ${intensity === 'vibrant' ? 'Calm' : 'Vibrant'}`,
        hint: 'Theme',
        keywords: 'flux background calm vibrant glow theme',
        icon: <Sparkles className="h-4 w-4 text-cyan-300" />,
        run: () => {
          onToggleIntensity();
          onClose();
        },
      },
      ...PROJECTS.map((project) => ({
        id: `project-${project.id}`,
        group: 'Projects' as const,
        label: project.title,
        hint: project.status ?? 'Inspect',
        keywords: `${project.title} ${project.category} ${project.tags.join(' ')}`,
        icon:
          project.id === 'ashen-facility' ? (
            <Gamepad2 className="h-4 w-4 text-rose-300" />
          ) : (
            <Layers className="h-4 w-4 text-blue-300" />
          ),
        run: () => {
          onClose();
          onSelectProject(project);
        },
      })),
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Jump to Featured Projects',
        hint: '#projects',
        keywords: 'section projects bento work',
        icon: <ArrowRight className="h-4 w-4 text-slate-400" />,
        run: () => scrollTo('projects'),
      },
      {
        id: 'nav-community',
        group: 'Navigate',
        label: 'Jump to vision Community',
        hint: '#community',
        keywords: 'section community vision discord',
        icon: <ArrowRight className="h-4 w-4 text-slate-400" />,
        run: () => scrollTo('community'),
      },
      {
        id: 'nav-games-vfx',
        group: 'Navigate',
        label: 'Jump to Games & VFX',
        hint: '#games-vfx',
        keywords: 'section games horror roblox vfx edits',
        icon: <ArrowRight className="h-4 w-4 text-slate-400" />,
        run: () => scrollTo('games-vfx'),
      },
      {
        id: 'nav-arsenal',
        group: 'Navigate',
        label: 'Jump to Tech Stack & Arsenal',
        hint: '#arsenal',
        keywords: 'section stack skills tech arsenal',
        icon: <ArrowRight className="h-4 w-4 text-slate-400" />,
        run: () => scrollTo('arsenal'),
      },
      {
        id: 'nav-services',
        group: 'Navigate',
        label: 'Jump to Freelance Services',
        hint: '#services',
        keywords: 'section services hire freelance build',
        icon: <ArrowRight className="h-4 w-4 text-slate-400" />,
        run: () => scrollTo('services'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Jump to Contact',
        hint: '#contact',
        keywords: 'section contact reach out footer',
        icon: <ArrowRight className="h-4 w-4 text-slate-400" />,
        run: () => scrollTo('contact'),
      },
    ],
    [intensity, onClose, onCopy, onSelectProject, onToggleIntensity]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  const groups = ['Quick Actions', 'Projects', 'Navigate'] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass w-full max-w-xl rounded-2xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.09]">
              <Search className="h-4 w-4 text-cyan-300 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, Sonix, vision Discord, or copy contact..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="h-7 w-7 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white inline-flex items-center justify-center cursor-pointer"
                aria-label="Close command palette"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[56vh] overflow-y-auto p-2 space-y-3">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-slate-400">
                  No commands match &ldquo;{query}&rdquo;
                </div>
              ) : (
                groups.map((group) => {
                  const items = filtered.filter((a) => a.group === group);
                  if (items.length === 0) return null;
                  return (
                    <div key={group}>
                      <div className="px-3 pb-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500">
                        {group}
                      </div>
                      <div className="space-y-0.5">
                        {items.map((item) => {
                          const flatIdx = filtered.findIndex((x) => x.id === item.id);
                          const active = flatIdx === activeIndex;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIdx)}
                              onClick={item.run}
                              className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                                active
                                  ? 'bg-white/[0.1] text-white'
                                  : 'text-slate-300 hover:bg-white/[0.06]'
                              }`}
                            >
                              <span className="flex items-center gap-3 min-w-0">
                                <span className="shrink-0">{item.icon}</span>
                                <span className="text-sm font-medium truncate">{item.label}</span>
                              </span>
                              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 shrink-0">
                                {item.hint}
                                {item.group === 'Quick Actions' &&
                                  (item.id.startsWith('open') || item.id.startsWith('join')) && (
                                    <ExternalLink className="h-3 w-3" />
                                  )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Key Hints */}
            <div className="px-4 py-2.5 border-t border-white/[0.08] bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-slate-500">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
              <span className="text-cyan-300/80">{PROFILE.monogram} · Hub</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
