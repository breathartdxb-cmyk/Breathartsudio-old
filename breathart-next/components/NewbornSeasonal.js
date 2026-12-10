'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// Newborn page: photo-strip hero + Christmas & New Year offer + gentle snow.
// To switch the festive parts off after the season, set SEASON_ON to false.
export const SEASON_ON = true;

const CSS = `
.nbx-bar{position:relative;display:block;background:linear-gradient(90deg,#6e1a1a,#a3302a 50%,#6e1a1a);color:#fff;text-align:center;padding:12px 56px 18px;font-size:15px;letter-spacing:.02em;line-height:1.5;text-decoration:none;overflow:hidden}
.nbx-bar .t{font-family:var(--serif);font-style:italic;font-weight:600;font-size:1.25rem;background:linear-gradient(90deg,#f6dca8 0%,#fff6de 40%,#f6dca8 60%,#e0b468 100%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:nbxShine 3.5s linear infinite}
.nbx-bar .c{display:inline-block;margin-left:12px;font-weight:600;border-bottom:1px solid #f6dca8;color:#fff}
.nbx-bar:before,.nbx-bar:after{content:'❄';position:absolute;top:44%;transform:translateY(-50%);font-size:20px;opacity:.7;animation:nbxSpin 8s linear infinite}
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
 .nbx-bar{padding:10px 36px 16px;font-size:13px}.nbx-bar .t{font-size:1.05rem}.nbx-bar .c{display:block;margin:2px 0 0;border:0;text-decoration:underline}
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
      <span className="nbx-lights" aria-hidden="true">{Array.from({ length: 28 }, (_, k) => <i key={k} />)}</span>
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
.nbg img{transition:transform 1.2s ease}
.nbg figure:hover img{transform:scale(1.03)}
@media(max-width:700px){.nbg .r3{grid-template-columns:repeat(2,1fr)}.nbg .r3 figure:first-child{grid-column:span 2}.nbg .r2{grid-template-columns:1fr}}
`;

// Editorial gallery: rows of 3 tall photos, then 2 wide photos, repeating.
export function NewbornGallery({ title, photos, pattern = [3, 2] }) {
  const rows = [];
  let i = 0; let p = 0;
  while (i < photos.length) { const n = Math.min(pattern[p % pattern.length], photos.length - i); rows.push(photos.slice(i, i + n)); i += n; p += 1; }
  return (
    <section className="nbg" aria-label="Newborn photography gallery">
      <style dangerouslySetInnerHTML={{ __html: GCSS }} />
      <h2>{title}</h2>
      {rows.map((row, r) => (
        <div key={r} className={`nbg-row ${row.length === 3 ? 'r3' : 'r2'}`}>
          {row.map((ph) => (
            <figure key={ph.src}>
              <Image src={ph.src} alt={ph.alt} fill sizes={row.length === 3 ? '(max-width: 700px) 50vw, 33vw' : '(max-width: 700px) 100vw, 50vw'} quality={90} style={{ objectFit: 'cover', objectPosition: ph.pos || 'center' }} />
            </figure>
          ))}
        </div>
      ))}
    </section>
  );
}
