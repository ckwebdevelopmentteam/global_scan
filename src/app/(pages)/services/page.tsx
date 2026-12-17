import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { MedicalGuidanceIcon } from "@/components/medical-guidance-icon";
import { PageCTA } from "@/components/inner-page";
import { ServiceCatalogue } from "@/components/service-catalogue";
import { Reveal } from "@/components/page-motion";
import common from "@/components/inner-pages.module.css";
import styles from "@/components/page-layouts.module.css";

export const metadata: Metadata = {
  title: "Diagnostic Services | Global Scans, Malappuram",
  description: "Explore MRI, CT, ultrasound, mammography, echocardiography and digital X-ray at Global Scans in Malappuram.",
};

const questions = [
  ["How do I know which scan I need?", "Your referring clinician can advise which examination is appropriate. If you already have a referral, contact our team to discuss availability and booking."],
  ["How should I prepare?", "Preparation varies by examination. Confirm instructions with our team when booking, and bring your referral and any relevant previous reports."],
  ["How much will my scan cost?", "Contact us for the price of your specific examination and to confirm what is included before booking."],
  ["When can I collect my report?", "Report timing depends on the examination. Our team can confirm the expected turnaround and collection process for your visit."],
];

export default function ServicesPage() {
  return (
    <>
      <section className={`${common.wrap} ${styles.serviceLead}`}>
        <nav className={styles.crumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Services</span></nav>
        <div className={styles.serviceLeadGrid}>
          <Reveal>
            <p className={styles.label}>THE SERVICE DIRECTORY</p>
            <h1 className={styles.title}>Explore our services.<br /><span>Plan your next step.</span></h1>
            <p className={styles.body}>Explore our diagnostic services, find the examination on your referral, and start a conversation with our team.</p>
          </Reveal>
          <Reveal className={styles.serviceNote} delay={.1}>
            <div className={styles.serviceNoteIcon}><MedicalGuidanceIcon /></div>
            <h2>Not sure where to begin?</h2>
            <p>Your referring doctor guides the choice of scan. We can help with booking, preparation, and pricing.</p>
          </Reveal>
        </div>
      </section>
      <div className={styles.directory}><Suspense fallback={<div className={common.wrap} role="status">Loading diagnostic services…</div>}><ServiceCatalogue /></Suspense></div>
      <section className={`${common.wrap} ${styles.directoryFooter}`}>
        <Reveal><p className={styles.label}>BEFORE YOUR EXAMINATION</p><h2 className={styles.heading}>A little preparation.<br /><span>A lot more clarity.</span></h2><p className={styles.body}>Answers to help you plan your appointment and feel more informed before you arrive.</p></Reveal>
        <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={19} /></summary><p>{answer}</p></details>)}</div>
      </section>
      <PageCTA branded />
    </>
  );
}
