'use client';

import { useEffect, useRef, useState } from 'react';

// Couple showreel: plays muted when it scrolls into view, with a button to turn the sound on.
export default function CoupleFilm({ src, srcMobile, poster, label }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    // Smaller file on phones and tablets
    v.src = window.matchMedia('(max-width: 900px)').matches && srcMobile ? srcMobile : src;
    v.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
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
  }, [src, srcMobile]);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    }
  };

  return (
    <div className="cf-wrap">
      <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={label} />
      <button type="button" className="cf-sound" onClick={toggleSound} aria-pressed={!muted}>
        {muted ? '🔇 Tap for sound' : '🔊 Sound on'}
      </button>
    </div>
  );
}
