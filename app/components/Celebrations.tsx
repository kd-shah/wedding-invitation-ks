"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { celebrations, type Celebration } from "@/lib/data";
import { Reveal } from "./Reveal";
import styles from "./Celebrations.module.css";

function FunctionCard({ c }: { c: Celebration }) {
  return (
    <>
      <img src={c.art} alt="" className="art" />
      <div className={`fn-text ${c.textSide}`}>
        <p className="fn-day">{c.day}</p>
        <p className="fn-month">{c.monthLine}</p>
        <p className="fn-blurb">{c.blurb}</p>
        <h3 className={`fn-title ${c.name.length > 8 ? "long" : ""}`}>{c.name}</h3>

        <div className={styles.times}>
          {c.times.map((t) => (
            <p key={t.value} className="fn-time">
              {t.label ? (
                <>
                  <b>{t.label}</b> - {t.value}
                </>
              ) : (
                t.value
              )}
            </p>
          ))}
        </div>

        <p className="fn-venue">{c.venue.join("\n")}</p>

        <span className="theme-pill">
          <span className="theme-label">Colour theme</span>
          <span className="dots">
            {c.theme.dots.map((d) => (
              <i key={d} className="dot" style={{ background: d }} />
            ))}
          </span>
        </span>
      </div>
    </>
  );
}

function Sheet({ c, onClose }: { c: Celebration; onClose: () => void }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="sheet"
      role="dialog"
      aria-modal="true"
      aria-label={c.name}
      onClick={onClose}
    >
      <button type="button" className="sheet-close" onClick={onClose} aria-label="Close">
        ✕
      </button>
      <div className="fn" onClick={(e) => e.stopPropagation()}>
        <FunctionCard c={c} />
      </div>
    </div>,
    document.body,
  );
}

/** Card 5 — the celebrations. Swipe the row sideways, tap a card to open it. */
export function Celebrations() {
  const [active, setActive] = useState<Celebration | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="card">
      <div className={styles.head}>
        <Reveal as="p" anim="fade" className="eyebrow">
          The
        </Reveal>
        <Reveal as="h2" anim="rise" delay={90} className={`display ${styles.title}`}>
          Celebrations
        </Reveal>
        <Reveal as="hr" anim="fade" delay={180} className="rule" />
      </div>

      <Reveal anim="rise" delay={240} className={styles.rowWrap}>
        <div className="row">
          {celebrations.map((c) => (
            <button
              key={c.id}
              type="button"
              className="fn"
              onClick={() => setActive(c)}
              aria-label={`${c.name}, ${c.day} ${c.monthLine}. Open full screen`}
            >
              <FunctionCard c={c} />
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal as="p" anim="fade" delay={360} className={`swipe-hint ${styles.hint}`}>
        Swipe · tap a card
      </Reveal>

      {mounted && active && <Sheet c={active} onClose={() => setActive(null)} />}
    </div>
  );
}
