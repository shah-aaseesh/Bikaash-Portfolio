"use client";

// next/image loader for a fully static site: no resizing at request time (so Vercel Image Optimization is
// never used). Photos point at the nearest pre-made WebP width; anything else is served as is.
import { photoUrl } from "./photo";

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("/photos/")) return photoUrl(src, width);
  return src;
}
