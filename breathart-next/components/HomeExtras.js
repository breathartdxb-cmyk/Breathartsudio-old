'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// Home page extras: Google rating chip, pay-later chip, and the couple + corporate showreels.

export function GoogleG({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/search/?api=1&query=BreathART+Photography+Studio+Al+Qusais+Dubai';

const CSS = `
.hx-trust{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:22px}
.hx-chip{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;background:rgba(255,255,255,.94);color:#2a1d18;border-radius:999px;padding:5px 14px 5px 6px;font-size:12.5px;font-weight:600;letter-spacing:.02em;text-decoration:none;box-shadow:0 8px 24px -12px rgba(0,0,0,.5)}
.hx-chip .g{display:inline-flex;width:24px;height:24px;border-radius:50%;background:#fff;align-items:center;justify-content:center;box-shadow:0 0 0 1px #eee}
.hx-chip strong{font-size:14px}
.hx-chip .st{color:#f4b400;letter-spacing:1px;font-size:11.5px}
.hx-chip .mu{font-weight:500;color:#6b5a52}
.hx-chip img{height:34px;width:auto;margin:-8px -6px}
strong.hx-statg{display:flex!important;align-items:center;justify-content:center;gap:10px}
.hx-films{background:#1d1512;color:#efe6dd;padding:clamp(3.5rem,8vw,6.5rem) clamp(1rem,4vw,3rem)}
.hx-films .hd{text-align:center;max-width:720px;margin:0 auto clamp(2rem,4vw,3rem)}
.hx-films .eb{font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:#c9a46a;margin:0 0 12px}
.hx-films h2{font-family:var(--font-playfair),Georgia,serif;font-weight:400;font-size:clamp(2rem,3.6vw,3rem);margin:0 0 12px;color:#fff}
.hx-films .hd p{margin:0;color:#bcaea4;line-height:1.7}
.hx-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,2vw,28px);max-width:1280px;margin:0 auto}
.hx-film{margin:0}
.hx-vid{position:relative;aspect-ratio:16/9;background:#000;overflow:hidden;border-radius:4px;box-shadow:0 30px 60px -30px rgba(0,0,0,.8)}
.hx-vid video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hx-snd{position:absolute;right:12px;bottom:12px;border:0;border-radius:999px;background:rgba(0,0,0,.6);color:#fff;font-size:12.5px;padding:7px 13px;cursor:pointer;backdrop-filter:blur(4px)}
.hx-film figcaption{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:16px 2px 0}
.hx-film figcaption b{font-family:var(--font-playfair),Georgia,serif;font-weight:400;font-size:1.45rem;color:#fff}
.hx-film figcaption a{color:#c9a46a;text-decoration:none;font-size:13px;letter-spacing:.08em;white-space:nowrap;border-bottom:1px solid rgba(201,164,106,.5)}
.hx-rate{display:inline-flex;align-items:center;gap:9px;background:#fff;border:1px solid #eadfd3;border-radius:999px;padding:5px 14px 5px 6px;margin-top:10px;text-decoration:none;color:#2a1d18;font-size:13px;font-weight:600;white-space:nowrap;box-shadow:0 6px 18px -12px rgba(59,35,26,.45);transition:transform .25s}
.hx-rate:hover{transform:translateY(-1px)}
.hx-rate .g{display:inline-flex;width:26px;height:26px;border-radius:50%;align-items:center;justify-content:center;background:#fff;box-shadow:0 0 0 1px #eee}
.hx-rate strong{font-size:15px}
.hx-rate .st{color:#f4b400;font-size:12px;letter-spacing:1px}
.hx-rate .sep{width:1px;height:14px;background:#e3d7ca}
.hx-rate .mu{font-weight:500;color:#6b5a52}
@media(max-width:800px){.hx-grid{grid-template-columns:1fr}.hx-chip{font-size:12px;padding:6px 12px 6px 8px}.hx-chip img{height:34px;margin:-8px -6px}}
`;

export function HomeExtrasStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}

export function TrustChips({ payLater = true }) {
  return (
    <div className="hx-trust">
      <a className="hx-chip" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" aria-label="Rated 4.9 on Google, see our reviews">
        <span className="g"><GoogleG size={15} /></span>
        <strong>4.9</strong>
        <span className="st">★★★★★</span>
        <span className="mu">Google rating</span>
      </a>
      {payLater && (
        <span className="hx-chip">
          <span className="mu">We accept</span>
          <Image src="/assets/logo/tabby-logo.svg" alt="Tabby" width={63} height={36} style={{ width: 'auto' }} />
          <Image src="/assets/logo/tamara-logo.webp" alt="Tamara" width={63} height={36} style={{ width: 'auto' }} />
        </span>
      )}
    </div>
  );
}

export function GoogleRateBadge() {
  return (
    <a className="hx-rate" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
      <span className="g"><GoogleG size={16} /></span>
      <strong>4.9</strong>
      <span className="st">★★★★★</span>
      <span className="sep" />
      <span className="mu">Google reviews</span>
    </a>
  );
}

function Film({ src, poster, label }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    v.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = src;
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (!v.src) v.src = src;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    }
  };
  return (
    <div className="hx-vid">
      <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={label} />
      <button type="button" className="hx-snd" onClick={toggle} aria-pressed={!muted}>
        {muted ? '🔇 Tap for sound' : '🔊 Sound on'}
      </button>
    </div>
  );
}

export function HomeFilms({ films }) {
  return (
    <section className="hx-films" id="films">
      <div className="hd">
        <p className="eb">Showreels</p>
        <h2>Watch our films</h2>
        <p>Couple shoots across Dubai and corporate events across the UAE, filmed and edited by our team.</p>
      </div>
      <div className="hx-grid">
        {films.map((f) => (
          <figure key={f.src} className="hx-film">
            <Film src={f.src} poster={f.poster} label={f.label} />
            <figcaption>
              <b>{f.title}</b>
              <a href={f.href}>{f.linkLabel} →</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

// FAQ: on phones, start with every answer closed so the list stays short (tap a question to open it).
export function FaqCollapse() {
  useEffect(() => {
    if (!window.matchMedia('(max-width: 700px)').matches) return;
    document.querySelectorAll('#faq details[open]').forEach((d) => d.removeAttribute('open'));
  }, []);
  return null;
}
