import type { Metadata } from "next";
import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { EnquiryForm } from "@/components/enquiry-form";
import { LocationMap } from "@/components/location-map";
import { Reveal } from "@/components/page-motion";
import { ActionButton } from "@/components/site-actions";
import common from "@/components/inner-pages.module.css";
import styles from "@/components/page-layouts.module.css";

export const metadata: Metadata = {
  title: "Contact & Directions | Global Scans, Malappuram",
  description: "Call +91 9745 20 10 05 or visit Global Scans on the second floor of Medimall, Valiyavaramba Road, Malappuram.",
};

export default function ContactPage() {
  return (
    <>
      <section className={`${common.wrap} ${styles.contactHero}`}><nav className={styles.crumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact</span></nav><Reveal><p className={styles.label}>WE’RE HERE TO HELP</p><h1 className={styles.title}>Let’s make<br /><span>your next step clear.</span></h1><p className={styles.body}>A question, an appointment, or finding your way here. Choose the easiest way to reach our team.</p></Reveal></section>
      <div className={`${common.wrap} ${styles.contactOptions}`}>
        <a className={styles.contactOption} href={clinic.telephone}><Phone size={25} strokeWidth={1.3} /><div><strong>CALL THE TEAM</strong><span>{clinic.phone}</span></div></a>
        <a className={styles.contactOption} href={`mailto:${clinic.email}`}><Mail size={25} strokeWidth={1.3} /><div><strong>WRITE TO US</strong><span>{clinic.email}</span></div></a>
        <a className={styles.contactOption} href={clinic.maps} target="_blank" rel="noreferrer"><MapPin size={25} strokeWidth={1.3} /><div><strong>FIND THE CENTRE</strong><span>Medimall, Malappuram</span></div></a>
      </div>
      <section className={`${common.wrap} ${styles.contactLocation}`} aria-label="Visit Global Scans"><LocationMap /><div className={styles.contactAddress}><p className={styles.label}>OUR LOCATION</p><h2 className={styles.heading}>In the heart<br />of Malappuram.</h2><p className={styles.body} style={{ marginTop: "14px", marginBottom: "18px" }}>Making advanced diagnostic and interventional radiology care easily accessible to patients across the Malabar region. We look forward to welcoming you and providing expert, minimally invasive care.</p><address>Second Floor, Medimall,<br />Valiyavaramba Road,<br />Down Hill P.O, Malappuram,<br />Kerala 676519</address><a href={clinic.maps} target="_blank" rel="noreferrer" className={common.inlineLink}>Get directions</a><div className={styles.contactHours}><Clock3 size={18} /><span>Please call to confirm operating hours and availability before your visit.</span></div></div></section>
      <section className={`${common.wrap} ${styles.contactDesk}`}><Reveal><p className={styles.label}>A QUESTION ON YOUR MIND?</p><h2 className={styles.heading}>Talk it through.<br /><span>We’ll help you plan.</span></h2><p className={styles.body}>Write to the team about your scan, preparation, pricing, or visiting the centre.</p><ActionButton className={common.primary}>Schedule a Visit</ActionButton><div className={styles.contactGuidance}><h3>Need assistance when visiting?</h3><p>Let us know about any mobility or assistance needs in advance, so the team can guide your visit.</p></div></Reveal><Reveal delay={.08}><EnquiryForm /></Reveal></section>
    </>
  );
}
