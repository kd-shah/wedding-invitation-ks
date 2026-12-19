"use client";

import { couple, families } from "@/lib/data";
import { Reveal } from "./Reveal";
import styles from "./FamiliesCard.module.css";

/** Card 4 — the families request your presence. */
export function FamiliesCard() {
  const { brideParents: bp, groomParents: gp } = families;

  return (
    <div className="card">
      <Reveal
        as="img"
        anim="grow"
        src="/art/families-art.webp"
        alt=""
        className="art"
      />

      <div className={styles.text}>
        <Reveal as="p" anim="fade" className={`body body-i ${styles.intro}`}>
          {`Shri ${bp.father} and Smt. ${bp.mother}\nrequest your gracious presence\nat the wedding of their daughter`}
        </Reveal>

        <Reveal as="p" anim="rise" delay={200} className={`name ${styles.who}`}>
          {couple.bride}
        </Reveal>
        <Reveal as="p" anim="fade" delay={330} className={`joiner ${styles.with}`}>
          with
        </Reveal>
        <Reveal as="p" anim="rise" delay={420} className={`name ${styles.who}`}>
          {couple.groom}
        </Reveal>

        <Reveal as="p" anim="fade" delay={580} className={`body body-i ${styles.parents}`}>
          {`S/o Shri ${gp.father}\nand Smt. ${gp.mother}`}
        </Reveal>
      </div>
    </div>
  );
}
