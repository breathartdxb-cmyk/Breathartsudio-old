'use client';

import { useEffect, useRef } from 'react';

export default function AutoplayVideo({ src, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }, []);
  return <video ref={ref} src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />;
}
