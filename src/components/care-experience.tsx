import Image from "next/image";
import Link from "next/link";
import { ActionButton } from "./site-actions";
import { VisitTimeline } from "./visit-timeline";
import { ArrowUpRight } from "lucide-react";
import styles from "./care-experience.module.css";

const steps = [
  { title: "Book", copy: "Choose your scan or speak to our team. Confirm your appointment and preparation." },
  { title: "Visit", copy: "Bring your referral and relevant reports. We’ll help you settle in and get ready." },
  { title: "Scan", copy: "Your examination, with guidance from the team and time for your questions." },
  { title: "Receive reports", copy: "Confirm report timing and collection with the clinic. Follow up with your referring doctor." },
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
            <p className={styles.kicker}>FROM FIRST HELLO TO WHAT’S NEXT</p>
            <h2 id="care-experience-title">Four steps.<br /><span>Support throughout.</span></h2>
            <p className={styles.description}>A little preparation makes a difference.</p>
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
            {steps.map(({ title, copy }, index) => <article key={title} className={styles.value}><span className={styles.number}>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </div>
    </section>
  );
}
