import { ArrowRight, CalendarDays } from "lucide-react";
import { CompassButton } from "./compass-button";
import { ActionButton } from "./site-actions";
import styles from "./quick-actions.module.css";

export function QuickActions() {
  return (
    <section className={styles.section} aria-labelledby="quick-actions-title" id="quick-actions">
      <div className={styles.layout}>
        <div className={styles.message}>
          <span className={styles.eyebrow}>YOUR VISIT STARTS HERE</span>
          <h2 id="quick-actions-title">Book your appointment.<br /><span>Plan your visit.</span></h2>
          <ActionButton action="pricing" className={styles.pricing}>Explore scans & pricing <ArrowRight size={16} aria-hidden="true" /></ActionButton>
        </div>
        <div className={styles.guidance}>
          <p>Book your appointment with our team and confirm how to prepare. Find directions to our centre in Malappuram.</p>
          <div className={styles.actions}>
            <ActionButton className={styles.action} variant="sweep">
              <CalendarDays size={16} strokeWidth={1.4} aria-hidden="true" />Book an appointment
            </ActionButton>
            <CompassButton href="#contact">Get directions</CompassButton>
          </div>
        </div>
      </div>
    </section>
  );
}
