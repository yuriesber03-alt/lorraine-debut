"use client";

import { useEffect, useRef, useState } from "react";
import { Butterfly, Chandelier, Cluster, type Anchor } from "./Art";
import { usePhase } from "@/lib/hooks";
import { useArt } from "./ArtContext";

export type Tone = "velvet" | "rose" | "noir";

type Props = {
  id?: string;
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
  clusters?: Anchor[];
  butterflies?: number;
  chandelier?: boolean;
  drapes?: boolean;
  /** use deep-rose roses instead of blush */
  rouge?: boolean;
  /** hold the entrance until the envelope has finished opening (first panel only) */
  live?: boolean;
};

/** A full-width scene: velvet backdrop, curtains, bokeh, roses, butterflies. Reveals itself on scroll. */
export default function Panel({
  id,
  tone = "velvet",
  children,
  className = "",
  clusters = ["tl", "br"],
  butterflies = 1,
  chandelier = false,
  drapes = true,
  rouge = false,
  live = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [vis, setVis] = useState(false);
  const phase = usePhase();
  const art = useArt();
  const bg = (id && art[`panel-${id}`]) || (id === "top" ? art.panel : art["section-bg"] || art.panel);
  const on = shown && (!live || phase === "live");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    const vio = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { rootMargin: "10% 0px 10% 0px" });
    vio.observe(el);
    return () => {
      io.disconnect();
      vio.disconnect();
    };
  }, []);

  return (
    <section ref={ref} id={id} data-panel data-tone={tone} data-in={on ? "1" : "0"} data-vis={vis ? "1" : "0"} data-art={bg ? "1" : undefined} style={bg ? ({ "--bg-art": `url(${bg})` } as React.CSSProperties) : undefined} className={`panel ${className}`}>
      <div className="panel__bg" aria-hidden>
        <div className="bokeh bokeh--a" />
        <div className="bokeh bokeh--b" />
        <div className="vignette" />
      </div>

      {drapes && (
        <div className="arches" aria-hidden>
          <i className="arch arch--l" />
          <i className="arch arch--r" />
          <i className="arch arch--c" />
        </div>
      )}

      {chandelier && (
        <div className="panel__chandelier" aria-hidden>
          <Chandelier />
        </div>
      )}

      {clusters.map((c) => (
        <Cluster key={c} corner={c} tone={rouge ? "rouge" : "blush"} />
      ))}

      {Array.from({ length: butterflies }, (_, i) => (
        <div key={i} className={`bf bf--${i % 3}`} aria-hidden>
          <Butterfly />
        </div>
      ))}

      <div className="panel__body">{children}</div>
    </section>
  );
}
