import { ArrowRight, CalendarDays } from "lucide-react";
import { CompassButton } from "./compass-button";
import { ActionButton } from "./site-actions";
import styles from "./quick-actions.module.css";

export function QuickActions() {
  return (
    <section className={styles.section} aria-labelledby="quick-actions-title" id="quick-actions">
      <div className={styles.layout}>
        <div className={styles.message}>

          <h2 id="quick-actions-title">Know your scan.<br /><span>Know your cost.</span></h2>
          <ActionButton action="pricing" className={styles.pricing}>Enquire About Pricing <ArrowRight size={16} aria-hidden="true" /></ActionButton>
        </div>
        <div className={styles.guidance}>
          <p>Get information about examination charges, scan availability and preparation before scheduling your appointment.</p>
          <div className={styles.actions}>
            <ActionButton className={styles.action} variant="sweep">
              <CalendarDays size={16} strokeWidth={1.4} aria-hidden="true" />Request an Appointment
            </ActionButton>
            <CompassButton className={styles.directions} href="#contact">Get directions</CompassButton>
          </div>
        </div>
      </div>
    </section>
  );
}
