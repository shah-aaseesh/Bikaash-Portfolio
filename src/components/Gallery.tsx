"use client";

// Scrapbook gallery: taped instant photos with handwritten captions, filterable by project.
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import photos from "@/data/photos.json";
import { featuredPhotos, galleryCategories } from "@/data/content";
import { photoSrcSet, photoUrl } from "@/lib/photo";

type Photo = (typeof photos)[number];

const visible = photos;
const featured = featuredPhotos.map((src) => visible.find((p) => p.src === src)).filter(Boolean) as Photo[];
const ordered: Photo[] = [...featured, ...visible.filter((p) => !featuredPhotos.includes(p.src))];
const cats = Object.keys(galleryCategories).filter((c) => ordered.some((p) => p.category === c));

const PAGE = 12;
// gentle, repeatable tilt per photo
const tilt = (i: number) => [-2.4, 1.6, -1, 2.2, -1.8, 0.8, 2.6, -2.8, 1.2][i % 9];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [count, setCount] = useState(PAGE);
  const [index, setIndex] = useState<number | null>(null);

  const list = useMemo(() => (filter === "all" ? ordered : ordered.filter((p) => p.category === filter)), [filter]);
  const shown = list.slice(0, count);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index !== null ? list[index] : null;
  const label = (p: Photo) => galleryCategories[p.category] ?? "Events";

  return (
    <div className="scrapbook">
      <div className="gtabs" role="tablist" aria-label="Filter photos by project">
        {["all", ...cats].map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            className={`gtab ${filter === c ? "on" : ""}`}
            onClick={() => {
              setFilter(c);
              setCount(PAGE);
            }}
          >
            {c === "all" ? "everything" : galleryCategories[c]}
          </button>
        ))}
      </div>

      <div className="gwall" key={filter}>
          {shown.map((p, i) => (
            <motion.button
              key={p.src}
              className="gitem"
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % PAGE) * 0.04 }}
              aria-label={`Open photo: ${label(p)}`}
            >
              <span className="pc" style={{ transform: `rotate(${tilt(i)}deg)` }}>
                {i % 3 === 0 && <span className="tape" aria-hidden="true" />}
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized by scripts/import-photos.mjs */}
                <img
                  src={photoUrl(p.src, 480)}
                  srcSet={photoSrcSet(p.src)}
                  sizes="(min-width: 1100px) 270px, (min-width: 760px) 30vw, 46vw"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={p.width}
                  height={p.height}
                />
                <span className="gcap">{label(p)}</span>
              </span>
            </motion.button>
          ))}
      </div>

      {count < list.length && (
        <div className="gmore">
          <button className="btn2 ghost" onClick={() => setCount((c) => c + PAGE)}>
            Show more photos
            <svg className="arr" viewBox="0 0 24 17" aria-hidden="true"><path d="M1 8.5 C 8 7.5, 15 9.5, 22 8.5 M16 2.5 L22.5 8.5 L16 14.5" /></svg>
          </button>
        </div>
      )}

      <AnimatePresence>
        {current && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            onClick={close}
          >
            <motion.figure
              key={current.src}
              className="lb-card"
              initial={{ opacity: 0, y: 20, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: -1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoUrl(current.src, 1600)} srcSet={photoSrcSet(current.src)} sizes="92vw" alt={label(current)} />
              <figcaption>{label(current)}</figcaption>
            </motion.figure>
            <div className="lb-nav">
              <button onClick={(e) => { e.stopPropagation(); step(-1); }}>← prev</button>
              <span>{index! + 1} / {list.length}</span>
              <button onClick={(e) => { e.stopPropagation(); step(1); }}>next →</button>
            </div>
            <button className="lb-close" onClick={close}>close ×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
