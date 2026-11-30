"use client";

import { useEffect, useState } from "react";

function pickImage(start: HTMLElement): string | null {
  const body = start.closest(".panel__body");
  if (!body) return null;
  let el: HTMLElement | null = start;
  while (el) {
    if (el.closest(".venue__qr")) return null;
    if (el instanceof HTMLImageElement) return el.currentSrc || el.src;
    const m = getComputedStyle(el).backgroundImage.match(/url\(["']?(.*?)["']?\)/);
    if (m && m[1]) return m[1];
    if (el === body) break;
    el = el.parentElement;
  }
  return null;
}

export default function ImageZoom() {
  const [src, setSrc] = useState<string | null>(null);
  const [big, setBig] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target;
      if (!(t instanceof HTMLElement)) return;
      const s = pickImage(t);
      if (s) {
        setBig(false);
        setSrc(s);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!src) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSrc(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [src]);

  if (!src) return null;

  return (
    <div
      onClick={() => setSrc(null)}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "rgba(25,12,6,0.92)",
        overflow: "auto",
        display: "flex",
        alignItems: big ? "flex-start" : "center",
        justifyContent: big ? "flex-start" : "center",
        padding: 12,
        WebkitOverflowScrolling: "touch",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Enlarged view"
        onClick={(e) => {
          e.stopPropagation();
          setBig((b) => !b);
        }}
        style={{
          width: big ? "230vw" : "100%",
          maxWidth: big ? "none" : 900,
          height: "auto",
          flex: "none",
          borderRadius: 12,
          cursor: big ? "zoom-out" : "zoom-in",
          boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
        }}
      />
      <button
        aria-label="Close"
        onClick={() => setSrc(null)}
        style={{
          position: "fixed",
          top: 14,
          right: 14,
          width: 44,
          height: 44,
          borderRadius: 22,
          border: "none",
          background: "rgba(255,255,255,0.92)",
          color: "#4a2c1a",
          fontSize: 26,
          lineHeight: "44px",
          cursor: "pointer",
        }}
      >
        ×
      </button>
    </div>
  );
}