'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// Newborn page: photo-strip hero + Christmas & New Year offer + gentle snow.
// To switch the festive parts on or off, change SEASON_ON in components/season.js.
export { SEASON_ON } from './season';

const CSS = `
.nbx-bar{position:relative;display:block;background:linear-gradient(90deg,#6e1a1a,#a3302a 50%,#6e1a1a);color:#fff;text-align:center;padding:12px 56px;font-size:15px;letter-spacing:.02em;line-height:1.5;text-decoration:none;overflow:hidden}
.nbx-bar .t{font-family:var(--serif);font-style:italic;font-weight:600;font-size:1.25rem;background:linear-gradient(90deg,#f6dca8 0%,#fff6de 40%,#f6dca8 60%,#e0b468 100%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:nbxShine 3.5s linear infinite}
.nbx-bar .c{display:inline-block;margin-left:12px;font-weight:600;border-bottom:1px solid #f6dca8;color:#fff}
.nbx-bar:before,.nbx-bar:after{content:'❄';position:absolute;top:50%;transform:translateY(-50%);font-size:20px;opacity:.7;animation:nbxSpin 8s linear infinite}
.nbx-bar:before{left:18px}.nbx-bar:after{right:18px}
.nbx-lights{position:absolute;left:0;right:0;bottom:0;height:12px;display:flex;justify-content:space-around;pointer-events:none}
.nbx-lights:before{content:'';position:absolute;left:0;right:0;top:2px;height:1px;background:rgba(255,255,255,.35)}
.nbx-lights i{width:7px;height:9px;border-radius:50% 50% 45% 45%;margin-top:2px;animation:nbxTw 1.6s ease-in-out infinite alternate}
.nbx-lights i:nth-child(4n+1){background:#ffd35a;box-shadow:0 0 8px #ffd35a}
.nbx-lights i:nth-child(4n+2){background:#7fe3a2;box-shadow:0 0 8px #7fe3a2;animation-delay:.4s}
.nbx-lights i:nth-child(4n+3){background:#fff;box-shadow:0 0 8px #fff;animation-delay:.8s}
.nbx-lights i:nth-child(4n){background:#ff8a7a;box-shadow:0 0 8px #ff8a7a;animation-delay:1.2s}
.nbx-badge{display:flex;width:fit-content;max-width:100%;margin-left:auto;margin-right:auto;justify-content:center;flex-wrap:wrap;text-align:center;align-items:center;gap:10px;background:#a3302a;color:#fff;text-decoration:none;font-weight:600;font-size:14px;letter-spacing:.04em;padding:9px 18px;border-radius:999px;margin-bottom:16px;box-shadow:0 0 0 0 rgba(163,48,42,.45);animation:nbxPulse 2.4s ease-out infinite}
.nbx-badge span{color:#f6dca8}
@keyframes nbxShine{to{background-position:-200% 0}}
@keyframes nbxSpin{to{transform:translateY(-50%) rotate(360deg)}}
@keyframes nbxTw{from{opacity:.35;transform:scale(.85)}to{opacity:1;transform:scale(1.1)}}
@keyframes nbxPulse{0%{box-shadow:0 0 0 0 rgba(163,48,42,.45)}70%{box-shadow:0 0 0 14px rgba(163,48,42,0)}100%{box-shadow:0 0 0 0 rgba(163,48,42,0)}}
@media(prefers-reduced-motion:reduce){.nbx-bar .t,.nbx-bar:before,.nbx-bar:after,.nbx-lights i,.nbx-badge{animation:none}.nbx-bar .t{color:#f6dca8}}
.nbx-strip{position:relative;background:#fff;padding:14px 0 0;overflow:hidden}
.nbx-track{display:flex;gap:14px;transition:transform 1.1s cubic-bezier(.6,.05,.3,1)}
.nbx-track figure{position:relative;flex:0 0 calc((100% - 28px)/3);margin:0;aspect-ratio:5/4;overflow:hidden}
.nbx-arrow{position:absolute;top:calc(14px + (100vw - 28px)/3*.4);transform:translateY(-50%);z-index:2;width:46px;height:46px;border:0;background:transparent;color:#fff;font-size:46px;line-height:1;cursor:pointer;text-shadow:0 2px 10px rgba(0,0,0,.35)}
.nbx-arrow.l{left:22px}.nbx-arrow.r{right:22px}
.nbx-intro{position:relative;max-width:1100px;margin:-70px auto 0;background:var(--cream);text-align:center;padding:48px 56px 44px;border-radius:6px;box-shadow:0 30px 60px -40px rgba(59,35,26,.45)}
.nbx-intro p{margin-left:auto;margin-right:auto}
.nbx-intro ul{display:inline-grid;text-align:left}
.nbx-intro .nbx-row{justify-content:center}
.nbx-intro .nbx-home{max-width:640px;margin:0 auto 1.4rem;text-align:left}
.nbx-intro .nbx-cta{justify-content:center}
.nbx-snow{position:fixed;inset:0;pointer-events:none;z-index:40}
@media(max-width:860px){
 .nbx-track figure{flex:0 0 100%}
 .nbx-arrow{top:calc(14px + 100vw*.4)}
 .nbx-bar{padding:10px 36px;font-size:13px}.nbx-bar .t{font-size:1.05rem}.nbx-bar .c{display:block;margin:2px 0 0;border:0;text-decoration:underline}
 .nbx-badge{font-size:12.5px;padding:8px 14px}
 .nbx-intro{margin:-36px 12px 0;padding:30px 18px 30px}
}
`;

export function SeasonalStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}

export function XmasBar({ href }) {
  return (
    <a className="nbx-bar" href={href} target="_blank" rel="noopener noreferrer">
      <span className="t">Christmas &amp; New Year Offer Now On!</span>
      <span className="c">Message us on WhatsApp for details</span>
    </a>
  );
}

export function PhotoStrip({ images, interval = 4500 }) {
  const [i, setI] = useState(0);
  const [per, setPer] = useState(3);
  const trackRef = useRef(null);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)');
    const f = () => setPer(mq.matches ? 1 : 3);
    f();
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);
  const max = Math.max(0, images.length - per);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((x) => (x >= max ? 0 : x + 1)), interval);
    return () => clearInterval(t);
  }, [max, interval]);
  const [w, setW] = useState(0);
  useEffect(() => {
    const m = () => { const el = trackRef.current?.children[0]; if (el) setW(el.getBoundingClientRect().width + 14); };
    m();
    window.addEventListener('resize', m);
    return () => window.removeEventListener('resize', m);
  }, [per]);
  const k = Math.min(i, max);
  return (
    <div className="nbx-strip">
      <div className="nbx-track" ref={trackRef} style={{ transform: `translateX(${-k * w}px)` }}>
        {images.map((im, n) => (
          <figure key={im.src}>
            <Image src={im.src} alt={im.alt} fill priority={n < 3} sizes="(max-width: 860px) 100vw, 34vw" quality={90} style={{ objectFit: 'cover', objectPosition: im.pos || 'center' }} />
          </figure>
        ))}
      </div>
      <button type="button" className="nbx-arrow l" aria-label="Previous photo" onClick={() => setI(k <= 0 ? max : k - 1)}>‹</button>
      <button type="button" className="nbx-arrow r" aria-label="Next photo" onClick={() => setI(k >= max ? 0 : k + 1)}>›</button>
    </div>
  );
}

export function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const c = ref.current; const x = c.getContext('2d'); let W; let H; let raf;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rs = () => { W = window.innerWidth; H = window.innerHeight; c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px'; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    rs(); window.addEventListener('resize', rs);
    const N = W < 700 ? 34 : 64;
    const mk = () => ({ x: Math.random() * W, y: Math.random() * H, r: 1.2 + Math.random() * 2.4, s: 0.35 + Math.random() * 0.8, d: Math.random() * 6.28, a: Math.random() * 6.28, star: Math.random() < 0.3, z: 10 + Math.random() * 10 });
    const f = Array.from({ length: N }, mk);
    const tick = () => {
      x.clearRect(0, 0, W, H);
      for (const o of f) {
        o.y += o.s; o.d += 0.01; o.a += 0.01; o.x += Math.sin(o.d) * 0.45;
        if (o.y > H + 20) { o.y = -20; o.x = Math.random() * W; }
        x.save();
        x.shadowColor = 'rgba(120,100,90,.45)'; x.shadowBlur = 3;
        if (o.star) {
          x.translate(o.x, o.y); x.rotate(o.a);
          x.font = `${o.z}px serif`; x.fillStyle = 'rgba(255,255,255,.95)'; x.textAlign = 'center'; x.textBaseline = 'middle';
          x.fillText('❄', 0, 0);
        } else {
          x.beginPath(); x.arc(o.x, o.y, o.r, 0, 6.28); x.fillStyle = 'rgba(255,255,255,.92)'; x.fill();
        }
        x.restore();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', rs); };
  }, []);
  return <canvas ref={ref} className="nbx-snow" aria-hidden="true" />;
}

const GCSS = `
.nbg{background:#f5f0eb;padding:clamp(3rem,7vw,5.5rem) clamp(.75rem,3vw,2.5rem) clamp(3.5rem,7vw,6rem)}
.nbg h2{font-family:var(--serif);font-weight:400;font-size:clamp(1.9rem,3.4vw,3rem);line-height:1.2;text-align:center;max-width:1150px;margin:0 auto clamp(2rem,4vw,3.5rem);color:#5b4b44}
.nbg-row{display:grid;gap:clamp(10px,1.7vw,24px);max-width:1480px;margin:0 auto clamp(10px,1.7vw,24px)}
.nbg-row.r3{grid-template-columns:repeat(3,1fr)}
.nbg-row.r2{grid-template-columns:repeat(2,1fr)}
.nbg figure{position:relative;margin:0;overflow:hidden;background:#ece3da}
.nbg .r3 figure{aspect-ratio:4/5}
.nbg .r2 figure{aspect-ratio:5/4}
.nbg-row.rm{grid-template-columns:.8fr 1.25fr .8fr}
.nbg-row.rlp{grid-template-columns:1.25fr .8fr}
.nbg .rlp figure:first-child{aspect-ratio:5/4}
.nbg .rlp figure:last-child{aspect-ratio:4/5}
.nbg .rm figure{aspect-ratio:4/5}
.nbg .rm figure:nth-child(2){aspect-ratio:5/4}
.nbg img{transition:transform 1.2s ease}
.nbg figure:hover img{transform:scale(1.03)}
@media(max-width:700px){.nbg .r3{grid-template-columns:repeat(2,1fr)}.nbg .r3 figure:first-child{grid-column:span 2}.nbg .r2{grid-template-columns:1fr}.nbg .rm{grid-template-columns:repeat(2,1fr)}.nbg .rm figure:nth-child(2){grid-column:span 2;order:-1}.nbg .rlp{grid-template-columns:1fr}}
`;

// Editorial gallery: rows of 3 tall photos, then 2 wide photos, repeating.
export function NewbornGallery({ title, photos, pattern = [3, 2] }) {
  const rows = [];
  let i = 0; let p = 0;
  while (i < photos.length) { const t = pattern[p % pattern.length]; const n = Math.min(t === 'm' ? 3 : t === 'lp' ? 2 : t, photos.length - i); const r = photos.slice(i, i + n); r.mix = t === 'm' && n === 3; r.lp = t === 'lp' && n === 2; rows.push(r); i += n; p += 1; }
  return (
    <section className="nbg" aria-label="Newborn photography gallery">
      <style dangerouslySetInnerHTML={{ __html: GCSS }} />
      <h2>{title}</h2>
      {rows.map((row, r) => (
        <div key={r} className={`nbg-row ${row.mix ? 'rm' : row.lp ? 'rlp' : row.length === 3 ? 'r3' : 'r2'}`}>
          {row.map((ph) => (
            <figure key={ph.src}>
              <Image src={ph.src} alt={ph.alt} fill sizes={row.mix ? '(max-width: 700px) 100vw, 45vw' : row.length === 3 ? '(max-width: 700px) 50vw, 33vw' : '(max-width: 700px) 100vw, 50vw'} quality={90} style={{ objectFit: 'cover', objectPosition: ph.pos || 'center' }} />
            </figure>
          ))}
        </div>
      ))}
    </section>
  );
}


const PCSS = `
.nbp{background:#fff;padding:clamp(3rem,7vw,5.5rem) clamp(.75rem,3vw,2.5rem)}
.nbp-head{text-align:center;max-width:760px;margin:0 auto clamp(2rem,4vw,3rem)}
.nbp-eyebrow{font-family:var(--font-script),cursive;font-size:clamp(2.6rem,4vw,3.4rem);line-height:1;color:var(--accent)}
.nbp-head h2{font-family:var(--serif);font-weight:600;font-size:clamp(2rem,4vw,3rem);margin:.6rem 0 .6rem;line-height:1.1}
.nbp-head p{color:var(--muted);line-height:1.7;margin:0}
.nbp-grid{max-width:1400px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(14px,2vw,26px);align-items:stretch}
.nbp-card{position:relative;display:flex;flex-direction:column;border-radius:22px;padding:30px 22px 24px;border:1px solid #eadfd6;box-shadow:0 24px 50px -38px rgba(59,35,26,.5)}
.nbp-card.basic{background:linear-gradient(180deg,#f4ecea 0%,#fff 40%)}
.nbp-card.silver{background:linear-gradient(180deg,#e9eef5 0%,#fff 40%)}
.nbp-card.golden{background:linear-gradient(180deg,#f8efc8 0%,#fffdf5 42%);border-color:#ead9a2}
.nbp-name{font-family:var(--serif);font-style:italic;font-size:2rem;line-height:1;margin:0;color:var(--ink)}
.nbp-tag{font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin:.7rem 0 0;font-weight:600;line-height:1.5;min-height:3em}
.nbp-price{display:flex;align-items:baseline;gap:6px;margin:1.1rem 0 1.2rem;padding-bottom:1.1rem;border-bottom:1px dashed #e2d3c6}
.nbp-price strong{font-family:var(--serif);font-size:2.6rem;line-height:1;color:var(--accent-dark)}
.nbp-price span{font-size:.95rem;color:var(--muted);font-weight:600}
.nbp-list{list-style:none;padding:0;margin:0 0 1.6rem;display:grid;gap:.55rem;flex:1;align-content:start}
.nbp-list li{display:flex;gap:.6rem;align-items:flex-start;line-height:1.45;font-size:.95rem}
.nbp-list li:before{content:'';flex:0 0 18px;height:18px;margin-top:1px;border-radius:50%;background:var(--accent) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") center/11px no-repeat}
.nbp-btn{white-space:nowrap;display:flex;justify-content:center;align-items:center;gap:8px;background:var(--accent);color:#fff;text-decoration:none;padding:14px 20px;border-radius:999px;font-weight:600}
.nbp-card.golden .nbp-btn{background:#8a6a2c}
.nbp-card.diamond{background:linear-gradient(180deg,#e6eef0 0%,#f7fbfc 42%);border-color:#c9dade}
.nbp-card.diamond .nbp-btn{background:#3e5a63}
.nbp-card.diamond .nbp-price strong{color:#3e5a63}
.nbp-btn:hover{filter:brightness(.95)}
.nbp-note{text-align:center;color:var(--muted);font-size:.9rem;margin:clamp(1.4rem,3vw,2rem) auto 0;max-width:760px;line-height:1.6}
@media(max-width:1180px){.nbp-grid{grid-template-columns:repeat(2,1fr);max-width:900px}}
@media(max-width:700px){.nbp-grid{grid-template-columns:1fr;max-width:520px}.nbp-tag{min-height:0}}
`;

// Newborn packages (inclusions as on the BreathART package cards).
export function NewbornPackages({ packages, note, waNumber = '971526400679' }) {
  return (
    <section className="nbp" id="packages" aria-label="Newborn photoshoot packages">
      <style dangerouslySetInnerHTML={{ __html: PCSS }} />
      <div className="nbp-head">
        <span className="nbp-eyebrow">Newborn packages</span>
        <h2>Choose your package</h2>
        <p>Every package includes a calm, baby-safe session with our trained team, in our Dubai studio or at your home.</p>
      </div>
      <div className="nbp-grid">
        {packages.map((p) => (
          <article key={p.name} className={`nbp-card ${p.tone}`}>
            <h3 className="nbp-name">{p.name}</h3>
            <p className="nbp-tag">{p.tagline}</p>
            <div className="nbp-price"><strong>{p.price}</strong><span>AED</span></div>
            <ul className="nbp-list">
              {p.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
            <a
              className="nbp-btn"
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`Hi BreathArt! I'd like to book the ${p.name} newborn package (AED ${p.price}).`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book on WhatsApp
            </a>
          </article>
        ))}
      </div>
      {note && <p className="nbp-note">{note}</p>}
    </section>
  );
}


const FCSS = `
.nbf{position:relative;min-height:clamp(600px,calc(100vh - 120px),900px);padding:3.5rem 0 4.5rem;overflow:hidden;background:#d9d2cc;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center}
.nbf-slide{position:absolute;inset:0;margin:0;opacity:0;transition:opacity 1.8s ease}
.nbf-slide.on{opacity:1}
.nbf-mb{display:none}
@media(max-width:700px){.nbf-dk{display:none}.nbf-mb{display:block}}
.nbf-slide.on img{animation:nbfKen 9s ease-out forwards}
.nbf:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(40,28,22,.38) 0%,rgba(40,28,22,.22) 45%,rgba(40,28,22,.08) 75%),linear-gradient(180deg,rgba(30,20,16,.25) 0%,rgba(30,20,16,0) 30%,rgba(30,20,16,0) 70%,rgba(30,20,16,.3) 100%);pointer-events:none}
.nbf-in{position:relative;z-index:2;max-width:1100px;padding:0 1.2rem}
.nbf-badge{display:inline-flex;align-items:center;gap:9px;color:#fff;text-decoration:none;font-weight:600;font-size:12px;letter-spacing:.2em;text-transform:uppercase;border:1px solid rgba(255,255,255,.75);padding:9px 18px;margin-bottom:1.4rem;background:rgba(125,31,31,.55);backdrop-filter:blur(2px)}
.nbf-badge b{color:#f6dca8}
.nbf-eyebrow{display:block;font-weight:600;font-size:clamp(.8rem,1.3vw,1.05rem);letter-spacing:.32em;text-transform:uppercase;margin-bottom:.4rem;text-shadow:0 1px 10px rgba(0,0,0,.35)}
.nbf h1{font-family:var(--font-brush),cursive;font-weight:400;font-size:clamp(4rem,8.4vw,8.4rem);line-height:.98;margin:0;color:#fff;text-shadow:0 2px 24px rgba(0,0,0,.28)}
.nbf h1 span{display:block}
.nbf h1 span:nth-child(1){margin-right:1.4em}.nbf h1 span:nth-child(3){margin-left:1.2em}
.nbf-tag{font-family:var(--serif);font-style:italic;font-size:clamp(1.1rem,1.8vw,1.45rem);margin:1.1rem auto 1.6rem;text-shadow:0 1px 12px rgba(0,0,0,.4)}
.nbf-ctas{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.nbf-ctas a{display:inline-flex;align-items:center;gap:8px;padding:15px 28px;border-radius:999px;font-weight:600;text-decoration:none;letter-spacing:.02em}
.nbf-ctas .p{background:#fff;color:#4f3f38}
.nbf-ctas .g{border:1px solid rgba(255,255,255,.85);color:#fff;background:rgba(255,255,255,.08);backdrop-filter:blur(3px)}
.nbf-rate{margin-top:1.1rem;font-size:14px;text-shadow:0 1px 8px rgba(0,0,0,.4)}
.nbf-rate i{font-style:normal;color:#f3c35b;letter-spacing:2px;margin-right:6px}
.nbf-dots{position:absolute;z-index:3;bottom:26px;left:50%;transform:translateX(-50%);display:flex;gap:10px}
.nbf-dots button{width:28px;height:2px;border:0;padding:0;background:rgba(255,255,255,.5);cursor:pointer}
.nbf-dots button.on{background:#fff}
.nbf-down{position:absolute;z-index:3;bottom:46px;left:50%;transform:translateX(-50%);width:44px;height:22px;opacity:.9;animation:nbfBob 2.2s ease-in-out infinite}
@keyframes nbfKen{from{transform:scale(1.08)}to{transform:scale(1)}}
@keyframes nbfBob{50%{transform:translate(-50%,6px)}}
@media(prefers-reduced-motion:reduce){.nbf-slide.on img,.nbf-down{animation:none}}
.nbf-info{background:#f4efea;padding:clamp(2rem,4vw,3rem) clamp(1rem,3vw,2.5rem)}
.nbf-info-in{max-width:1320px;margin:0 auto;display:grid;grid-template-columns:1.2fr 1.3fr 1fr 1fr;gap:clamp(1rem,2.5vw,2rem);align-items:center}
.nbf-info-in > *{margin:0!important}
.nbf-lead{font-size:1rem;line-height:1.7;color:var(--muted)}
.nbf-info .nbf-price{display:flex;flex-direction:column;gap:12px;align-items:flex-start}
@media(max-width:1100px){.nbf-info-in{grid-template-columns:1fr 1fr}}
@media(max-width:700px){
 .nbf{height:auto;min-height:calc(100svh - 120px);padding:3rem 0 5rem}
 .nbf h1{font-size:clamp(3.2rem,15vw,4.6rem);line-height:1}
 .nbf h1 span:nth-child(1),.nbf h1 span:nth-child(3){margin:0}
 .nbf:after{background:rgba(40,28,22,.34)}
 .nbf-badge{letter-spacing:.06em;font-size:11px;padding:8px 12px;white-space:nowrap}
 .nbf-eyebrow{letter-spacing:.18em}
 .nbf-ctas a{width:100%;justify-content:center}
 .nbf-info-in{grid-template-columns:1fr;text-align:center}
 .nbf-info-in ul{justify-self:center;text-align:left}
 .nbf-info .nbf-price{align-items:center}
 .nbf-info .nbf-row{justify-content:center;flex-wrap:wrap}
 .nbf-info .nbf-home{text-align:left}
}
`;

// Full-screen newborn hero: 3 photos sliding (crossfade), script heading on top,
// and an info strip below.
export function FullHero({ images, badge, eyebrow, lines, tagline, ctas, rating, info, interval = 5500 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % images.length), interval);
    return () => clearInterval(t);
  }, [images.length, interval]);
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FCSS }} />
      <section className="nbf" aria-label="Newborn photography in Dubai">
        {images.map((im, k) => (
          <figure key={im.src} className={`nbf-slide${k === i ? ' on' : ''}`} aria-hidden={k !== i}>
            <Image src={im.src} alt={im.alt} fill priority={k === 0} sizes="100vw" quality={90} style={{ objectFit: 'cover', objectPosition: im.pos || 'center' }} className={im.msrc ? 'nbf-img nbf-dk' : 'nbf-img'} />
            {im.msrc && <Image src={im.msrc} alt="" fill sizes="100vw" quality={90} style={{ objectFit: 'cover', objectPosition: im.mpos || 'center' }} className="nbf-img nbf-mb" />}
          </figure>
        ))}
        <style dangerouslySetInnerHTML={{ __html: images.map((im, k) => (im.mpos ? `@media(max-width:700px){.nbf-slide:nth-of-type(${k + 1}) img{object-position:${im.mpos}!important}}` : '')).join('') }} />
        <div className="nbf-in">
          {badge}
          <span className="nbf-eyebrow">{eyebrow}</span>
          <h1>{lines.map((l, i) => <span key={l}>{l}{i < lines.length - 1 ? ' ' : ''}</span>)}</h1>
          <p className="nbf-tag">{tagline}</p>
          <div className="nbf-ctas">{ctas}</div>
          {rating && <div className="nbf-rate"><i aria-hidden="true">★★★★★</i>{rating}</div>}
        </div>
        <div className="nbf-dots">
          {images.map((im, k) => <button key={im.src} type="button" aria-label={`Show photo ${k + 1}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}
        </div>
      </section>
      {info && <div className="nbf-info"><div className="nbf-info-in">{info}</div></div>}
    </>
  );
}
