const INK = '#2C241C';
const CLAY = '#9A4524';

/** Three planner controls being adjusted. */
function Sliders() {
  return (
    <>
      {[70, 130, 190].map((y, index) => (
        <g key={y}>
          <line x1="50" x2="350" y1={y} y2={y} stroke={INK} strokeOpacity="0.25" strokeWidth="2" />
          <circle className={`motif-knob motif-knob-${index}`} cx={[130, 250, 180][index]} cy={y} r="13" fill={index === 1 ? CLAY : INK} />
        </g>
      ))}
    </>
  );
}

/** A page being scanned. */
function Scan() {
  return (
    <>
      <rect x="125" y="22" width="150" height="216" rx="8" fill="#FAF6EF" stroke={INK} strokeWidth="2" />
      <path d="M148 58 H252 M148 82 H236 M148 106 H246" stroke={INK} strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
      <path d="M148 132 H252 V176 H148 Z M148 154 H252 M200 132 V176" fill="none" stroke={INK} strokeOpacity="0.45" strokeWidth="2" />
      <path d="M150 212 C160 192 170 222 180 204 S198 214 212 202" fill="none" stroke={CLAY} strokeWidth="3" strokeLinecap="round" />
      <rect className="motif-scan" x="105" y="34" width="190" height="4" rx="2" fill={CLAY} />
    </>
  );
}

/** The 10 to 30% improvement marked on a 0 to 100% ruler. */
function Ruler() {
  return (
    <>
      <line x1="40" x2="360" y1="150" y2="150" stroke={INK} strokeOpacity="0.3" strokeWidth="2" />
      {Array.from({ length: 11 }, (_, i) => (
        <line key={i} x1={40 + i * 32} x2={40 + i * 32} y1="150" y2={i % 5 === 0 ? 172 : 162} stroke={INK} strokeOpacity="0.5" strokeWidth="2" />
      ))}
      <rect className="motif-grow" x="72" y="112" width="64" height="38" fill={CLAY} />
      <g fontSize="16" fill={INK} textAnchor="middle">
        <text x="104" y="98" fill={CLAY} fontWeight="600">10 to 30%</text>
        <text x="40" y="196">0</text>
        <text x="200" y="196">50</text>
        <text x="360" y="196">100%</text>
      </g>
    </>
  );
}

/** Fifty brands, three picked. */
function TopThree() {
  const picked = [13, 26, 38];
  return (
    <>
      {Array.from({ length: 50 }, (_, i) => {
        const rank = picked.indexOf(i);
        return (
          <circle
            key={i}
            className={rank >= 0 ? `motif-pick motif-pick-${rank}` : undefined}
            cx={47 + (i % 10) * 34}
            cy={58 + Math.floor(i / 10) * 36}
            r={rank >= 0 ? 12 : 7}
            fill={rank >= 0 ? CLAY : INK}
            fillOpacity={rank >= 0 ? 1 : 0.2}
          />
        );
      })}
    </>
  );
}

/** Replies sorted into two trays. */
function Sort() {
  return (
    <>
      <path d="M100 130 C180 130 190 70 250 70 M100 130 C180 130 190 190 250 190" fill="none" stroke={INK} strokeOpacity="0.4" strokeWidth="2" strokeDasharray="5 6" />
      <rect x="36" y="104" width="76" height="52" rx="5" fill="#FAF6EF" stroke={INK} strokeWidth="2" />
      <path d="M38 108 L74 134 L110 108" fill="none" stroke={INK} strokeWidth="2" />
      <rect className="motif-tray" x="250" y="44" width="116" height="52" rx="5" fill={CLAY} />
      <rect className="motif-tray motif-tray-late" x="250" y="164" width="116" height="52" rx="5" fill={INK} />
      <g fontSize="15" fill="#F3EEE4" textAnchor="middle">
        <text x="308" y="75">Coming down</text>
        <text x="308" y="195">Not</text>
      </g>
    </>
  );
}

const MOTIFS = {
  sliders: Sliders,
  scan: Scan,
  ruler: Ruler,
  topThree: TopThree,
  sort: Sort,
} as const;

export type MotifId = keyof typeof MOTIFS;

export default function CaseMotif({ id }: { id: MotifId }) {
  const Motif = MOTIFS[id];
  return (
    <svg viewBox="0 0 400 260" className="mx-auto h-auto w-full max-w-[460px]" fontFamily="Source Sans 3, sans-serif" aria-hidden="true">
      <Motif />
    </svg>
  );
}
