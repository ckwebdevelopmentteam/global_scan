"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Quote } from "lucide-react";
import { clinic } from "@/lib/clinic";
import styles from "./testimonials.module.css";

// Explicitly marked layout previews until approved patient testimonials are supplied.
const previews = [
  { title: "Before the appointment.", copy: "Space for an approved patient review about booking a scan and preparing for a visit.", image: "/images/reception.webp", alt: "The reception at Global Scans", topic: "Booking & preparation" },
  { title: "A little reassurance.", copy: "Space for a verified patient’s perspective on the support they received during their visit.", image: "/images/lounge.webp", alt: "The patient lounge at Global Scans", topic: "Patient support" },
  { title: "The scanning experience.", copy: "An approved patient story about their MRI experience will appear here.", image: "/images/mri.webp", alt: "The MRI suite at Global Scans", topic: "MRI experience" },
  { title: "Care, in their own words.", copy: "This is a preview card. A genuine, consented patient review will take its place.", image: "/images/team.webp", alt: "The Global Scans care team", topic: "Personal care" },
];

export function Testimonials() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className={styles.section} id="patient-experiences" aria-labelledby="testimonials-title">
      <div className={`shell ${styles.layout}`}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 id="testimonials-title">Real people.<br /><span>Real perspectives.</span></h2>
          <p><span>Every patient has a story.</span> A space for their experience, in their own words.</p>
          <a className={styles.reviewsLink} href={clinic.maps} target="_blank" rel="noreferrer">Find us on Google <ArrowUpRight size={15} aria-hidden="true" /></a>
          <span className={styles.previewNote}>Preview cards · approved patient stories coming soon</span>
        </div>
        <div className={`${styles.cards} ${expanded ? styles.expanded : ""}`} id="review-cards">
          {previews.map((item, index) => (
            <article key={item.topic} className={styles.card} aria-label={`${item.topic}, review placeholder`}>
              <div className={styles.cardImage}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 30vw" /></div>
              <div className={styles.quotePanel}>
                <span className={styles.cardLabel}><Quote size={13} aria-hidden="true" /> Review preview</span>
                <div className={styles.cardCopy}><h3>{item.title}</h3><p>{item.copy}</p></div>
              </div>
              <div className={styles.cardFooter}>
                <span className={styles.avatar} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><strong>{item.topic}</strong><span>Awaiting approved review</span></div>
              </div>
            </article>
          ))}
          <button type="button" className={styles.showMore} aria-expanded={expanded} aria-controls="review-cards" onClick={() => setExpanded(!expanded)}>
            {expanded ? "Show less" : "Show more reviews"}<ChevronDown size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
