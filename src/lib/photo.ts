// Photos are pre-made at these widths by scripts/import-photos.mjs (keep the two lists in sync).
export const PHOTO_WIDTHS = [480, 960, 1600] as const;

/** "/photos/x/name.webp" + 960 -> "/photos/x/name-960.webp" (smallest pre-made width that is at least `want`). */
export function photoUrl(src: string, want: number) {
  const w = PHOTO_WIDTHS.find((x) => x >= want) ?? PHOTO_WIDTHS[PHOTO_WIDTHS.length - 1];
  return src.replace(/\.webp$/, `-${w}.webp`);
}

/** srcset string for a plain <img> */
export const photoSrcSet = (src: string) => PHOTO_WIDTHS.map((w) => `${photoUrl(src, w)} ${w}w`).join(", ");
