"use client";

import { rsvp } from "@/lib/data";
import { Reveal } from "./Reveal";
import styles from "./RsvpCard.module.css";

/** Card 7 — RSVP. */
export function RsvpCard() {
  return (
    <div className="card">
      <Reveal as="img" anim="grow" src="/art/rsvp-art.webp" alt="" className="art" />

      <div className={styles.text}>
        <Reveal as="p" anim="fade" className={`body body-i ${styles.lead}`}>
          {rsvp.lines.join("\n")}
        </Reveal>
        <Reveal as="p" anim="fade" delay={140} className={`body body-i ${styles.lead}`}>
          {rsvp.lines2.join("\n")}
        </Reveal>

        <Reveal as="h2" anim="grow" delay={280} className={`display ${styles.title}`}>
          RSVP
        </Reveal>

        <ul className={styles.list}>
          {rsvp.contacts.map((c, i) => (
            <Reveal as="li" key={c.name} anim="rise" delay={400 + i * 110}>
              <span className={styles.who}>{c.name}</span>
              {c.phone ? (
                <a className={styles.tel} href={`tel:${c.phone.replace(/\s/g, "")}`}>
                  {c.phone}
                </a>
              ) : (
                <span className={styles.missing}>add number</span>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
