import { useEffect, useRef, useState, type CSSProperties } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Maximize2, Pause, Play } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { publicUrl } from '../lib/publicUrl';
import { scrollToId } from '../lib/scroll';
import Reveal from './Reveal';
import ScreenViewer from './ScreenViewer';

const SCREENS = [
  {
    file: '03-check-readiness',
    title: 'Check the data',
    caption: 'Finds gaps and outliers before any model runs.',
    alt: 'ForecastingTool readiness check on synthetic data.',
    wide: [270, 187, 1300],
    small: [310, 435, 530],
  },
  {
    file: '08-model-comparison',
    title: 'Compare the models',
    caption: 'Picks the one with the lowest average backtest error.',
    alt: 'ForecastingTool model comparison table on synthetic data.',
    wide: [270, 187, 1300],
    small: [316, 590, 492],
  },
  {
    file: '06-forecast-full-history',
    title: 'Forecast what comes next',
    caption: 'Projects the next 12 periods, with a range.',
    alt: 'ForecastingTool chart of synthetic demand with a twelve-month forecast.',
    wide: [270, 84, 1300],
    small: [885, 480, 632],
  },
] as const;

const VIEWER_SCREENS = SCREENS.map(({ file, title, alt }) => ({
  src: publicUrl(`images/forecasting-tool/${file}.webp`),
  title,
  alt,
}));

/** Places a 1600px-wide screenshot so that the region [x, y, width] fills the 16:10 laptop screen. */
function crop([x, y, width]: readonly [number, number, number]) {
  return {
    width: `${(1600 / width) * 100}%`,
    left: `${(-x / width) * 100}%`,
    top: `${((-y * 1.6) / width) * 100}%`,
  };
}

function cropStyle(screen: (typeof SCREENS)[number]) {
  const wide = crop(screen.wide);
  const small = crop(screen.small);
  return {
    '--w': small.width,
    '--l': small.left,
    '--t': small.top,
    '--w-wide': wide.width,
    '--l-wide': wide.left,
    '--t-wide': wide.top,
  } as CSSProperties;
}

const SLIDE_MS = 4500;

export default function ForecastingTool() {
  const reduced = usePrefersReducedMotion();
  const section = useRef<HTMLDivElement>(null);
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: SCREENS.length - 1 });
  const [inView, setInView] = useState(false);
  const [open, setOpen] = useState(false);
  /** null until the visitor presses pause or play. */
  const [pausedByUser, setPausedByUser] = useState<boolean | null>(null);
  const paused = pausedByUser ?? reduced;
  const playing = inView && !open && !paused;

  const show = (index: number) =>
    setSlide((slide) => (slide.active === index ? slide : { active: index, previous: slide.active }));

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setSlide((slide) => ({ active: (slide.active + 1) % SCREENS.length, previous: slide.active })),
      SLIDE_MS
    );
    return () => window.clearTimeout(timer);
  }, [playing, active]);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="forecasting-tool"
      ref={section}
      className="bg-paper py-14 text-ink sm:py-20"
    >
      <Reveal className="wide-container grid items-center gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)]">
        <div className="lg:self-end">
          <p className="kicker">Personal project</p>
          <h3 className="mt-3 font-display text-[2.5rem] leading-none sm:text-[3.4rem] lg:text-[clamp(1.9rem,3.05vw,2.75rem)] text-ink">ForecastingTool</h3>
          <p className="mt-4 max-w-[34rem] text-[17px] leading-relaxed text-ink">
            An app I built to turn past demand into a tested forecast. Screens show synthetic data.
          </p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <button type="button" className="laptop" onClick={() => setOpen(true)} aria-label={`Open full screenshot: ${SCREENS[active].title}`}>
            <span className="laptop-lid">
              <span className="laptop-screen">
                {SCREENS.map((screen, index) => (
                  <span
                    key={screen.file}
                    className={`laptop-slide ${index === active ? 'is-active' : index === previous ? 'is-previous' : ''}`}
                  >
                    <img src={publicUrl(`images/forecasting-tool/${screen.file}.webp`)} alt="" style={cropStyle(screen)} />
                  </span>
                ))}
              </span>
            </span>
            <span className="laptop-base" />
          </button>
          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3 text-[15px] text-paper transition-colors hover:bg-clay"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
              View full screen
            </button>
            <button
              type="button"
              onClick={() => setPausedByUser(!paused)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors hover:border-clay hover:text-clay"
            >
              {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className="lg:self-start">
          {SCREENS.map((screen, index) => {
            const on = index === active;
            return (
              <button
                key={screen.file}
                type="button"
                aria-pressed={on}
                onClick={() => show(index)}
                className="group relative block w-full border-t border-ink/15 py-4 text-left"
              >
                {on && (
                  <span
                    className={`step-line ${playing ? 'is-playing' : ''}`}
                    style={{ animationDuration: `${SLIDE_MS}ms` }}
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`block font-display text-[1.35rem] leading-tight transition-colors duration-300 ${
                    on ? 'text-ink' : 'text-ink-soft group-hover:text-clay'
                  }`}
                >
                  {screen.title}
                </span>
                <span className="mt-1 block text-[15px] leading-snug text-ink-soft">{screen.caption}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="wide-container mt-12">
        <div className="flex flex-col gap-6 border-t border-ink/15 pt-8 md:flex-row md:items-center md:gap-8">
          <div>
            <p className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-ink">
              My next forecast: <span className="italic text-clay">a message from you.</span>
            </p>
            <p className="mt-2 text-[17px] text-ink">Like the tool? Let&rsquo;s talk about what it could do with your data.</p>
          </div>
          {/* History is solid, the forecast is dashed, and it ends at the button. */}
          <svg viewBox="0 0 240 48" className="hidden min-w-0 flex-1 lg:block" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 34 L28 22 L50 32 L76 16 L100 28 L122 20" stroke="#2C241C" strokeOpacity="0.45" strokeLinejoin="round" />
            <path className="cta-forecast" d="M122 20 C150 8 176 34 232 24" stroke="#9A4524" strokeDasharray="2 7" />
          </svg>
          <button
            type="button"
            onClick={() => scrollToId('contact', reduced)}
            className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-clay px-6 py-3 text-[15px] text-paper transition-colors hover:bg-ink md:ml-auto md:self-auto"
          >
            Get in touch
            <ArrowRight className="icon-nudge h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </Reveal>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <ScreenViewer screens={VIEWER_SCREENS} index={active} onIndexChange={show} />
      </Dialog.Root>
    </div>
  );
}
