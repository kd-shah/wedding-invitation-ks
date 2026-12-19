"use client";

import { preWeddingPhotos } from "@/lib/data";
import { Reveal } from "./Reveal";
import styles from "./Gallery.module.css";

/** Card 6 — pre-wedding shoot. A swipe row of photographs. */
export function Gallery() {
  return (
    <div className="card">
      <div className={styles.head}>
        <Reveal as="p" anim="fade" className="eyebrow">
          Pre-wedding
        </Reveal>
        <Reveal as="h2" anim="rise" delay={90} className={`display ${styles.title}`}>
          Shoot
        </Reveal>
        <Reveal as="hr" anim="fade" delay={180} className="rule" />
      </div>

      <Reveal anim="rise" delay={240} className={styles.rowWrap}>
        <div className="row">
          {preWeddingPhotos.map((p, i) =>
            p.src ? (
              <div className="frame" key={i}>
                <img src={p.src} alt={p.alt ?? ""} />
              </div>
            ) : (
              <div className="frame frame-empty" key={i}>
                <span>
                  <b>Photo {i + 1}</b>
                  image not supplied
                </span>
              </div>
            ),
          )}
        </div>
      </Reveal>

      <Reveal as="p" anim="fade" delay={360} className={`swipe-hint ${styles.hint}`}>
        Swipe sideways
      </Reveal>
    </div>
  );
}
