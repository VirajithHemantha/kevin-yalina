import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ORN, type OrnName } from "@/lib/ornaments";

/** A decorative cut-out image. */
export function Orn({
  name,
  className = "",
  sizes = "300px",
  priority,
  style,
}: {
  name: OrnName;
  className?: string;
  sizes?: string;
  priority?: boolean;
  style?: CSSProperties;
}) {
  const o = ORN[name];
  return (
    <Image
      src={o.src}
      width={o.w}
      height={o.h}
      alt=""
      aria-hidden="true"
      className={`orn ${className}`}
      sizes={sizes}
      priority={priority}
      style={style}
      draggable={false}
    />
  );
}

/** A frame image with content (text or a photo) placed inside its velvet area. */
export function Framed({
  name,
  className = "",
  sizes = "400px",
  children,
  pad = 0,
}: {
  name: OrnName;
  className?: string;
  sizes?: string;
  children: ReactNode;
  /** extra inset (percentage points) beyond the measured velvet area */
  pad?: number;
}) {
  const o = ORN[name];
  const i = "inner" in o && o.inner ? o.inner : { top: 0, right: 0, bottom: 0, left: 0 };
  return (
    <div className={`framed ${className}`} style={{ aspectRatio: `${o.w} / ${o.h}` }}>
      <Image src={o.src} fill alt="" aria-hidden="true" sizes={sizes} className="framed-img" draggable={false} />
      <div
        className="framed-inner"
        style={{
          top: `${i.top + pad}%`,
          right: `${i.right + pad}%`,
          bottom: `${i.bottom + pad}%`,
          left: `${i.left + pad}%`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Section heading: eyebrow text + title on the silver plaque. */
export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="sec-title reveal">
      <p className="eyebrow">{eyebrow}</p>
      <Framed name="plaque" className="plaque" sizes="360px">
        <h3 className="script">{title}</h3>
      </Framed>
    </header>
  );
}

/** Satin ribbon divider. */
export function RibbonDivider() {
  return (
    <div className="ribbon-divider reveal" aria-hidden="true">
      <Orn name="ribbon" sizes="(max-width: 600px) 90vw, 520px" />
    </div>
  );
}

/** Twinkling sparkles. Deterministic positions so server and client markup match. */
export function Sparkles({ count = 26 }: { count?: number }) {
  const items = Array.from({ length: count }, (_, i) => ({
    i,
    x: (i * 37.7 + 11) % 100,
    y: (i * 61.3 + 7) % 100,
    size: 6 + ((i * 13) % 10),
    delay: ((i * 0.37) % 4).toFixed(2),
    dur: (3 + ((i * 0.53) % 3)).toFixed(2),
  }));
  return (
    <div className="sparkles" aria-hidden="true">
      {items.map((s) => (
        <svg
          key={s.i}
          viewBox="0 0 20 20"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
          }}
        >
          <path d="M10 0 C11 7, 13 9, 20 10 C13 11, 11 13, 10 20 C9 13, 7 11, 0 10 C7 9, 9 7, 10 0 Z" />
        </svg>
      ))}
    </div>
  );
}

/** A butterfly that drifts around its anchor point. */
export function Butterfly({ ivory = false, className = "" }: { ivory?: boolean; className?: string }) {
  return (
    <div className={`butterfly ${className}`} aria-hidden="true">
      <Orn name={ivory ? "butterflyIvory" : "butterflyBlue"} sizes="120px" />
    </div>
  );
}
