'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

// Full-screen auto-sliding hero (used on the wedding page).
// Each slide: desktop image (src), optional mobile image, a keyword line and a big tagline.
// The first slide's keyword is the page <h1>; the others are kept as text for SEO.

const CSS = `
.hs{position:relative;min-height:100vh;min-height:100svh;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#14110f;color:#fff;text-align:center}
.hs-slide{position:absolute;inset:0;opacity:0;transition:opacity 1.4s ease}
.hs-slide.on{opacity:1}
.hs-img{position:absolute;inset:0;transform:scale(1.08);transition:transform 7s ease-out}
.hs-slide.on .hs-img{transform:scale(1)}
.hs-mob{display:none}
@media (max-width:768px){.hs-desk{display:none}.hs-mob{display:block}}
.hs-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.5) 0%,rgba(0,0,0,.22) 38%,rgba(0,0,0,.3) 62%,rgba(0,0,0,.62) 100%)}
.hs-content{position:relative;z-index:2;width:100%;max-width:1180px;padding:130px 24px 70px;display:flex;flex-direction:column;align-items:center}
.hs-texts{display:grid;width:100%}
.hs-text{grid-area:1/1;opacity:0;transform:translateY(14px);transition:opacity .9s ease .35s,transform .9s ease .35s}
.hs-text.on{opacity:1;transform:none}
.hs-key{margin:0;font-family:var(--font-inter),system-ui,sans-serif;font-weight:400;font-size:clamp(1.05rem,2.1vw,1.55rem);letter-spacing:.02em;color:#f4eee8;text-shadow:0 1px 12px rgba(0,0,0,.35)}
.hs-tag{margin:.35rem 0 0;font-family:var(--font-playfair),Georgia,serif;font-weight:400;font-size:clamp(2.7rem,7.6vw,6.4rem);line-height:1.04;color:#fff;text-shadow:0 2px 24px rgba(0,0,0,.35)}
.hs-lead{margin:1.4rem auto 0;max-width:640px;font-size:clamp(.95rem,1.3vw,1.08rem);line-height:1.65;color:#ece4dc}
.hs-ctas{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:1.8rem}
.hs-trust{list-style:none;display:flex;flex-wrap:wrap;gap:8px 22px;justify-content:center;margin:1.4rem 0 0;padding:0;font-size:.88rem;color:#ece4dc}
.hs-dots{display:flex;gap:2px;margin-top:1.6rem}
.hs-dots button{width:30px;height:30px;padding:0;border:0;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center}
.hs-dots button::before{content:'';width:9px;height:9px;border-radius:50%;border:1px solid #fff;transition:background .3s}
.hs-dots button.on::before{background:#fff}
@media (max-width:768px){.hs-content{padding:110px 18px 48px}}
@media (prefers-reduced-motion:reduce){.hs-slide,.hs-text,.hs-img{transition:none}.hs-img{transform:none}}
`;

export default function HeroSlider({ slides, lead, ctas, trust, interval = 5500 }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!slides || slides.length < 2) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [slides, interval]);

  return (
    <section className="hs">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {slides.map((sl, k) => (
        <div key={sl.src} className={`hs-slide${k === i ? ' on' : ''}`} aria-hidden={k !== i}>
          <div className="hs-img hs-desk">
            <Image src={sl.src} alt={sl.alt} fill priority={k === 0} sizes="100vw" quality={85} style={{ objectFit: 'cover', objectPosition: sl.pos || 'center' }} />
          </div>
          <div className="hs-img hs-mob">
            <Image src={sl.mobile || sl.src} alt={sl.alt} fill priority={k === 0} sizes="100vw" quality={85} style={{ objectFit: 'cover', objectPosition: sl.mobilePos || 'center' }} />
          </div>
        </div>
      ))}
      <div className="hs-shade" />
      <div className="hs-content">
        <div className="hs-texts">
          {slides.map((sl, k) => (
            <div key={sl.keyword} className={`hs-text${k === i ? ' on' : ''}`}>
              {k === 0 ? <h1 className="hs-key">{sl.keyword}</h1> : <p className="hs-key">{sl.keyword}</p>}
              <p className="hs-tag">{sl.tagline}</p>
            </div>
          ))}
        </div>
        {lead && <p className="hs-lead">{lead}</p>}
        {ctas && <div className="hs-ctas">{ctas}</div>}
        {trust && <ul className="hs-trust">{trust}</ul>}
        {slides.length > 1 && (
          <div className="hs-dots">
            {slides.map((sl, k) => (
              <button key={sl.src} type="button" aria-label={`Show photo ${k + 1}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
