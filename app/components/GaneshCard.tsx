"use client";

import { useEffect, useRef, useState } from "react";
import { shloka } from "@/lib/data";
import styles from "./GaneshCard.module.css";

/**
 * Card 1 — Shri Ganesh.
 * The whole painting is the artwork cut from the PDF with its printed text
 * lifted off, so the shloka can be set live and fade in word by word.
 */
export function GaneshCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLit(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Every word across the invocation and both shloka lines, numbered in order,
  // so they light up one after another.
  let n = 0;
  const step = 170;

  const word = (w: string, key: string) => (
    <span
      key={key}
      className={styles.word}
      style={{ transitionDelay: `${400 + n++ * step}ms` }}
    >
      {w}
    </span>
  );

  return (
    <div className="card" ref={ref}>
      <img
        src="/art/ganesh-card.webp"
        alt="Shri Ganesh on a lotus, with bells, marigold garlands, peacocks and palace domes"
        className={`art rv rv-zoom ${lit ? "in" : ""}`}
      />

      <div className={`${styles.text} ${lit ? styles.lit : ""}`}>
        <p className={styles.invocation}>
          {shloka.invocation.split(" ").map((w, i) => word(w, `i${i}`))}
        </p>
        <div className={styles.shloka}>
          {shloka.lines.map((line, li) => (
            <p key={li} className={styles.line}>
              {line.split(" ").map((w, i) => word(w, `${li}-${i}`))}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
