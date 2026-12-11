"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, MoveUpRight } from "lucide-react";
import styles from "./location-section.module.css";

export function LocationMap() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={styles.map}>
      {loaded ? (
        <iframe title="Global Scans, Medimall, Malappuram — Google Maps" src="https://maps.google.com/maps?q=Dr%20Nisars%20Global%20Scans%20Medimall%20Malappuram&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer" allowFullScreen />
      ) : (
        <>
          <svg className={styles.mapArt} viewBox="0 0 720 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
            <rect width="720" height="500" fill="#f1ede4" />
            <path d="M0 40h170v120H0ZM480 0h150v130H480ZM500 320h220v180H500ZM0 310h165v190H0Z" fill="#e6dcc7" />
            <g fill="none" stroke="#fffdf8" strokeWidth="20" strokeLinejoin="round"><path d="M-60 385 790 30M220-50v235l165 160v230M-40 205h300l260 285M-20 480 535 245H780M590-40 435 180 770 365" /><path d="M50-30 150 130v440M365-40v150L760 240" strokeWidth="10" /></g>
            <g fill="none" stroke="#d4c4a2" strokeWidth="1"><path d="M-60 385 790 30M220-50v235l165 160v230M-40 205h300l260 285M-20 480 535 245H780M590-40 435 180 770 365" /></g>
          </svg>
          <span className={styles.mapLabel}>MALAPPURAM, KERALA</span>
          <span className={styles.north} aria-hidden="true"><MoveUpRight size={16} strokeWidth={1.2} />N</span>
          <div className={styles.mapMarker}><span className={styles.pin}><MapPin size={27} strokeWidth={1.5} aria-hidden="true" /></span><div><strong>Global Scans</strong><span>Medimall · Second floor</span></div></div>
          <div className={styles.mapControls}><button data-site-button type="button" onClick={() => setLoaded(true)}>Open interactive map <ArrowUpRight size={17} aria-hidden="true" /></button><p>Area illustration · open map for exact directions.<br />Google Maps loads when you open it.</p></div>
        </>
      )}
    </div>
  );
}
