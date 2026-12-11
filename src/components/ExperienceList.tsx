"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { experience } from "@/data/content";

/** Same language as the project list: numbered rows, the active one opens to show a short note. */
export default function ExperienceList() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <ol className="border-t border-line">
      {experience.map((r, i) => {
        const open = active === i;
        return (
          <li
            key={r.title + r.org}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(open ? null : i)}
            className={`grid cursor-default grid-cols-[2.5rem_1fr] gap-x-2 border-b border-line py-5 transition-opacity md:grid-cols-[3rem_1fr_auto] md:gap-x-8 ${
              active === null || open ? "" : "md:opacity-45"
            }`}
          >
            <span className="pt-1 font-display text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="font-display text-xl md:text-2xl">{r.title}</h3>
              <p className="mt-1 text-sm text-muted">{r.org}</p>
              <AnimatePresence initial={false}>
                {open && r.note && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-xl overflow-hidden leading-relaxed text-ink/75"
                  >
                    <span className="block pt-3">{r.note}</span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <p className="col-start-2 mt-2 text-sm text-muted tabular-nums md:col-start-3 md:mt-1.5 md:text-right">{r.period}</p>
          </li>
        );
      })}
    </ol>
  );
}
