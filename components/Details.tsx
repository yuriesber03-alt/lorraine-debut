"use client";

import { useState } from "react";
import Panel from "./Panel";
import Frame from "./Frame";
import Letters from "./Letters";
import { useAudio } from "./AudioProvider";
import { useFx } from "./FxLayer";
import { invitation } from "@/config/invitation";

const TABS = [
  { key: "guests", label: "Guests" },
  { key: "roses", label: "18 Roses" },
  { key: "girls", label: "Girls" },
] as const;

function GiftIcons() {
  const ink = "#8a5a44";
  return (
    <div className="giftrow" aria-hidden>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id="wc" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
            <feGaussianBlur stdDeviation="0.25" />
          </filter>
          <radialGradient id="wash" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#f7c9bd" stopOpacity=".75" />
            <stop offset="1" stopColor="#f7c9bd" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      {/* bag */}
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="34" r="30" fill="url(#wash)" />
        <g filter="url(#wc)" strokeLinejoin="round" strokeLinecap="round">
          <path d="M22 24 C22 8 42 8 42 24" fill="none" stroke={ink} strokeWidth="1.6" />
          <path d="M11 25 H53 L57 53 H7 Z" fill="#eaa38f" fillOpacity=".85" stroke={ink} strokeWidth="1.2" />
          <path d="M11 25 H53 L51 33 H13 Z" fill="#f9dfd3" fillOpacity=".7" />
          <circle cx="32" cy="35" r="3.2" fill="#e2b955" stroke={ink} strokeWidth=".9" />
          <path d="M14 44 H50" stroke="#fff" strokeOpacity=".5" strokeWidth="1" />
        </g>
      </svg>
      {/* dress */}
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="34" r="30" fill="url(#wash)" />
        <g filter="url(#wc)" strokeLinejoin="round" strokeLinecap="round">
          <path d="M25 6 L26 20 M39 6 L38 20" fill="none" stroke={ink} strokeWidth="1.2" />
          <path d="M24 19 Q32 26 40 19 L38 33 L26 33 Z" fill="#f0b5a6" fillOpacity=".9" stroke={ink} strokeWidth="1.2" />
          <path d="M26 33 L38 33 C44 44 51 53 57 58 L7 58 C13 53 20 44 26 33 Z" fill="#eaa38f" fillOpacity=".85" stroke={ink} strokeWidth="1.2" />
          <rect x="25" y="31.5" width="14" height="3.4" rx="1" fill="#e2b955" stroke={ink} strokeWidth=".8" />
          <path d="M20 54 C26 50 38 50 44 54" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1" />
        </g>
      </svg>
      {/* shoe */}
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="34" r="30" fill="url(#wash)" />
        <g filter="url(#wc)" strokeLinejoin="round" strokeLinecap="round">
          <path d="M6 42 C6 36 12 34 18 36 C26 38 32 38 38 30 C41 25 44 18 50 14 L55 16 C53 26 53 36 51 44 C44 47 22 48 10 46 C7 45 6 44 6 42 Z" fill="#eaa38f" fillOpacity=".88" stroke={ink} strokeWidth="1.2" />
          <path d="M50 44 L53.5 58 L50.5 58 L46 45 Z" fill="#e2b955" stroke={ink} strokeWidth="1" />
          <path d="M12 40 C20 41 34 40 46 36" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.4" />
          <circle cx="36" cy="30" r="1.5" fill="#e2b955" />
          </g>
      </svg>
      {/* beauty */}
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="34" r="30" fill="url(#wash)" />
        <g filter="url(#wc)" strokeLinejoin="round" strokeLinecap="round">
          <rect x="13" y="32" width="12" height="24" rx="2" fill="#e2b955" fillOpacity=".9" stroke={ink} strokeWidth="1.1" />
          <rect x="14" y="22" width="10" height="11" rx="1.5" fill="#f3cfc4" stroke={ink} strokeWidth="1" />
          <path d="M15 22 L19 8 L23 22 Z" fill="#d0646c" stroke={ink} strokeWidth="1" />
          <circle cx="43" cy="43" r="13" fill="#fbeadf" stroke={ink} strokeWidth="1.2" />
          <circle cx="43" cy="43" r="8" fill="#eaa38f" fillOpacity=".9" />
          <path d="M38 40 Q43 35 48 40" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.3" />
        </g>
      </svg>
    </div>
  );
}

export default function Details() {
  const { dressCode, palette, gifts, giftIdeas } = invitation;
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("guests");
  const { sfx } = useAudio();
  const fx = useFx();

  return (
    <>
    <Panel id="details" tone="velvet" clusters={["tr", "bl"]} butterflies={1}>
      <Frame>
        <p className="eyebrow">the</p>
        <h2 className="script-title">
          <Letters text="Details" />
        </h2>

        <h3 className="card__title">Dress Code</h3>
        <div className="tabs" role="tablist" aria-label="Dress code">
          {TABS.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={tab === t.key}
              className={`tabs__btn${tab === t.key ? " is-on" : ""}`}
              onClick={() => {
                sfx("tick");
                setTab(t.key);
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p key={tab} className="tabs__panel muted" role="tabpanel">
          {dressCode[tab]}
        </p>

        <p className="eyebrow mt">Color Motif</p>
        <ul className="swatches">
          {palette.map((c) => (
            <li key={c.name}>
              <button
                aria-label={c.name}
                onClick={(e) => {
                  sfx("sparkle");
                  fx.burstAt(e.currentTarget, "gold", 0.6);
                }}
              >
                <i style={{ background: c.hex }} />
                <span>{c.name}</span>
              </button>
            </li>
          ))}
        </ul>

      </Frame>
    </Panel>

    <Panel id="gifts" tone="rose" rouge clusters={["tl", "br"]} butterflies={1}>
      <Frame>
        <GiftIcons />
        <h3 className="card__title">Gift Guide</h3>
        <p className="muted gifts__text">{gifts}</p>
        <ul className="gifts__list">
          {giftIdeas.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <p className="gifts__thanks">Thank you for being part of my special day.</p>
      </Frame>
    </Panel>
    </>
  );
}
