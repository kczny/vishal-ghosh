import ForecastingTool from '../components/ForecastingTool';
import Reveal from '../components/Reveal';
import { OTHER_PROJECTS } from '../data/content';
import { REWRITTEN_CASES } from '../data/rewrittenCases';
import RewrittenCase from './RewrittenCase';

export default function Work() {
  return (
    <section id="work" className="bg-paper text-ink">
      <div className="wide-container pt-16 pb-12 sm:pt-24 sm:pb-16">
        <Reveal>
          <h2 className="font-display text-[clamp(3.2rem,8vw,6.4rem)] leading-[0.95] text-ink">Selected work</h2>
        </Reveal>
      </div>

      {Object.values(REWRITTEN_CASES).map((study, index) => (
        <RewrittenCase key={study.id} study={study} tone={index % 2 === 0 ? 'beige' : 'paper'} />
      ))}

      <ForecastingTool />

      <div className="bg-beige py-16 sm:py-24">
        <div className="wide-container">
          <Reveal>
            <h3 className="font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-none text-ink">Other work</h3>
          </Reveal>
          <div className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
            {OTHER_PROJECTS.map((project) => (
              <Reveal key={project.title}>
                <article className="grid gap-4 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.45fr)] lg:items-center lg:gap-12">
                  <div>
                    <h4 className="font-display text-[clamp(1.9rem,3vw,2.8rem)] leading-tight text-ink">{project.title}</h4>
                    <p className="mt-3 max-w-[680px] text-[17px] leading-[1.7] text-ink">{project.description}</p>
                  </div>
                  <p className="text-balance font-display text-[1.7rem] leading-tight text-clay lg:text-right">{project.metric}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
