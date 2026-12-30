import { ArrowUpRight, Headset, Mail, MapPin, Phone } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { LocationMap } from "./location-map";
import styles from "./location-section.module.css";

export function LocationSection() {
  return (
    <section className={styles.section} id="contact" aria-labelledby="location-title">
      <div className="shell">
        <div className={styles.sectionLabel}><span><i aria-hidden="true" /> COME FIND US</span><span>GLOBAL SCANS / MALAPPURAM</span></div>
        <div className={styles.locationGrid}>
          <div className={styles.addressCard}>
            <div className={styles.addressTop}><span>OUR LOCATION</span><MapPin size={20} strokeWidth={1.3} aria-hidden="true" /></div>
            <h2 id="location-title">Expert, minimally invasive care.<br /><span>Close to you.</span></h2>
            <div className={styles.address}><strong>Second Floor, Medimall</strong><address>Valiyavaramba Road, Down Hill P.O,<br />Malappuram, Kerala 676519</address><p>Accessible across the Malabar region · {clinic.serviceHours}. Call to confirm your examination or procedure availability.</p></div>
            <a data-site-button className={styles.directions} href={clinic.maps} target="_blank" rel="noreferrer">Get Directions <span><ArrowUpRight size={20} strokeWidth={1.4} aria-hidden="true" /></span></a>
          </div>
          <LocationMap />
        </div>
        <div className={styles.contactGrid}>
          <a className={styles.contactCard} href={clinic.telephone}><span className={styles.contactIcon}><Phone size={18} strokeWidth={1.4} aria-hidden="true" /></span><div><span>GIVE US A CALL</span><strong>{clinic.phone}</strong></div><ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className={styles.contactCard} href={`mailto:${clinic.email}`}><span className={styles.contactIcon}><Mail size={18} strokeWidth={1.4} aria-hidden="true" /></span><div><span>DROP US A NOTE</span><strong>{clinic.email}</strong></div><ArrowUpRight size={17} aria-hidden="true" /></a>
          <a className={styles.contactCard} href={clinic.telephone}><span className={styles.contactIcon}><Headset size={18} strokeWidth={1.4} aria-hidden="true" /></span><div><span>PATIENT ASSISTANCE</span><strong>Need help preparing for your scan?</strong></div><ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
