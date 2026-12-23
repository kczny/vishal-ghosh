import { useId } from 'react';
import { publicUrl } from '../lib/publicUrl';

const image = (file: string) => publicUrl(`images/companies/${file}`);

/** One pen stroke through the "o" and one through the "9". */
const O = 'M107 99 C66 99 35 134 35 182 C35 230 66 265 107 265 C148 265 179 230 179 182 C179 134 148 99 107 99';
const NINE = 'M334 106 C334 62 302 31 258 31 C212 31 181 62 181 106 C181 150 212 182 258 182 C302 182 334 150 334 106 C334 140 318 164 300 186 L222 280';

/** o9 mark that writes itself, then catches a slow glint. */
export function O9Logo() {
  const id = useId();
  const src = image('o9-clay.png');
  return (
    <svg viewBox="0 0 368 296" className="hero-logo o9-logo" aria-hidden="true">
      <defs>
        <filter id={`${id}soft`} filterUnits="userSpaceOnUse" x="-40" y="-40" width="448" height="376">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        <mask id={`${id}pen`} maskUnits="userSpaceOnUse" x="0" y="0" width="368" height="296">
          <path d={O} pathLength="100" className="o9-pen" />
          <path d={NINE} pathLength="100" className="o9-pen o9-pen--late" />
          <rect width="368" height="296" fill="#fff" className="o9-done" />
        </mask>
        <mask id={`${id}shape`} maskUnits="userSpaceOnUse" x="0" y="0" width="368" height="296" style={{ maskType: 'alpha' }}>
          <image href={src} width="368" height="296" />
        </mask>
      </defs>
      <image href={src} width="368" height="296" mask={`url(#${id}pen)`} />
      <g mask={`url(#${id}shape)`}>
        <g filter={`url(#${id}soft)`}>
          <path d={O} pathLength="100" className="o9-glint" />
          <path d={NINE} pathLength="100" className="o9-glint o9-glint--late" />
        </g>
      </g>
    </svg>
  );
}

/** IIT (BHU) crest. The gear turns slowly; the shield and lettering stay still. */
export function CollegeLogo() {
  return (
    <span className="hero-logo college-logo" aria-hidden="true">
      <img src={image('iitbhu-crest.webp')} alt="" className="college-crest" />
      <span className="college-gear">
        <img src={image('iitbhu-gear.webp')} alt="" />
      </span>
    </span>
  );
}
