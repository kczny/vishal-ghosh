import { useState } from 'react';
import { ArrowUp, Check, Copy, Download, Github, Linkedin, Phone } from 'lucide-react';
import Reveal from '../components/Reveal';
import { PROFILE } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { publicUrl } from '../lib/publicUrl';
import { scrollToTop } from '../lib/scroll';

const LINKS = [
  { label: 'Phone', value: PROFILE.phoneDisplay, href: PROFILE.phoneHref, icon: Phone },
  { label: 'LinkedIn', value: 'Vishal Ghosh', href: PROFILE.linkedin, icon: Linkedin },
  { label: 'GitHub', value: 'kczny', href: PROFILE.github, icon: Github },
];

export default function Contact() {
  const reduced = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    const markCopied = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    };

    try {
      await navigator.clipboard.writeText(PROFILE.email);
      markCopied();
      return;
    } catch {
      const field = document.createElement('textarea');
      field.value = PROFILE.email;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.left = '-9999px';
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(field);
      if (ok) markCopied();
    }
  };

  return (
    <section id="contact" className="overflow-hidden bg-clay pt-16 text-paper sm:pt-24">
      <div className="wide-container">
        <Reveal>
          <h2 className="font-display text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.95] text-paper">Let&rsquo;s talk</h2>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={`mailto:${PROFILE.email}`} className="break-all font-display text-[clamp(1.6rem,4vw,3rem)] leading-tight text-paper underline decoration-paper/30 decoration-1 underline-offset-8 transition-colors hover:decoration-paper">
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-paper/50 px-4 py-2 text-[14px] text-paper transition-colors hover:bg-paper hover:text-clay"
            >
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
            </button>
          </div>
        </Reveal>

        <div className="mt-14 grid border-t border-paper/30 sm:grid-cols-3">
          {LINKS.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex items-center gap-3 border-b border-paper/30 py-5 text-paper transition-opacity hover:opacity-75"
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block text-[14px]">{label}</span>
                <span className="block text-[16px]">{value}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href={publicUrl(PROFILE.resumeFile)}
            download={PROFILE.resumeFile}
            className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-[14px] text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>
          <button type="button" onClick={() => scrollToTop(reduced)} className="inline-flex items-center gap-2 py-3 text-[14px] text-paper hover:underline">
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="closing-name" aria-hidden="true">Thank you</p>
    </section>
  );
}
