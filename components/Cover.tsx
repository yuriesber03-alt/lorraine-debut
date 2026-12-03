"use client";

import { useEffect, useRef, useState } from "react";
import { useAudio } from "./AudioProvider";
import { useFx } from "./FxLayer";
import { useGuest } from "@/lib/hooks";
import { useArt } from "./ArtContext";
import { invitation } from "@/config/invitation";
import { longDate, startDate, weekday, time } from "@/lib/format";

type Phase = "idle" | "crack" | "open" | "rise" | "letter" | "zoom" | "done";

export default function Cover() {
  const [phase, setPhaseState] = useState<Phase>("idle");
  const setPhase = (p: Phase) => {
    phaseRef.current = p;
    setPhaseState(p);
  };
  const guest = useGuest();
  const audio = useAudio();
  const fx = useFx();
  const art = useArt();
  const envBack = art["envelope-back"];
  const envFront = art["envelope-front"];
  const cardArt = art.card;
  const pc = !!(envBack && envFront && cardArt);
  const coverRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const sealRef = useRef<HTMLButtonElement>(null);
  const started = useRef(false);
  const phaseRef = useRef<Phase>("idle");

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.phase = "intro";
    document.body.classList.add("locked");
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  /* painted envelope + card: size everything from the real viewport (px) so the card can scale smoothly */
  useEffect(() => {
    if (!pc) return;
    const size = () => {
      const el = coverRef.current;
      if (!el) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const We = Math.min(vw * 0.74, 330, vh * 0.36);
      const Wc = Math.min(vw * 0.88, 400, vh * 0.495);
      el.style.setProperty("--We", `${We.toFixed(1)}px`);
      el.style.setProperty("--Wc", `${Wc.toFixed(1)}px`);
      el.style.setProperty("--k", ((We * 0.66) / Wc).toFixed(4));
    };
    size();
    window.addEventListener("resize", size);
    return () => window.removeEventListener("resize", size);
  }, [pc]);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const finish = () => {
    setPhase("done");
    document.body.classList.remove("locked");
    document.documentElement.dataset.phase = "live";
  };

  const open = () => {
    if (started.current) return;
    started.current = true;
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    audio.start();

    if (reduced) {
      setPhase("zoom");
      root.dataset.phase = "live";
      later(900, finish);
      return;
    }

    setPhase("crack");
    audio.sfx("crack");
    navigator.vibrate?.(25);
    fx.burstAt(sealRef.current, "gold");

    later(650, () => {
      setPhase("open");
      audio.sfx("paper");
    });
    later(1700, () => {
      setPhase("rise");
      audio.sfx("sparkle");
    });
    later(2750, () => {
      setPhase("letter");
      audio.sfx("chime");
      fx.burst(window.innerWidth / 2, window.innerHeight * 0.4, "gold", 0.8);
    });
  };

  /** step 2: the guest reads the letter, then walks into the invitation */
  const enter = () => {
    if (phaseRef.current !== "letter") return;
    const root = document.documentElement;
    setPhase("zoom");
    audio.sfx("sparkle");
    root.dataset.phase = "zooming";
    later(450, () => {
      root.dataset.phase = "live";
      fx.burst(window.innerWidth / 2, window.innerHeight * 0.42, "mix", 1.2);
    });
    later(1600, finish);
  };

  /* drag the card up to pull it out; a tap works too */
  const drag = useRef<{ y: number; moved: boolean } | null>(null);
  const onDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (started.current) return;
    drag.current = { y: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add("is-drag");
  };
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const dy = d.y - e.clientY;
    if (Math.abs(dy) > 6) d.moved = true;
    const p = Math.max(0, Math.min(1, dy / 120));
    coverRef.current?.style.setProperty("--pull", p.toFixed(3));
    if (p >= 1) onUp(e);
  };
  const onUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const el = e.currentTarget;
    el.classList.remove("is-drag");
    const p = parseFloat(coverRef.current?.style.getPropertyValue("--pull") || "0");
    if (!d.moved || p > 0.4) open();
    else coverRef.current?.style.setProperty("--pull", "0");
  };

  if (phase === "done") return null;

  const initial = invitation.firstName.charAt(0);

  return (
    <div ref={coverRef} className={`cover cover--${phase}${pc ? " cover--pc" : ""}`} style={pc ? ({ "--card": `url(${cardArt})` } as React.CSSProperties) : undefined} role="dialog" aria-label="Your invitation">
      <div className="cover__bg" />

      {pc && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="pcb" src={envBack} alt="" decoding="async" draggable={false} />
          <button
            ref={sealRef}
            className="pcv"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open()}
            aria-label="Pull the card out to open the invitation"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pcv__img" src={envFront} alt="" decoding="async" fetchPriority="high" draggable={false} />
          </button>
        </>
      )}

      <div className="scene" onClick={pc ? undefined : open}>
        <p className="cover__kicker">{invitation.coverText}</p>

        <div className="env" hidden={pc}>
          <div className="env__back" />

          <div className="env__letter">
            <p className="letter__eyebrow">{guest ? `Dear ${guest},` : "You are invited"}</p>
            <p className="letter__name">{invitation.firstName}</p>
            <p className="letter__line">is turning {invitation.age}</p>
            <i className="letter__rule" />
            <p className="letter__date">{longDate(startDate)}</p>
          </div>

          <div className="env__pocket">
            <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden>
              <path d="M0 0 L150 116 L300 0" />
              <path d="M0 200 L138 104" />
              <path d="M300 200 L162 104" />
            </svg>
          </div>

          <div className="env__to">
            <span>For</span>
            <strong>{guest || "you"}</strong>
          </div>

          <div className="env__flap">
            <div className="env__flap-front" />
            <div className="env__flap-back" />
          </div>

          <button ref={pc ? undefined : sealRef} className="seal" onClick={open} aria-label="Break the seal to open the invitation">
            <span className="seal__half seal__half--l">{initial}</span>
            <span className="seal__half seal__half--r">{initial}</span>
          </button>
        </div>

        <p className="cover__hint">
          <span>{pc ? "Pull the card up" : "Tap the seal to open"}</span>
          <small>{pc ? "or just tap · best with sound on" : "Best with sound on"}</small>
        </p>
      </div>

      <div className="ltr" aria-hidden={phase !== "letter"}>
        <div className="ltr__card">
          <div className="ltr__txt">
            <p className="ltr__eyebrow">{guest ? `Dear ${guest},` : "You are invited to celebrate"}</p>
            <h2 className="ltr__name">{invitation.firstName}</h2>
            <p className="ltr__line">
              {invitation.age}th <span>Birthday</span>
            </p>
            <i className="ltr__rule" />
            <p className="ltr__date">
              {weekday(startDate)}, {longDate(startDate)}
            </p>
            <p className="ltr__meta">
              {time(startDate)} · {invitation.venue.name}
            </p>
          </div>
        </div>
        <button className="ltr__cta" onClick={enter} tabIndex={phase === "letter" ? 0 : -1}>
          <span>Open invitation</span>
        </button>
      </div>
    </div>
  );
}
