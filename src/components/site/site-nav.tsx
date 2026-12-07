"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SECTION_LINKS } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * SiteNav — the header nav with a single bouncing dot.
 *
 * The dot rests beside the section you are currently reading. When the
 * scroll position crosses into another section, the dot is thrown to it in a
 * short arc: it stretches while airborne, squashes on landing, then settles.
 * Clicking a label scrolls to that section and flies the dot there directly.
 */

const SIZE = 6;
const GAP = 8;
const FLIGHT = 420;
const LAND = 170;
const ARC = 7;
const HEADER_OFFSET = 88;
const PIN_TIMEOUT = 2000;

const IDS = SECTION_LINKS.map((link) => link.href.split("#")[1] ?? "");

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Go = (index: number, event: MouseEvent) => void;

export function SiteNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState(-1);

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const goRef = useRef<Go>(() => {});

  useEffect(() => {
    const nav = navRef.current;
    const dot = dotRef.current;
    if (!nav || !dot) return;

    if (!isHome) {
      dot.style.opacity = "0";
      return;
    }

    const st = { x: 0, y: 0, raf: 0, shown: false };
    let current = -1;
    let pinned: { top: number; until: number } | null = null;

    const posOf = (index: number) => {
      const el = linkRefs.current[index];
      if (!el) return null;
      const nr = nav.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      return {
        x: r.left - nr.left - GAP - SIZE / 2,
        y: r.top - nr.top + r.height / 2,
      };
    };

    const place = (
      x: number,
      y: number,
      scaleX: number,
      scaleY: number,
      opacity: number,
    ) => {
      dot.style.transform = `translate(${(x - SIZE / 2).toFixed(2)}px, ${(
        y -
        SIZE / 2
      ).toFixed(2)}px) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      dot.style.opacity = String(opacity);
    };

    const hide = () => {
      cancelAnimationFrame(st.raf);
      st.raf = 0;
      st.shown = false;
      dot.style.opacity = "0";
    };

    const fly = (to: number, instant = false) => {
      const target = posOf(to);
      if (!target) return;
      cancelAnimationFrame(st.raf);

      // First appearance: start on the target instead of flying in from nowhere.
      const from = st.shown ? { x: st.x, y: st.y } : target;
      st.shown = true;

      if (instant || prefersReduced()) {
        st.x = target.x;
        st.y = target.y;
        place(target.x, target.y, 1, 1, 1);
        return;
      }

      const t0 = performance.now();
      const run = (now: number) => {
        const t = clamp((now - t0) / FLIGHT, 0, 1);
        const e = easeInOutCubic(t);
        const hop = Math.sin(Math.PI * t);
        const x = from.x + (target.x - from.x) * e;
        // Arc upward, stretched along the direction of travel.
        const y = from.y + (target.y - from.y) * e - ARC * hop;
        st.x = x;
        st.y = y;
        place(x, y, 1 - 0.15 * hop, 1 + 0.55 * hop, 1);
        if (t < 1) {
          st.raf = requestAnimationFrame(run);
          return;
        }
        const landedAt = now;
        const land = (frame: number) => {
          const q = clamp((frame - landedAt) / LAND, 0, 1);
          const k = (1 - q) * (1 - q) * Math.cos(q * Math.PI * 1.5) * 0.3;
          st.x = target.x;
          st.y = target.y;
          place(target.x, target.y, 1 + k, 1 - k, 1);
          if (q < 1) st.raf = requestAnimationFrame(land);
          else st.raf = 0;
        };
        st.raf = requestAnimationFrame(land);
      };
      st.raf = requestAnimationFrame(run);
    };

    const move = (index: number) => {
      if (index === current) return;
      current = index;
      setActive(index);
      if (index < 0) {
        hide();
        return;
      }
      fly(index, !st.shown);
    };

    const measure = () => {
      const y = window.scrollY + HEADER_OFFSET;
      let index = -1;
      for (let i = 0; i < IDS.length; i++) {
        const el = document.getElementById(IDS[i]);
        if (el && el.getBoundingClientRect().top + window.scrollY <= y) {
          index = i;
        }
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max - window.scrollY < 4) index = IDS.length - 1;
      move(index);
    };

    goRef.current = (index, event) => {
      const el = document.getElementById(IDS[index]);
      // Not on the home page, or the section is missing: let the Link navigate.
      if (!isHome || !el) return;
      event.preventDefault();
      move(index);
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      // Hold the dot on the clicked section until the smooth scroll arrives.
      pinned = { top, until: performance.now() + PIN_TIMEOUT };
      window.scrollTo({
        top,
        behavior: prefersReduced() ? "auto" : "smooth",
      });
      window.history.replaceState(null, "", `#${IDS[index]}`);
    };

    let queued = 0;
    const onScroll = () => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        if (pinned) {
          const arrived = Math.abs(window.scrollY - pinned.top) < 6;
          const expired = performance.now() > pinned.until;
          if (!arrived && !expired) return;
          pinned = null;
        }
        measure();
      });
    };

    const onResize = () => {
      cancelAnimationFrame(st.raf);
      st.raf = 0;
      if (current < 0) {
        hide();
        return;
      }
      const target = posOf(current);
      if (!target) return;
      st.x = target.x;
      st.y = target.y;
      st.shown = true;
      place(target.x, target.y, 1, 1, 1);
    };

    // Link offsets only exist after paint.
    const first = requestAnimationFrame(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(first);
      if (queued) cancelAnimationFrame(queued);
      cancelAnimationFrame(st.raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [isHome]);

  const shownActive = isHome ? active : -1;

  return (
    <nav
      ref={navRef}
      className="relative hidden items-center gap-7 md:flex"
      aria-label="Primary"
    >
      <span
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 block rounded-full bg-brand"
        style={{
          width: SIZE,
          height: SIZE,
          opacity: 0,
          transformOrigin: "50% 50%",
          willChange: "transform, opacity",
        }}
      />
      {SECTION_LINKS.map((link, index) => (
        <Link
          key={link.href}
          href={link.href}
          ref={(el) => {
            linkRefs.current[index] = el;
          }}
          aria-current={shownActive === index ? "true" : undefined}
          onClick={(event) => goRef.current(index, event)}
          className={cn(
            "text-sm font-medium transition-colors hover:text-slate-900",
            shownActive === index ? "text-slate-900" : "text-slate-600",
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
