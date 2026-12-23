import { useEffect, useRef, type PointerEvent } from 'react';
import { PROFILE } from '../data/content';
import { publicUrl } from '../lib/publicUrl';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const MAX_ANGLE = 28;
/** How hard a passing mouse pushes the badge, and the fastest it can push. */
const PUSH = 0.22;
const MAX_PUSH = 55;

/** ID badge on a lanyard. It swings in on load, sways when the mouse brushes it, and can be dragged. */
export default function Badge() {
  const reduced = usePrefersReducedMotion();
  const pendulum = useRef<HTMLDivElement>(null);
  const motion = useRef({ angle: 0, velocity: 0, target: 0, dragging: false, frame: 0, last: 0 });

  const apply = () => {
    if (pendulum.current) pendulum.current.style.transform = `rotate(${motion.current.angle.toFixed(3)}deg)`;
  };

  const run = () => {
    const m = motion.current;
    if (m.frame) return;
    m.last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0, (now - m.last) / 1000));
      m.last = now;
      const stiffness = m.dragging ? 160 : 22;
      const damping = m.dragging ? 22 : 1.7;
      m.velocity += ((m.target - m.angle) * stiffness - m.velocity * damping) * dt;
      m.angle += m.velocity * dt;
      apply();
      if (!m.dragging && Math.abs(m.angle) < 0.03 && Math.abs(m.velocity) < 0.05) {
        m.angle = 0;
        m.velocity = 0;
        m.frame = 0;
        apply();
        return;
      }
      m.frame = requestAnimationFrame(step);
    };
    m.frame = requestAnimationFrame(step);
  };

  useEffect(() => {
    const m = motion.current;
    m.angle = reduced ? 0 : 11;
    m.velocity = 0;
    apply();
    if (!reduced) run();
    return () => {
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
    // run and apply only touch refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    const pivot = pendulum.current?.parentElement?.getBoundingClientRect();
    if (!m.dragging || !pivot) return;
    const dx = event.clientX - (pivot.left + pivot.width / 2);
    const dy = Math.max(120, event.clientY - pivot.top);
    const angle = (-Math.atan2(dx, dy) * 180) / Math.PI;
    m.target = Math.min(MAX_ANGLE, Math.max(-MAX_ANGLE, angle));
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    if (m.dragging) {
      follow(event);
      return;
    }
    if (reduced || event.pointerType !== 'mouse' || !event.movementX) return;
    const pushed = m.velocity - event.movementX * PUSH;
    m.velocity = Math.min(MAX_PUSH, Math.max(-MAX_PUSH, pushed));
    run();
  };

  const grab = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    motion.current.dragging = true;
    follow(event);
    run();
  };

  const release = () => {
    motion.current.dragging = false;
    motion.current.target = 0;
  };

  return (
    <div className="mx-auto w-[260px]">
      <div ref={pendulum} className="badge-pendulum">
        <div className="badge-strap" aria-hidden="true" />
        <div className="badge-clip" aria-hidden="true" />
        <div
          className="badge-card"
          onPointerDown={grab}
          onPointerMove={move}
          onPointerUp={release}
          onPointerCancel={release}
        >
          <span className="mx-auto block h-1.5 w-12 rounded-full bg-ink/15" aria-hidden="true" />
          <div className="mt-3 overflow-hidden rounded-lg">
            <img
              src={publicUrl(PROFILE.photo)}
              alt="Vishal Ghosh"
              draggable={false}
              className="aspect-[1/1.08] w-full scale-[1.04] object-cover object-top"
            />
          </div>
          <p className="mt-4 font-display text-[1.6rem] leading-none text-ink">{PROFILE.name}</p>
          <p className="mt-2 text-[14px] text-ink-soft">{PROFILE.role}</p>
          <p className="mt-3 border-t border-ink/15 pt-3 text-[14px] text-clay">{PROFILE.currentCompany}</p>
        </div>
      </div>
    </div>
  );
}
