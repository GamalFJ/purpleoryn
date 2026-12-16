"use client";

import { useEffect, useRef, useState } from "react";

// Ambient background loop for the home hero. The poster paints immediately;
// the video file is only requested after the page has loaded, so it never
// competes with the founder photo (LCP). Always plays, per owner preference.
export function HeroVideo({ webm, mp4, poster }: { webm?: string; mp4: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const start = () => setLoad(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    if (load) ref.current?.play().catch(() => {});
  }, [load]);

  return (
    <video
      ref={ref}
      aria-hidden="true"
      tabIndex={-1}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      poster={poster}
      className="absolute inset-0 -z-20 h-full w-full object-cover"
    >
      {load && webm && <source src={webm} type="video/webm" />}
      {load && <source src={mp4} type="video/mp4" />}
    </video>
  );
}
