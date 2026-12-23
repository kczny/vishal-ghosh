import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import CaseMotif from '../components/CaseMotif';
import Reveal from '../components/Reveal';
import SystemFlow from '../components/SystemFlow';
import type { RewrittenCase as RewrittenCaseData } from '../data/rewrittenCases';

export default function RewrittenCase({ study, tone }: { study: RewrittenCaseData; tone: 'paper' | 'beige' }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article id={study.id} className={`py-14 sm:py-20 ${tone === 'beige' ? 'bg-beige' : 'bg-paper'}`}>
      <div className="wide-container">
        <Reveal className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
          <div>
            <p className="kicker">{study.company}</p>
            <h3 className="mt-4 max-w-[36rem] text-balance font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-none text-clay">{study.result}</h3>
            <p className="mt-5 font-display text-[clamp(1.4rem,2.2vw,1.9rem)] leading-tight text-ink">{study.title}</p>
            <p className="mt-3 max-w-[36rem] text-[17px] leading-relaxed text-ink">{study.lead}</p>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((value) => !value)}
              className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-ink/25 px-5 py-3 text-[14px] text-ink transition-colors hover:border-clay hover:text-clay"
            >
              {open ? 'Show less' : 'Read more'}
              <Plus className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} aria-hidden="true" />
            </button>
          </div>
          <CaseMotif id={study.motif} />
        </Reveal>

        <div id={panelId} className={`case-panel ${open ? 'is-open' : ''}`} inert={!open}>
          <div className="min-h-0 overflow-hidden">
            <div className="grid gap-8 pt-12 sm:grid-cols-2">
              <section className="border-t-2 border-ink pt-4">
                <h4 className="font-display text-[1.5rem] text-ink">The problem</h4>
                <p className="mt-2 text-[17px] leading-[1.7] text-ink">{study.problem}</p>
              </section>
              <section className="border-t-2 border-clay pt-4">
                <h4 className="font-display text-[1.5rem] text-clay">What I delivered</h4>
                <p className="mt-2 text-[17px] leading-[1.7] text-ink">{study.output}</p>
              </section>
            </div>
            <div className="mt-10">
              <SystemFlow stages={study.flow} label={`${study.title}: system design`} open={open} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
