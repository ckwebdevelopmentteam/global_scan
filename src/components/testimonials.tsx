"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Quote } from "lucide-react";
import { approvedTestimonials } from "@/lib/content-approvals";
import { clinic } from "@/lib/clinic";
import styles from "./testimonials.module.css";

export function Testimonials() {
  const [expanded, setExpanded] = useState(false);
  if (approvedTestimonials.length === 0) return null;
  return (
    <section className={styles.section} id="patient-experiences" aria-labelledby="testimonials-title">
      <div className={`shell ${styles.layout}`}>
        <div className={styles.intro}>

          <h2 id="testimonials-title">Care through<br /><span>their eyes.</span></h2>
          <p>Hear from patients about their experiences at Global Scans.</p>
          <a className={styles.reviewsLink} href={clinic.maps} target="_blank" rel="noreferrer">Find us on Google <ArrowUpRight size={15} aria-hidden="true" /></a>

        </div>
        <div className={`${styles.cards} ${expanded ? styles.expanded : ""}`} id="review-cards">
          {approvedTestimonials.map((item) => (
            <article key={item.topic} className={styles.card} aria-label={`Patient review: ${item.topic}`}>
              <div className={styles.cardImage}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 30vw" /></div>
              <div className={styles.quotePanel}>
                <span className={styles.cardLabel}><Quote size={13} aria-hidden="true" /> Patient review</span>
                <div className={styles.cardCopy}><h3>{item.title}</h3><p>{item.copy}</p></div>
              </div>
              <div className={styles.cardFooter}>
                <span className={styles.avatar} aria-hidden="true">{item.patientName.slice(0, 1)}</span>
                <div><strong>{item.patientName}</strong><span>{item.topic}</span></div>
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
