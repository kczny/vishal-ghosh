import { useEffect, useState } from 'react';
import { Briefcase, FolderOpen, Mail, Menu, User } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import ScrollProgress from '../components/ScrollProgress';
import { NAV_LINKS, PROFILE } from '../data/content';
import { publicUrl } from '../lib/publicUrl';
import { scrollToId, scrollToTop } from '../lib/scroll';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const NAV_ICONS = {
  about: User,
  experience: Briefcase,
  work: FolderOpen,
  contact: Mail,
} as const;

export default function Navigation() {
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const sync = () => {
      const marker = window.scrollY + 120;
      let current = 'about';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= marker) current = link.id;
      }
      setActiveSection(current);
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id, reduced);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-ink/10 bg-paper">
      <ScrollProgress />
      <div className="wide-container flex h-[72px] items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => scrollToTop(reduced)}
          className="font-display text-[1.15rem] leading-none text-ink"
        >
          {PROFILE.name}
        </button>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const Icon = NAV_ICONS[link.id];
            const active = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                aria-current={active ? 'true' : undefined}
                onClick={() => go(link.id)}
                className={`nav-underline inline-flex items-center gap-1.5 text-[13px] tracking-[0.04em] transition-colors ${
                  active ? 'is-active text-ink' : 'text-ink-soft hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {link.label}
              </button>
            );
          })}
          <a
            href={publicUrl(PROFILE.resumeFile)}
            download={PROFILE.resumeFile}
            className="rounded-full border border-ink/20 px-4 py-2 text-[12px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-clay hover:bg-clay hover:text-paper"
          >
            CV
          </a>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              className="md:hidden flex h-10 w-10 items-center justify-center text-ink"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] border-ink/10 bg-paper">
            <SheetHeader>
              <SheetTitle className="text-left font-display text-xl text-ink">{PROFILE.name}</SheetTitle>
              <SheetDescription className="sr-only">
                Portfolio sections: About, Experience, Work, and Contact.
              </SheetDescription>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-2 px-4">
              {NAV_LINKS.map((link) => {
                const Icon = NAV_ICONS[link.id];
                return (
                  <SheetClose asChild key={link.id}>
                    <button
                      onClick={() => go(link.id)}
                      className="flex items-center gap-3 rounded-lg px-4 py-3 text-left text-ink hover:bg-ink/5"
                    >
                      <Icon className="h-4 w-4 text-clay" aria-hidden="true" />
                      {link.label}
                    </button>
                  </SheetClose>
                );
              })}
              <SheetClose asChild>
                <a
                  href={publicUrl(PROFILE.resumeFile)}
                  download={PROFILE.resumeFile}
                  className="mt-3 rounded-full border border-ink/20 px-6 py-3 text-center text-[12px] uppercase tracking-[0.12em] text-ink"
                >
                  Download CV
                </a>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
