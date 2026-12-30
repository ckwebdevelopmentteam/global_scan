import Image from "next/image";
import Link from "next/link";
import { ActionButton } from "./site-actions";
import { VisitTimeline } from "./visit-timeline";
import { ArrowUpRight } from "lucide-react";
import styles from "./care-experience.module.css";

const steps = [
  { title: "Book", copy: "Share your referral and preferred date. Our team will confirm scan or consultation availability." },
  { title: "Visit", copy: "Bring your referral and relevant previous reports, and follow any preparation instructions." },
  { title: "Scan or Procedure", copy: "Receive accurate imaging or minimally invasive image-guided care under specialist guidance." },
  { title: "Reports & Follow-up", copy: "Confirm report collection and next steps for treatment planning with your referring doctor." },
];

export function CareExperience() {
  return (
    <section className={styles.section} id="patient-resources" aria-labelledby="care-experience-title">
      <div className={styles.panorama} id="about">
        <Image src="/images/lounge.webp" alt="The warmly lit patient lounge at Global Scans, Malappuram" fill sizes="100vw" />
        <div className={styles.shade} aria-hidden="true" />
        <div className={`shell ${styles.heroContent}`}>
          <div className={styles.topline}><span><i aria-hidden="true" /> YOUR VISIT AT GLOBAL SCANS</span><span>MALAPPURAM · KERALA</span></div>
          <div className={styles.headline} data-reveal>

            <h2 id="care-experience-title">Your visit,<br /><span>simplified.</span></h2>
            <p className={styles.description}>From early accurate diagnosis to minimally invasive image-guided procedures, know what to expect at every step.</p>
            <ActionButton className={styles.facilityLink}>Plan your visit <span><ArrowUpRight size={19} aria-hidden="true" /></span></ActionButton>
          </div>
          <div className={styles.imageCaption}><span>OUR PATIENT LOUNGE</span><p>A thoughtful space.<br />A warmer welcome.</p></div>
        </div>
      </div>
      <div className={`shell ${styles.panelWrap}`}>
        <div className={styles.principles}>
          <div className={styles.panelHeading}><span>YOUR VISIT, STEP BY STEP</span><Link href="#faq">Read the patient FAQs <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
          <VisitTimeline />
          <div className={styles.values}>
            {steps.map(({ title, copy }) => <article key={title} className={styles.value}><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </div>
    </section>
  );
}
