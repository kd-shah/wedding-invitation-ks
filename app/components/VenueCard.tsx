"use client";

import { venue } from "@/lib/data";
import { Reveal } from "./Reveal";
import styles from "./VenueCard.module.css";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  venue.mapsQuery,
)}`;

/** Card 8 — the venue, with a tap through to Google Maps. */
export function VenueCard() {
  return (
    <div className="card">
      <Reveal as="img" anim="grow" src="/art/venue-art.webp" alt="" className="art" />

      <div className={styles.text}>
        <Reveal as="p" anim="fade" className="eyebrow">
          The Venue
        </Reveal>

        <Reveal as="h2" anim="rise" delay={120} className={`display ${styles.title}`}>
          {venue.name.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </Reveal>

        <Reveal as="p" anim="fade" delay={260} className={`body ${styles.addr}`}>
          {venue.address.join("\n")}
        </Reveal>

        <Reveal as="p" anim="fade" delay={360} className={`body body-i ${styles.note}`}>
          {venue.note.join("\n")}
        </Reveal>

        <Reveal
          as="a"
          anim="grow"
          delay={480}
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className={`pill ${styles.maps}`}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" aria-hidden="true">
            <path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11Z" strokeLinejoin="round" />
            <circle cx="12" cy="10" r="2.6" />
          </svg>
          Open in Google Maps
        </Reveal>
      </div>
    </div>
  );
}
