"use client";

import { useEffect, useState } from "react";
import styles from "./PetalShower.module.css";

/** Rose petals cut from the reference PDF's own "petals fall" artwork. */
const PETALS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/art/petal-${n}.webp`);

type Petal = {
  id: number;
  src: string;
  x: number;
  w: number;
  delay: number;
  dur: number;
  sway: number;
  drift: number;
  spin: number;
  turn: number;
  r0: number;
};

const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);

function makePetals(count: number, burst: number): Petal[] {
  const seeded = Math.round(count * 0.55);
  return Array.from({ length: count }, (_, id) => {
    const dur = rand(3.4, 6.2);
    return {
      id,
      src: PETALS[id % PETALS.length],
      x: rand(-4, 100),
      w: rand(2.4, 5.4),
      // The first group starts part-way through its fall (negative delay), so
      // the card is already full of petals the instant the scroll opens; the
      // rest follow to leave a trailing drift.
      delay:
        id < seeded
          ? -rand(0.06, 0.5) * dur
          : Math.pow(Math.random(), 1.3) * burst,
      dur,
      sway: rand(1.5, 3.1),
      drift: rand(2.5, 9),
      spin: rand(2.2, 5.5),
      turn: (Math.random() < 0.5 ? -1 : 1) * rand(180, 540),
      r0: rand(0, 360),
    };
  });
}

/**
 * A one-off shower of petals down the card, started when `active` turns true.
 * Purely decorative: it never swallows a tap.
 */
export function PetalShower({
  active,
  count = 28,
  burst = 2.1,
}: {
  active: boolean;
  count?: number;
  burst?: number;
}) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (!active) {
      setPetals([]);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setPetals(makePetals(count, burst));
    // longest possible life: burst + slowest fall, plus a little slack
    const t = setTimeout(() => setPetals([]), (burst + 6.2 + 0.4) * 1000);
    return () => clearTimeout(t);
  }, [active, count, burst]);

  if (!petals.length) return null;

  return (
    <div className={styles.shower} aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className={styles.drop}
          style={
            {
              "--x": `${p.x}cqw`,
              "--delay": `${p.delay}s`,
              "--dur": `${p.dur}s`,
            } as React.CSSProperties
          }
        >
          <img
            src={p.src}
            alt=""
            className={styles.petal}
            style={
              {
                "--w": `${p.w}cqw`,
                "--sway": `${p.sway}s`,
                "--drift": `${p.drift}cqw`,
                "--spin": `${p.spin}s`,
                "--turn": `${p.turn}deg`,
                "--r0": `${p.r0}deg`,
                "--delay": `${p.delay}s`,
              } as React.CSSProperties
            }
          />
        </span>
      ))}
    </div>
  );
}
