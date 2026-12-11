"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { projects } from "@/data/content";

/** Numbered list; on desktop the hovered project's photo appears to the right. */
export default function ProjectList() {
  const [hover, setHover] = useState(0);
  const img = projects[hover].image;

  return (
    <div className="relative grid gap-10 lg:grid-cols-[1fr_minmax(17rem,24rem)]">
      <ol className="border-t border-line">
        {projects.map((p, i) => (
          <li
            key={p.title}
            onMouseEnter={() => setHover(i)}
            className={`group grid cursor-default grid-cols-[2.5rem_1fr] items-baseline gap-x-2 border-b border-line py-5 transition-opacity lg:grid-cols-[3rem_1fr] ${hover === i ? "" : "lg:opacity-45"}`}
          >
            <span className="font-display text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-display text-xl transition-transform duration-300 group-hover:translate-x-1 lg:text-2xl">{p.title}</h3>
            <p className="col-start-2 mt-1 text-sm text-muted">{p.partners}</p>
            {/* touch screens have no hover preview, so show the photo in the row */}
            {p.image && (
              <div className="relative col-start-2 mt-4 aspect-[16/10] w-full max-w-md overflow-hidden rounded-sm bg-line lg:hidden">
                <Image src={p.image} alt={p.title} fill sizes="(min-width: 640px) 28rem, 90vw" className="object-cover" />
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="relative hidden lg:block">
        <div className="sticky top-28 aspect-[4/3] overflow-hidden rounded-sm bg-line/60">
          <AnimatePresence mode="wait">
            {img ? (
              <motion.div
                key={img}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Image src={img} alt="" fill sizes="(min-width: 1024px) 24rem, 1px" className="object-cover" />
              </motion.div>
            ) : (
              <motion.p
                key={"t" + hover}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-end p-6 font-display text-2xl leading-tight text-muted"
              >
                {projects[hover].title}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
