"use client";

import { useEffect, useRef, useState } from "react";

/**
 * ScrollWake — a vertical page-scroll rail with a wake.
 *
 * Bars fill from the top (0%) to the bottom (100%). Scroll fast and every bar
 * the position sweeps past stretches sideways, then settles back. Floats just
 * left of the browser scrollbar, centred vertically, and never takes input.
 */

const BAR = 2; // bar thickness, px
const GAP = 3; // space between bars, px
const LENGTH = 18; // bar length at rest, px
const RISE = 1.4; // extra length at full energy
const MIN_SCROLLABLE = 240; // hide the rail when the page barely scrolls

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function ScrollWake({
  bars = 44,
  wake = 10,
}: {
  bars?: number;
  wake?: number;
}) {
  const n = Math.round(clamp(bars, 12, 80));
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const st = useRef({
    energy: new Float32Array(n),
    raf: 0,
    queued: 0,
    at: 0,
    lastY: 0,
    lastT: 0,
    alive: false,
  });

  const pitch = BAR + GAP;
  const trackH = (n - 1) * pitch + BAR;

  useEffect(() => {
    st.current.energy = new Float32Array(n);
  }, [n]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = st.current;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

    const decay = () => {
      if (s.raf) return;
      let prev = performance.now();
      const run = (now: number) => {
        const dt = Math.min(0.05, (now - prev) / 1000);
        prev = now;
        let alive = false;
        const fall = Math.exp(-dt * 6.5);
        for (let i = 0; i < s.energy.length; i++) {
          s.energy[i] *= fall;
          if (s.energy[i] < 0.002) s.energy[i] = 0;
          else alive = true;
          const el = els.current[i];
          if (el) {
            el.style.transform = s.energy[i]
              ? `scaleX(${(1 + s.energy[i] * RISE).toFixed(3)})`
              : "";
          }
        }
        s.raf = alive ? requestAnimationFrame(run) : 0;
      };
      s.raf = requestAnimationFrame(run);
    };

    const apply = () => {
      s.queued = 0;
      const y = window.scrollY;
      const max = maxScroll();
      const next = max > 0 ? clamp(y / max, 0, 1) : 0;

      setVisible(max > MIN_SCROLLABLE);
      setProgress(next);

      const now = performance.now();
      const dt = Math.max(0.008, (now - (s.lastT || now)) / 1000);
      const speed = Math.abs(y - s.lastY) / dt;
      s.lastY = y;
      s.lastT = now;

      const from = s.at;
      s.at = next;
      if (reduce) return;

      const a = Math.round(from * (n - 1));
      const b = Math.round(next * (n - 1));
      const push = (1 - Math.exp(-speed / 2500)) * (wake / 60);
      const lo = Math.min(a, b);
      const hi = Math.max(a, b);
      for (let i = lo; i <= hi; i++) s.energy[i] = Math.max(s.energy[i], push);
      decay();
    };

    const onScroll = () => {
      if (s.queued) return;
      s.queued = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (s.queued) cancelAnimationFrame(s.queued);
      if (s.raf) cancelAnimationFrame(s.raf);
      s.queued = 0;
      s.raf = 0;
    };
  }, [n, wake]);

  const lit = Math.round(progress * (n - 1));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-1/2 right-[7px] z-40 hidden -translate-y-1/2 sm:block"
      style={{
        width: LENGTH,
        height: trackH,
        opacity: visible ? 1 : 0,
        transition: "opacity 180ms linear",
      }}
    >
      {Array.from({ length: n }, (_, i) => {
        const on = i <= lit;
        return (
          <span
            key={i}
            ref={(el) => {
              els.current[i] = el;
            }}
            style={{
              position: "absolute",
              top: i * pitch,
              right: 0,
              width: LENGTH,
              height: BAR,
              borderRadius: BAR,
              background: on ? "#0f172a" : "rgba(15, 23, 42, 0.16)",
              transformOrigin: "100% 50%",
              transition: "background-color 120ms linear",
            }}
          />
        );
      })}
    </div>
  );
}
