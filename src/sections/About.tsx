import {
  ArrowDown,
  BookOpen,
  Brain,
  Download,
  Eye,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MessageSquare,
  School,
  Sparkles,
  TrendingUp,
  Workflow,
  Scale,
} from 'lucide-react';
import Badge from '../components/Badge';
import { CollegeLogo, O9Logo } from '../components/HeroLogos';
import Reveal from '../components/Reveal';
import ScrollText from '../components/ScrollText';
import { ABOUT, EDUCATION, PROFILE, SKILLS } from '../data/content';
import { publicUrl } from '../lib/publicUrl';
import { scrollToId } from '../lib/scroll';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const SKILL_ICONS = {
  'Machine Learning': Brain,
  'Deep Learning': Layers,
  NLP: MessageSquare,
  'Computer Vision': Eye,
  'Time Series': TrendingUp,
  Optimization: Scale,
  GenAI: Sparkles,
  MLOps: Workflow,
} as const;

const SCHOOL_ICONS = {
  'IIT (BHU), Varanasi': GraduationCap,
  'KIIT International School, Bhubaneswar': School,
  'Delhi Public School, Jamshedpur': BookOpen,
} as const;

const FACTS = [
  { label: 'Currently at', value: PROFILE.currentCompany, Logo: O9Logo },
  { label: 'Studied at', value: PROFILE.educationShort, Logo: CollegeLogo },
];

const LINKS = [
  { label: PROFILE.linkedinLabel, href: PROFILE.linkedin, icon: Linkedin },
  { label: PROFILE.githubLabel, href: PROFILE.github, icon: Github },
  { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail },
];

export default function About() {
  const reduced = usePrefersReducedMotion();

  return (
    <>
      <section id="about" className="hero">
        <div className="wide-container relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px_minmax(0,1fr)] lg:gap-14">
          <div className="hero-rise pt-12 lg:pt-[12svh]">
            <p className="max-w-[24rem] font-display text-[clamp(2rem,3.4vw,3.3rem)] leading-[1.08] tracking-[-0.02em] text-ink">
              I predict what people will buy, <span className="text-clay">then plan for when they don&rsquo;t.</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={publicUrl(PROFILE.resumeFile)}
                download={PROFILE.resumeFile}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] text-paper transition-colors hover:bg-clay"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
              <button
                type="button"
                onClick={() => scrollToId('work', reduced)}
                className="inline-flex items-center gap-2 rounded-full border border-ink/30 bg-paper px-5 py-3 text-[14px] text-ink transition-colors hover:border-clay hover:text-clay"
              >
                See my work
                <ArrowDown className="icon-nudge-down h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <Badge />

          <div className="hero-rise hero-rise-late lg:pt-[12svh]">
            <div className="ml-auto max-w-[330px] max-lg:mx-auto">
              <dl className="divide-y divide-ink/15">
                {FACTS.map(({ label, value, Logo }) => (
                  <div key={label} className="hero-fact group grid grid-cols-[76px_1fr] items-center gap-x-4 py-4 first:pt-0">
                    <Logo />
                    <div>
                      <dt className="text-[14px] text-ink-soft">{label}</dt>
                      <dd className="mt-1 font-display text-[1.45rem] leading-tight text-ink">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="flex gap-3 border-t border-ink/15 pt-5">
                {LINKS.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors hover:border-clay hover:bg-clay hover:text-paper"
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <h1 className="hero-name">{PROFILE.name}</h1>
      </section>

      <section className="bg-beige py-16 text-ink sm:py-24">
        <div className="wide-container">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-end">
            <div>
              <h2 className="max-w-[12ch] font-display text-[clamp(3rem,7vw,5.8rem)] leading-[0.92] text-ink">
                Seven years of applied work
              </h2>
            </div>
            <ScrollText text={ABOUT.bio} className="max-w-[680px] text-[19px] leading-[1.7] text-ink sm:text-[22px]" />
          </div>

          <Reveal className="mt-16 grid gap-12 lg:grid-cols-3">
            <div>
              <h3 className="font-display text-[2.1rem] text-ink">Education</h3>
              <div className="mt-6 space-y-6">
                {EDUCATION.map((item) => {
                  const Icon = SCHOOL_ICONS[item.institute];
                  return (
                    <div key={item.degree} className="border-t border-ink/15 pt-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-display text-[1.55rem] text-ink">{item.degree}</p>
                        <p className="text-[14px] tracking-[0.08em] text-ink-soft">{item.year}</p>
                      </div>
                      <p className="mt-2 flex items-center gap-2.5 text-[16px] leading-relaxed text-ink">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-clay/10 text-clay">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {item.institute}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <h3 className="font-display text-[2.1rem] text-ink">What I work with</h3>
              <div className="mt-6 grid grid-cols-2 gap-x-6">
                {SKILLS.map((skill) => {
                  const Icon = SKILL_ICONS[skill];
                  return (
                    <div key={skill} className="flex items-center gap-2.5 border-t border-ink/15 py-4 text-[16px] text-ink">
                      <Icon className="h-4 w-4 text-clay" aria-hidden="true" />
                      {skill}
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <h3 className="font-display text-[2.1rem] text-ink">Problems I solve</h3>
              <ul className="mt-6 space-y-5">
                {ABOUT.problems.map((problem) => (
                  <li key={problem} className="border-t border-ink/15 pt-4 text-[17px] leading-relaxed text-ink">
                    {problem}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
