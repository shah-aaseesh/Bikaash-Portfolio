"use client";

// Browser-only behaviour, attached to the static markup: the sideways journey and its self-drawing line,
// the phone stacking cards, the phone menu and reveal-on-scroll. Renders nothing.
// Same approach as the Atharv and 3CS sites.
import { useEffect } from "react";
import { CHAPTERS, CH_W } from "./journey/art";

const HOLD = 0.12; // first part of the scroll: chapter 1 holds still while its line draws

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
function lerpList(list: number[], c: number) {
  const i = Math.min(Math.floor(c), list.length - 2);
  return list[i] + (list[i + 1] - list[i]) * (c - i);
}
// Length along the path at which it first reaches x.
function lengthAtX(path: SVGPathElement, len: number, x: number) {
  let lo = 0, hi = len, prev = 0;
  for (let s = 0; s <= len; s += 40) {
    if (path.getPointAtLength(s).x >= x) { lo = prev; hi = s; break; }
    prev = s;
  }
  for (let i = 0; i < 20; i++) {
    const m = (lo + hi) / 2;
    if (path.getPointAtLength(m).x >= x) hi = m; else lo = m;
  }
  return hi;
}

export default function ClientEffects() {
  useEffect(() => {
    const journey = document.querySelector<HTMLElement>(".journey");
    const track = document.querySelector<HTMLElement>(".track");
    const lines = [...document.querySelectorAll<SVGPathElement>("path.ld")];
    const drift = document.querySelector<SVGGElement>(".drift");
    const pops = [...document.querySelectorAll<SVGGElement>(".track .pop")];
    const texts = [...document.querySelectorAll<HTMLElement>(".track .vt")];
    const nums = [...document.querySelectorAll<HTMLAnchorElement>(".num")];
    const cards = [...document.querySelectorAll<HTMLElement>(".mcard")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phoneQuery = window.matchMedia("(max-width: 760px)");
    const cardsQuery = window.matchMedia("(max-width: 1100px)"); // story shows as stacking cards

    const lens = lines.map((l) => {
      const len = l.getTotalLength();
      l.style.strokeDasharray = String(len + 1);
      return len;
    });
    const main = lines[lines.length - 1];
    const mainLen = lens[lens.length - 1] ?? 0;
    const DRAWN: number[] = [];
    if (main) for (let k = 0; k < CHAPTERS; k++) DRAWN.push(k === CHAPTERS - 1 ? 1 : lengthAtX(main, mainLen, (k + 1) * CH_W - 20) / mainLen);

    function updateCards() {
      cards.forEach((card, k) => {
        const next = cards[k + 1];
        const top = parseFloat(getComputedStyle(card).top) || 0;
        if (!card.classList.contains("in")) {
          const r = card.getBoundingClientRect();
          if ((r.top >= 0 && r.bottom <= window.innerHeight + 1) || r.top <= top + 2) card.classList.add("in");
        }
        let s = 1;
        if (next && !reduce) {
          const nt = next.getBoundingClientRect().top;
          s = 1 - 0.06 * clamp((window.innerHeight - nt) / (window.innerHeight - top - 14), 0, 1);
        }
        card.style.transform = s < 1 ? `scale(${s.toFixed(4)})` : "";
      });
    }

    function update() {
      if (!journey || !track) return;
      if (cardsQuery.matches) { updateCards(); return; }
      const rect = journey.getBoundingClientRect();
      const span = journey.offsetHeight - window.innerHeight;
      const p = clamp(-rect.top / span, 0, 1);
      const c = p < HOLD ? 0 : ((p - HOLD) / (1 - HOLD)) * (CHAPTERS - 1);
      const drawn = p < HOLD ? DRAWN[0] * (0.05 + (0.95 * p) / HOLD) : lerpList(DRAWN, c);
      const sw = track.offsetWidth / CHAPTERS;
      track.style.transform = `translateX(${(-c * sw).toFixed(1)}px)`;
      if (drift && !reduce) drift.style.transform = `translateX(${(8 - 16 * p).toFixed(1)}px)`;

      const off = reduce ? 0 : 1 - drawn;
      lines.forEach((l, i) => { l.style.strokeDashoffset = (off * (lens[i] + 1)).toFixed(1); });
      pops.forEach((g) => g.classList.toggle("in", c >= +(g.getAttribute("data-ch") ?? 0) - 0.7));
      texts.forEach((t, k) => t.querySelectorAll(".tx").forEach((el) => el.classList.toggle("in", c >= k - 0.6)));
      const active = Math.round(c);
      const inJourney = rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
      nums.forEach((n, k) => n.classList.toggle("on", k === active && inJourney));
    }

    const jump = nums.map((n, k) => {
      const fn = (e: Event) => {
        e.preventDefault();
        if (!journey) return;
        const span = journey.offsetHeight - window.innerHeight;
        window.scrollTo({ top: journey.offsetTop + span * (HOLD + ((1 - HOLD) * k) / (CHAPTERS - 1)), behavior: reduce ? "auto" : "smooth" });
      };
      n.addEventListener("click", fn);
      return fn;
    });

    let ticking = false;
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; update(); }); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    // Phone menu.
    const html = document.documentElement;
    const menuBtn = document.querySelector<HTMLButtonElement>(".menu-btn");
    const mnav = document.getElementById("mnav");
    const setMenu = (open: boolean) => {
      html.classList.toggle("menu-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      if (menuBtn) {
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        const label = menuBtn.querySelector(".mb-label");
        if (label) label.textContent = open ? "Close" : "Menu";
      }
    };
    const onMenu = () => setMenu(!html.classList.contains("menu-open"));
    const onNav = (e: Event) => { if ((e.target as HTMLElement).closest("a")) setMenu(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const onQuery = () => setMenu(false);
    menuBtn?.addEventListener("click", onMenu);
    mnav?.addEventListener("click", onNav);
    document.addEventListener("keydown", onKey);
    phoneQuery.addEventListener("change", onQuery);

    // Reveal sections and draw lines as they come into view.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.2 });
    document.querySelectorAll(".rv, .draw-on-view").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      nums.forEach((n, k) => n.removeEventListener("click", jump[k]));
      menuBtn?.removeEventListener("click", onMenu);
      mnav?.removeEventListener("click", onNav);
      document.removeEventListener("keydown", onKey);
      phoneQuery.removeEventListener("change", onQuery);
      io.disconnect();
    };
  }, []);

  return null;
}
