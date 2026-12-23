import { useEffect } from 'react';
import Navigation from './sections/Navigation';
import About from './sections/About';
import Experience from './sections/Experience';
import Work from './sections/Work';
import Contact from './sections/Contact';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { startSmoothScroll } from './lib/scroll';

export default function App() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => (reduced ? undefined : startSmoothScroll()), [reduced]);

  return (
    <div className="relative min-h-screen bg-paper text-ink">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Navigation />
      <main className="relative z-10">
        <About />
        <Experience />
        <Work />
        <Contact />
      </main>
    </div>
  );
}
