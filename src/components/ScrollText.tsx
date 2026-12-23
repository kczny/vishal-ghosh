import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/** Paragraph whose words darken one after another as it scrolls into view. */
export default function ScrollText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.children) as HTMLElement[];
    if (reduced) {
      words.forEach((word) => (word.style.opacity = '1'));
      return;
    }
    const sync = () => {
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * 0.92;
      const travel = window.innerHeight * 0.3 + rect.height * 0.5;
      const lit = ((start - rect.top) / travel) * words.length;
      words.forEach((word, index) => {
        word.style.opacity = String(Math.min(1, Math.max(0.25, lit - index)));
      });
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [reduced, text]);

  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((word, index) => (
        <span key={index}>{word} </span>
      ))}
    </p>
  );
}
