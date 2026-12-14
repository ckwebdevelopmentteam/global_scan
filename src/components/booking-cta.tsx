import { ArrowUpRight, Phone } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { ActionButton } from "./site-actions";
import styles from "./booking-cta.module.css";

export function BookingCta() {
  return (
    <section className={styles.section} id="appointment" aria-labelledby="booking-cta-title">
      <div className="shell">
        <div className={styles.panel}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>YOUR NEXT STEP</span>
            <h2 id="booking-cta-title">Your health deserves<br /><span>a little clarity.</span></h2>
            <p>Expert imaging. Thoughtful care.<br />Let’s take your next step, together.</p>
          </div>
          <div className={styles.actions}>
            <ActionButton className={styles.book} variant="default">Book Your Consultation <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" /></ActionButton>
            <span className={styles.or}>Prefer a conversation?</span>
            <a className={styles.call} href={clinic.telephone}><Phone size={14} strokeWidth={1.5} aria-hidden="true" />{clinic.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
