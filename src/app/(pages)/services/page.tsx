import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ServiceCatalogue } from "@/components/service-catalogue";
import { ServicePillarSwitcher } from "@/components/service-pillar-switcher";
import { Reveal } from "@/components/page-motion";
import { ActionButton } from "@/components/site-actions";
import { approvedDoctors } from "@/lib/content-approvals";
import common from "@/components/inner-pages.module.css";
import styles from "@/components/page-layouts.module.css";
import cardEffects from "@/components/service-card-effects.module.css";

export const metadata: Metadata = {
  title: "Diagnostic & Interventional Services | Global Scans, Malappuram",
  description:
    "Explore MRI, CT, ultrasound, mammography, echocardiography, digital X-ray, and minimally invasive Interventional Radiology procedures at Global Scans in Malappuram.",
};

const questions = [
  ["How do I know which scan or procedure I need?", "Your referring clinician can advise which diagnostic examination or interventional consultation is appropriate. Contact our team with your referral to discuss availability and next steps."],
  ["How are interventional radiology procedures performed?", "Most interventional procedures are performed under local and intravenous sedation using X-ray, fluoroscopy, ultrasound, MRI, or CT guidance—offering less risk, less pain, and faster recovery than open surgery."],
  ["How should I prepare?", "Preparation varies by scan or procedure. Confirm instructions with our team when booking, and bring your referral and any relevant previous reports."],
  ["How much will my scan or procedure cost?", "Contact us for the price of your specific examination or interventional procedure and to confirm what is included before booking."],
  ["When can I collect my report?", "Report timing depends on the examination. Our team can confirm the expected turnaround and collection process for your visit."],
];

export default function ServicesPage() {
  return (
    <>
      <ServicePillarSwitcher active="diagnostics" />
      <section className={styles.serviceDoctors} id="doctor-appointments" aria-labelledby="service-doctors-title">
        <div className={common.wrap}>
          <Reveal className={styles.serviceDoctorsHead}>
            <div>
              <p className={styles.serviceDoctorsLabel}>DOCTOR APPOINTMENTS</p>
              <h1 id="service-doctors-title" className={styles.serviceDoctorsHeading}>Consult our <span>radiology specialists.</span></h1>
            </div>
            <p className={styles.serviceDoctorsCopy}>Choose a specialist based on your referral or clinical need and book your consultation directly.</p>
          </Reveal>
          <div className={styles.doctorSpotlightGrid}>
            {approvedDoctors.map((doctor) => (
              <article className={`${styles.doctorRowCard} ${cardEffects.card}`} key={doctor.image}>
                <div className={styles.doctorAvatar}>
                  <Image src={`/images/doctors/${doctor.image}-portrait.svg`} alt={doctor.name} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                  <span>{doctor.speciality}</span>
                </div>
                <div className={styles.doctorMeta}>
                  <p data-card-text className={styles.doctorRole}>{doctor.role}</p>
                  <h3 data-card-text>{doctor.name}</h3>
                  <p data-card-text className={styles.doctorQual}>{doctor.qualifications}</p>
                  <ActionButton
                    doctor={doctor.name}
                    label={`Book an appointment with ${doctor.name}`}
                    className={styles.doctorBook}
                  >
                    Book Appointment <ArrowUpRight size={15} aria-hidden="true" />
                  </ActionButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div className={styles.directory}><Suspense fallback={<div className={common.wrap} role="status">Loading diagnostic services…</div>}><ServiceCatalogue /></Suspense></div>
      <section className={`${common.wrap} ${styles.directoryFooter}`}>
        <Reveal><p className={styles.label}>BEFORE YOUR EXAMINATION</p><h2 className={styles.heading}>A little preparation.<br /><span>A lot more clarity.</span></h2><p className={styles.body}>Answers to help you plan your appointment and feel more informed before you arrive.</p></Reveal>
        <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={19} /></summary><p>{answer}</p></details>)}</div>
      </section>
    </>
  );
}
