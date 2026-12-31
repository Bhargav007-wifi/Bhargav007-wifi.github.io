import { useCallback, useEffect, useRef, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { FluidBackground, type FluxIntensity } from './components/FluidBackground';
import { GlassToast } from './components/GlassToast';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsBento } from './components/ProjectsBento';
import { ServicesSection } from './components/ServicesSection';
import { TechArsenal } from './components/TechArsenal';
import { PROFILE, type ProjectItem } from './data/profile';

const FLUX_STORAGE_KEY = 'jb_portfolio_flux_v1';

function loadIntensity(): FluxIntensity {
  if (typeof window === 'undefined') return 'vibrant';
  try {
    const saved = window.localStorage.getItem(FLUX_STORAGE_KEY);
    return saved === 'calm' || saved === 'vibrant' ? saved : 'vibrant';
  } catch {
    return 'vibrant';
  }
}

export default function App() {
  const [intensity, setIntensity] = useState<FluxIntensity>(loadIntensity);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const copyText = useCallback(
    async (value: string, successLabel: string) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const ta = document.createElement('textarea');
          ta.value = value;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        showToast(successLabel);
      } catch {
        showToast(value);
      }
    },
    [showToast]
  );

  const toggleIntensity = useCallback(() => {
    setIntensity((prev) => {
      const next: FluxIntensity = prev === 'vibrant' ? 'calm' : 'vibrant';
      try {
        window.localStorage.setItem(FLUX_STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
      showToast(`Fluid Flux set to ${next === 'vibrant' ? 'Vibrant' : 'Calm'}`);
      return next;
    });
  }, [showToast]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSelectedProject(null);
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyDiscord = useCallback(
    () => copyText(PROFILE.discordUsername, `Copied Discord: ${PROFILE.discordUsername}`),
    [copyText]
  );

  const handleCopyEmail = useCallback(
    () => copyText(PROFILE.email, `Copied Email: ${PROFILE.email}`),
    [copyText]
  );

  return (
    <div className="relative min-h-[100dvh] text-slate-100">
      <FluidBackground intensity={intensity} />

      <Navbar
        intensity={intensity}
        onToggleIntensity={toggleIntensity}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10">
        <Hero onCopyDiscord={handleCopyDiscord} />
        <ProjectsBento onSelectProject={setSelectedProject} />
        <TechArsenal />
        <ServicesSection />
        <ContactFooter
          intensity={intensity}
          onCopyDiscord={handleCopyDiscord}
          onCopyEmail={handleCopyEmail}
          onOpenPalette={() => setPaletteOpen(true)}
        />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        intensity={intensity}
        onToggleIntensity={toggleIntensity}
        onSelectProject={setSelectedProject}
        onCopy={copyText}
      />

      <GlassToast message={toastMessage} />
    </div>
  );
}
