"use client";

// Full-screen preloader: Bikash's name, with a terracotta underline that draws itself while the page loads.
// When loading is done the screen lifts away (or at once if the visitor scrolls). While it shows, <html> has
// the class "is-loading", which locks scrolling and holds the hero animations.
import { useEffect, useRef, useState } from "react";

const MIN_TIME = 1400; // ms: the line never finishes faster than this, so the drawing is seen
const HOLD = 500; // ms: pause on the finished name

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || gone) return;
    const html = document.documentElement;
    const line = el.querySelector<SVGPathElement>(".pl-line");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const imgs = [...document.images];
    const total = imgs.length + 1;
    let done = 0;
    let loaded = document.readyState === "complete";
    const tick = () => { done += 1; };
    imgs.forEach((i) => {
      if (i.complete) done += 1;
      else { i.addEventListener("load", tick, { once: true }); i.addEventListener("error", tick, { once: true }); }
    });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(tick);
    const onLoad = () => { loaded = true; };
    window.addEventListener("load", onLoad);

    const start = performance.now();
    let shown = 0, raf = 0, phase = "loading";
    let holdTimer = 0, leaveTimer = 0;
    const safety = window.setTimeout(() => finish(), 9000);
    const draw = (v: number) => { if (line) line.style.strokeDashoffset = String(1 - v); };

    const leave = () => {
      if (phase === "leaving" || phase === "finished") return;
      phase = "leaving";
      el.classList.add("leaving");
      html.classList.remove("is-loading");
      leaveTimer = window.setTimeout(finish, reduce ? 200 : 900);
    };
    const finish = () => {
      if (phase === "finished") return;
      phase = "finished";
      html.classList.remove("is-loading");
      if ("scrollRestoration" in history) history.scrollRestoration = "auto";
      cleanup();
      setGone(true);
    };
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / MIN_TIME);
      const target = loaded ? 1 : 0.92 * Math.min(1, done / total);
      shown += (Math.min(target, t) - shown) * 0.12;
      if (loaded && t >= 1 && shown > 0.995) shown = 1;
      draw(shown);
      if (shown < 1) raf = requestAnimationFrame(frame);
      else { phase = "drawn"; holdTimer = window.setTimeout(leave, HOLD); }
    };
    const intent = () => { if (phase === "drawn") leave(); };
    window.addEventListener("wheel", intent, { passive: true });
    window.addEventListener("touchmove", intent, { passive: true });
    const cleanup = () => {
      window.removeEventListener("wheel", intent);
      window.removeEventListener("touchmove", intent);
      window.removeEventListener("load", onLoad);
    };

    if (reduce) { draw(1); phase = "drawn"; holdTimer = window.setTimeout(leave, 300); }
    else raf = requestAnimationFrame(frame);

    return () => { cancelAnimationFrame(raf); clearTimeout(holdTimer); clearTimeout(leaveTimer); clearTimeout(safety); cleanup(); };
  }, [gone]);

  if (gone) return null;

  return (
    <div className="pl" ref={root} aria-hidden="true">
      <div className="pl-name">
        <span>Bikash Sah</span>
        <svg viewBox="0 0 400 24" preserveAspectRatio="none">
          <path className="pl-line" pathLength={1} d="M2 14 C 80 8, 160 18, 240 12 S 360 9, 398 13" />
        </svg>
      </div>
      <p className="pl-sub">youth · education · climate</p>
    </div>
  );
}
