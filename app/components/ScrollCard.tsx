"use client";

import { useState } from "react";
import { couple, wedding } from "@/lib/data";
import { PetalShower } from "./PetalShower";
import { Reveal } from "./Reveal";
import styles from "./ScrollCard.module.css";

function downloadInvite() {
  const d = wedding.isoDate.replace(/-/g, "");
  const start = `${d}T${wedding.startTime.replace(":", "")}00`;
  const end = `${d}T${wedding.endTime.replace(":", "")}00`;
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//wedding-invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${d}-${couple.groom}-${couple.bride}@wedding`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${couple.groom} & ${couple.bride} — Shubh Vivah`,
    `LOCATION:${wedding.venue}`,
    "DESCRIPTION:With the blessings of our families.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${couple.groom}-and-${couple.bride}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/** Card 2 — a rolled paper scroll showing only the monogram. Tap it to unroll. */
export function ScrollCard() {
  const [open, setOpen] = useState(false);
  const [a, b] = couple.monogram;

  return (
    <div className="card">
      <Reveal
        as="img"
        anim="drop"
        src="/art/scroll-floral-tl.webp"
        alt=""
        className={`layer ${styles.floralTl}`}
      />
      <Reveal
        as="img"
        anim="rise"
        delay={120}
        src="/art/scroll-floral-br.webp"
        alt=""
        className={`layer ${styles.floralBr}`}
      />

      <Reveal anim="grow" delay={180} className={styles.stage}>
        <div className={`${styles.scroll} ${open ? styles.open : ""}`}>
          <button
            type="button"
            className={styles.tapTarget}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Roll the invitation back up" : "Open the invitation"}
          />

          <div className={styles.paper}>
            <div className={styles.inner}>
              <div className={styles.monogram} aria-hidden="true">
                <span>{a}</span>
                <i />
                <span>{b}</span>
              </div>

              <div className={styles.reveal}>
                <p className={`eyebrow ${styles.invite}`}>Wedding Invitation</p>

                <p className={`name ${styles.who}`}>{couple.groom}</p>
                <p className={`joiner ${styles.and}`}>and</p>
                <p className={`name ${styles.who}`}>{couple.bride}</p>

                <button
                  type="button"
                  className={`pill ${styles.date}`}
                  onClick={downloadInvite}
                  tabIndex={open ? 0 : -1}
                >
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2.5" />
                    <path d="M3 10h18M8 3v4M16 3v4M12 14v4M10 16h4" strokeLinecap="round" />
                  </svg>
                  {wedding.dateLabel}
                </button>

                <p className={`hint ${styles.calHint}`}>Tap the date to add it to your calendar</p>
                <p className={styles.venue}>{wedding.venue}</p>
              </div>
            </div>
          </div>

          <img src="/art/scroll-rod.webp" alt="" className={`${styles.rod} ${styles.rodTop}`} />
          <img src="/art/scroll-rod.webp" alt="" className={`${styles.rod} ${styles.rodBottom}`} />

          <p className={`hint ${styles.tapHint}`} aria-hidden="true">
            <i className={styles.dot} />
            {open ? "Tap again to roll it up" : "Tap the scroll to open"}
          </p>
        </div>
      </Reveal>

      <PetalShower active={open} />
    </div>
  );
}
