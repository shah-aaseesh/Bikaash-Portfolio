import Image from "next/image";

/** A taped instant photo with a handwritten caption. Rotation sits on the inner card so reveal transforms still work. */
export default function Polaroid({
  src,
  caption,
  rot = -3,
  sizes = "240px",
  className = "",
  style,
  ch,
  position,
}: {
  src: string;
  caption?: string;
  rot?: number;
  sizes?: string;
  className?: string;
  style?: React.CSSProperties;
  ch?: number;
  position?: string;
}) {
  return (
    <figure className={`polaroid ${className}`} style={style} data-ch={ch}>
      <div className="pc" style={{ transform: `rotate(${rot}deg)` }}>
        <span className="tape" aria-hidden="true" />
        <div className="pimg">
          <Image src={src} alt={caption ?? ""} fill sizes={sizes} style={position ? { objectPosition: position } : undefined} />
        </div>
        {caption && <figcaption>{caption}</figcaption>}
      </div>
    </figure>
  );
}
