"use client";

import { useEffect, useRef, useState } from "react";

/** Horizontal photo track with big arrows + dots so guests can tell there are more pictures. */
export default function GalleryNav({ count, children }: { count: number; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const step = el.scrollWidth / Math.max(count, 1);
      const i = Math.min(count - 1, Math.max(0, Math.round(el.scrollLeft / step)));
      setIdx(i);
      if (el.scrollLeft > 8) setMoved(true);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [count]);

  const go = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    setMoved(true);
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="gal__wrap" data-moved={moved ? "1" : "0"}>
      <div className="gal__stage">
        <div className="gal__track" ref={track} tabIndex={0} aria-label="Photo gallery">
          {children}
        </div>
        {count > 1 && idx > 0 && (
          <button type="button" className="gal__arrow gal__arrow--l" aria-label="Previous photo" onClick={() => go(-1)}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
          </button>
        )}
        {count > 1 && idx < count - 1 && (
          <button type="button" className="gal__arrow gal__arrow--r" aria-label="Next photo" onClick={() => go(1)}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
          </button>
        )}
      </div>
      {count > 1 && (
        <div className="gal__dots" aria-hidden>
          {Array.from({ length: count }, (_, i) => (
            <i key={i} data-on={i === idx ? "1" : "0"} />
          ))}
        </div>
      )}
    </div>
  );
}
