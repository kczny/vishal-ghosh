import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface FlowStage {
  title: string;
  note: string;
  tools: string[];
}

const STEP_MS = 1900;
const SAMPLES = 90;

/**
 * Pipeline drawn as one thread. A dot travels along it and lifts the line as
 * it passes. It plays once when opened, then follows the visitor's pointer.
 * The thread runs across on wide screens and down on narrow ones.
 */
export default function SystemFlow({ stages, label, open }: { stages: FlowStage[]; label: string; open: boolean }) {
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const nodes = useRef<(SVGCircleElement | null)[]>([]);
  const base = useRef<SVGPathElement>(null);
  const fill = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);
  const layout = useRef({ vertical: false, length: 0, stops: [] as number[] });
  const motion = useRef({ at: 0, speed: 0, frame: 0, last: 0 });
  const target = useRef(0);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(true);
  const last = stages.length - 1;

  const draw = useCallback(() => {
    const { vertical, length, stops } = layout.current;
    const { at, speed } = motion.current;
    if (!stops.length || !length) return;
    const gap = stops.length > 1 ? stops[1] - stops[0] : length;
    const height = vertical ? 16 : 30;
    const rest = vertical ? 12 : 58;
    const wake = Math.max(-1, Math.min(1, speed / 700)) * (vertical ? 4 : 9);

    const offset = (p: number) => {
      const d = (p - at) / (gap * 0.42);
      const swell = Math.exp(-d * d) * height;
      const ripple = Math.sin(d * 3.2) * Math.exp(-Math.abs(d) * 0.55) * wake;
      return vertical ? rest + swell + ripple : rest - swell - ripple;
    };
    const point = (p: number) => (vertical ? [offset(p), p] : [p, offset(p)]);
    const line = (from: number, to: number) => {
      const count = Math.max(2, Math.ceil(((to - from) / length) * SAMPLES));
      let d = '';
      for (let i = 0; i <= count; i++) {
        const [x, y] = point(from + ((to - from) * i) / count);
        d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      return d;
    };

    base.current?.setAttribute('d', line(stops[0], length));
    fill.current?.setAttribute('d', line(stops[0], Math.max(stops[0] + 0.5, at)));
    stops.forEach((stop, index) => {
      const node = nodes.current[index];
      if (!node) return;
      const [x, y] = point(stop);
      node.setAttribute('cx', x.toFixed(1));
      node.setAttribute('cy', y.toFixed(1));
      node.classList.toggle('is-passed', stop <= at + 1);
    });
    const [x, y] = point(at);
    dot.current?.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  }, []);

  const run = useCallback(() => {
    const m = motion.current;
    if (m.frame) return;
    m.last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0, (now - m.last) / 1000));
      m.last = now;
      const goal = layout.current.stops[target.current] ?? 0;
      m.speed += ((goal - m.at) * 38 - m.speed * 10.5) * dt;
      m.at += m.speed * dt;
      const settled = Math.abs(goal - m.at) < 0.2 && Math.abs(m.speed) < 1;
      if (settled) {
        m.at = goal;
        m.speed = 0;
      }
      draw();
      m.frame = settled ? 0 : requestAnimationFrame(step);
    };
    m.frame = requestAnimationFrame(step);
  }, [draw]);

  // Follow the layout: stops sit where the steps are.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const m = motion.current;
    const measure = () => {
      const vertical = getComputedStyle(el).getPropertyValue('--vertical').trim() === '1';
      const stops = items.current.slice(0, stages.length).map((item) => (item ? (vertical ? item.offsetTop + 14 : item.offsetLeft + 7) : 0));
      layout.current = { vertical, length: vertical ? stops[stops.length - 1] : el.clientWidth, stops };
      m.at = stops[target.current] ?? 0;
      m.speed = 0;
      draw();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
  }, [draw, stages]);

  useEffect(() => {
    target.current = active;
    if (reduced) {
      motion.current.at = layout.current.stops[active] ?? 0;
      motion.current.speed = 0;
      draw();
    } else run();
  }, [active, reduced, draw, run]);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open || !inView || !playing || reduced || active >= last) return;
    const timer = window.setTimeout(() => setActive(active + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [open, inView, playing, reduced, active, last]);

  const pick = (index: number) => {
    setPlaying(false);
    setActive(index);
  };

  return (
    <figure className="flow-frame">
      <figcaption className="flex min-h-[44px] items-center justify-between gap-4">
        <span className="font-display text-[1.5rem] text-ink">How it works</span>
        {!reduced && (
          <button
            type="button"
            onClick={() => {
              setActive(0);
              setPlaying(true);
            }}
            className="flow-replay inline-flex items-center gap-2 py-2 text-[14px] text-ink-soft transition-colors hover:text-clay"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Replay
          </button>
        )}
      </figcaption>

      <div ref={root} className="flow">
        <svg className="flow-thread" aria-hidden="true">
          <path ref={base} className="flow-line" />
          <path ref={fill} className="flow-line flow-line--fill" />
          {stages.map((stage, index) => (
            <circle
              key={stage.title}
              ref={(el) => {
                nodes.current[index] = el;
              }}
              r="4.5"
              className="flow-stop"
            />
          ))}
          <g ref={dot}>
            <circle r="15" className="flow-halo" />
            <circle r="7" className="flow-dot" />
          </g>
        </svg>

        <ol className="flow-steps" aria-label={label}>
          {stages.map((stage, index) => (
            <li
              key={stage.title}
              ref={(el) => {
                items.current[index] = el;
              }}
              className={`flow-step ${index === active ? 'is-active' : ''}`}
            >
              <button
                type="button"
                aria-current={index === active ? 'step' : undefined}
                onClick={() => pick(index)}
                onPointerEnter={(event) => event.pointerType === 'mouse' && pick(index)}
              >
                <span className="flow-title">{stage.title}</span>
                <span className="flow-note">{stage.note}</span>
                <span className="flow-tools">
                  {stage.tools.map((tool, i) => (
                    <span key={tool} className="flow-tool" style={{ transitionDelay: `${i * 60}ms` }}>
                      {tool}
                    </span>
                  ))}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
