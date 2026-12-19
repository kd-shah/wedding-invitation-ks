"use client";

import { blessings } from "@/lib/data";
import { Reveal } from "./Reveal";
import styles from "./BlessingsCard.module.css";

/** Card 3 — with the blessings of. Bells drop in, lotuses rise. */
export function BlessingsCard() {
  return (
    <div className="card">
      <Reveal
        as="img"
        anim="drop"
        src="/art/blessings-bells.webp"
        alt=""
        className={`layer ${styles.bells}`}
      />

      <div className={styles.text}>
        <Reveal as="p" anim="fade" className={`body body-i ${styles.lead}`}>
          With the blessings of
        </Reveal>

        {blessings.map((g, i) => (
          <Reveal key={g.side} anim="rise" delay={180 + i * 220} className={styles.group}>
            <p className={`eyebrow ${styles.side}`}>{g.side}</p>
            <p className={`name ${styles.who}`}>{g.names[0]}</p>
            <p className={`joiner ${styles.and}`}>and</p>
            <p className={`name ${styles.who}`}>{g.names[1]}</p>
          </Reveal>
        ))}
      </div>

      <Reveal
        as="img"
        anim="rise"
        delay={420}
        src="/art/blessings-lotus.webp"
        alt=""
        className={`layer ${styles.lotus}`}
      />
    </div>
  );
}
