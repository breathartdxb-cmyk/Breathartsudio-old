'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

// Full-screen auto-sliding hero (used on the wedding page).
// Each slide: desktop image (src), optional mobile image, a keyword line and a big tagline.
// Slides with mobileOnly: true (tall portrait photos) are shown on phones only.
// The first slide's keyword is the page <h1>; the others are kept as text for SEO.

const CSS = `
.hs{position:relative;height:100vh;height:100svh;min-height:600px;overflow:hidden;background:#14110f;color:#fff}
.hs-slide{position:absolute;inset:0;opacity:0;transition:opacity 1.5s ease}
.hs-slide.on{opacity:1}
.hs-img{position:absolute;inset:0;transform:scale(1.08);transition:transform 7s ease-out}
.hs-slide.on .hs-img{transform:scale(1)}
.hs-mob{display:none}
.hs-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,.15) 45%,rgba(0,0,0,0) 70%),linear-gradient(180deg,rgba(0,0,0,.42) 0%,rgba(0,0,0,0) 25%,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%)}
.hs-content{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:0 48px 110px}
.hs-texts{display:grid;width:100%;max-width:640px}
.hs-text{grid-area:1/1;opacity:0;transform:translateY(16px);transition:opacity 1s ease .4s,transform 1s ease .4s}
.hs-text.on{opacity:1;transform:none}
.hs-key{margin:0;font-family:var(--font-inter),system-ui,sans-serif;font-weight:300;font-size:clamp(1rem,1.5vw,1.3rem);letter-spacing:.03em;color:#f4eee8}
.hs-tag{margin:.3rem 0 0;font-family:var(--font-playfair),Georgia,serif;font-weight:400;font-size:clamp(2.8rem,5.2vw,4.8rem);line-height:1.04;color:#fff;text-shadow:0 2px 26px rgba(0,0,0,.3)}
.hs-ctas{display:flex;flex-wrap:wrap;gap:14px;margin-top:1.8rem}
.hs-gold{background:#c9a27a;color:#1d1714;padding:15px 30px;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;text-decoration:none}
.hs-out{border:1.5px solid #fff;color:#fff;padding:13.5px 30px;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;text-decoration:none;transition:background .3s,color .3s}
.hs-out:hover{background:#fff;color:#2b2420}
.hs-foot{position:absolute;left:48px;right:48px;bottom:28px;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:12px;letter-spacing:.2em;color:#ece4dc}
.hs-count{white-space:nowrap}
.hs-dots{display:flex;flex-wrap:wrap;justify-content:center}
.hs-dots button{width:28px;height:28px;padding:0;border:0;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center}
.hs-dots button::before{content:'';width:22px;height:2px;background:rgba(255,255,255,.45);transition:background .3s}
.hs-dots button.on::before{background:#fff}
.hs-scroll{writing-mode:vertical-rl;font-size:11px;letter-spacing:.3em;opacity:.8}
.hs-trust{list-style:none;margin:0;background:#1d1714;color:#ece4dc;display:flex;flex-wrap:wrap;justify-content:center;gap:10px 46px;padding:20px 24px;font-size:13px;letter-spacing:.12em;text-transform:uppercase}
.hs-trust b{color:#c9a27a;font-weight:600}
.hs-intro{max-width:860px;margin:0 auto;padding:80px 24px 30px;text-align:center}
.hs-eyebrow{font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:#a07a56;margin:0 0 14px}
.hs-intro h2{font-family:var(--font-playfair),Georgia,serif;font-weight:400;font-size:clamp(2rem,4vw,3.2rem);margin:0;line-height:1.1}
.hs-intro p.hs-lead{font-size:17px;line-height:1.75;color:#5a4e46;margin:20px 0 0}
@media (min-width:769px){.hs-slide.mob-only,.hs-text.mob-only{display:none}}
@media (max-width:768px){
 .hs-desk{display:none}.hs-mob{display:block}
 .hs-shade{background:linear-gradient(180deg,rgba(0,0,0,.4) 0%,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 45%,rgba(0,0,0,.72) 100%)}
 .hs-content{align-items:center;text-align:center;padding:0 18px 84px}
 .hs-tag{font-size:2.6rem}
 .hs-ctas{justify-content:center;margin-top:1.4rem}
 .hs-foot{left:18px;right:18px;bottom:16px}
 .hs-dots button{width:11px}.hs-dots button::before{width:7px}
 .hs-scroll{display:none}
 .hs-trust{gap:8px 22px;font-size:11px}
 .hs-intro{padding:56px 20px 20px}
}
@media (prefers-reduced-motion:reduce){.hs-slide,.hs-text,.hs-img{transition:none}.hs-img{transform:none}}
`;

export default function HeroSlider({ slides, ctas, trust, intro, interval = 5000 }) {
  const [desk, setDesk] = useState(true);
  const [i, setI] = useState(0);

  // Phones show every slide; computers skip the tall (mobileOnly) photos.
  const visible = slides.map((_, k) => k).filter((k) => !(desk && slides[k].mobileOnly));

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(min-width: 769px)');
    const apply = () => {
      setDesk(mq.matches);
      // On phones start with the 2nd photo (the 1st is a wide shot with the couple low in the frame).
      setI(mq.matches ? 0 : Math.min(1, slides.length - 1));
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [slides.length]);

  useEffect(() => {
    if (visible.length < 2) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % visible.length), interval);
    return () => clearInterval(t);
  }, [visible.length, interval]);

  const cur = visible[Math.min(i, visible.length - 1)];
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <>
      <section className="hs">
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        {slides.map((sl, k) => (
          <div key={sl.src} className={`hs-slide${sl.mobileOnly ? ' mob-only' : ''}${k === cur ? ' on' : ''}`} aria-hidden={k !== cur}>
            {!sl.mobileOnly && (
              <div className="hs-img hs-desk">
                <Image src={sl.src} alt={sl.alt} fill priority={k === 0} sizes="100vw" quality={85} style={{ objectFit: 'cover', objectPosition: sl.pos || 'center' }} />
              </div>
            )}
            <div className="hs-img hs-mob">
              <Image src={sl.mobile || sl.src} alt={sl.alt} fill priority={k === 1} sizes="100vw" quality={85} style={{ objectFit: 'cover', objectPosition: sl.mobilePos || 'center' }} />
            </div>
          </div>
        ))}
        <div className="hs-shade" />
        <div className="hs-content">
          <div className="hs-texts">
            {slides.map((sl, k) => (
              <div key={sl.keyword} className={`hs-text${sl.mobileOnly ? ' mob-only' : ''}${k === cur ? ' on' : ''}`}>
                {k === 0 ? <h1 className="hs-key">{sl.keyword}</h1> : <p className="hs-key">{sl.keyword}</p>}
                <p className="hs-tag">{sl.tagline}</p>
              </div>
            ))}
          </div>
          {ctas && <div className="hs-ctas">{ctas}</div>}
        </div>
        <div className="hs-foot">
          <span className="hs-count">{pad(Math.min(i, visible.length - 1) + 1)} / {pad(visible.length)}</span>
          {visible.length > 1 && (
            <div className="hs-dots">
              {visible.map((k, n) => (
                <button key={slides[k].src} type="button" aria-label={`Show photo ${n + 1}`} className={k === cur ? 'on' : ''} onClick={() => setI(n)} />
              ))}
            </div>
          )}
          <span className="hs-scroll">SCROLL</span>
        </div>
      </section>
      {trust && <ul className="hs-trust">{trust}</ul>}
      {intro && (
        <section className="hs-intro">
          {intro.eyebrow && <p className="hs-eyebrow">{intro.eyebrow}</p>}
          {intro.title && <h2>{intro.title}</h2>}
          {intro.lead && <p className="hs-lead">{intro.lead}</p>}
        </section>
      )}
    </>
  );
}
