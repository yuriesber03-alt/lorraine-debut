"use client";

import { useEffect, useRef } from "react";

/** Top progress bar. Nothing else touches scroll, so scrolling stays smooth. */
export default function ScrollVars() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    /* --s: how much the painted arch is scaled vs the 390x780 phone it was designed on.
       The arch content is zoomed by this so text always stays inside the frame. */
    const probe = document.createElement("div");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "position:fixed;left:0;top:0;width:1px;height:100lvh;visibility:hidden;pointer-events:none";
    document.body.appendChild(probe);
    const fit = () => {
      const w = Math.min(document.documentElement.clientWidth, 520);
      const iw = Math.max(w, probe.offsetHeight * 0.558);
      document.documentElement.style.setProperty("--s", (iw / 435.2).toFixed(4));
    };
    fit();
    update();
    window.addEventListener("resize", fit);
    window.addEventListener("orientationchange", fit);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("resize", fit);
      window.removeEventListener("orientationchange", fit);
      probe.remove();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="progress" aria-hidden>
      <div ref={bar} className="progress__bar" />
    </div>
  );
}
