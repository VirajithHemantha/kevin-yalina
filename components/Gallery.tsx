"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function Gallery({ images }: { images: string[] }) {
  const [idx, setIdx] = useState<number | null>(null);
  const n = images.length;
  const go = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, go]);

  return (
    <>
      <div className="grid">
        {images.map((src, i) => (
          <button key={src} className="reveal" onClick={() => setIdx(i)} aria-label={`Open photo ${i + 1}`}>
            <Image src={src} alt={`Gallery photo ${i + 1}`} width={800} height={800} sizes="(max-width: 600px) 50vw, 33vw" unoptimized={src.startsWith("http")} />
          </button>
        ))}
      </div>

      {idx !== null && (
        <div className="lightbox" onClick={(e) => e.target === e.currentTarget && setIdx(null)}>
          <button className="lb-close" aria-label="Close" onClick={() => setIdx(null)}>
            ×
          </button>
          <button className="lb-prev" aria-label="Previous" onClick={() => go(-1)}>
            ‹
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[idx]} alt={`Gallery photo ${idx + 1}`} />
          <button className="lb-next" aria-label="Next" onClick={() => go(1)}>
            ›
          </button>
        </div>
      )}
    </>
  );
}
