import { EXPERIENCES } from '../data/content';
import Reveal from '../components/Reveal';
import { publicUrl } from '../lib/publicUrl';

const COMPANY_MARKS = {
  'o9 Solutions': {
    src: 'images/companies/o9.png',
    chip: 'h-12 w-12',
    mark: 'h-8 w-8',
  },
  Sigmoid: {
    src: 'images/companies/sigmoid.png',
    chip: 'h-12 w-[3.6rem]',
    mark: 'h-auto w-[2.9rem]',
  },
  BytesCare: {
    src: 'images/companies/bytescare.svg',
    chip: 'h-12 w-[3.6rem]',
    mark: 'h-auto w-[2.9rem]',
  },
} as const;

export default function Experience() {
  return (
    <section id="experience" className="bg-ink py-16 text-paper sm:py-24">
      <div className="wide-container">
        <h2 className="font-display text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.95] text-paper">
          Career
        </h2>

        <div className="mt-12">
          {EXPERIENCES.map((exp) => {
            const mark = COMPANY_MARKS[exp.company];
            return (
              <Reveal key={exp.company}>
              <article className="grid gap-6 border-t border-paper/15 py-10 lg:items-center lg:grid-cols-[minmax(240px,0.7fr)_minmax(0,1.3fr)] lg:gap-12">
                <div>
                  <p className="text-[14px] tracking-[0.04em] text-paper/70">{exp.period}</p>
                  <h3 className="mt-3 flex items-center gap-3 font-display text-[clamp(2rem,4vw,3.2rem)] leading-tight text-paper">
                    <span className={`flex shrink-0 items-center justify-center rounded-xl bg-paper ${mark.chip}`}>
                      <img src={publicUrl(mark.src)} alt="" className={`object-contain ${mark.mark}`} />
                    </span>
                    {exp.company}
                  </h3>
                  <p className="mt-2 text-[16px] text-paper/75">{exp.role}</p>
                </div>
                <p className="text-balance font-display text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.1] text-paper">{exp.impact}</p>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
