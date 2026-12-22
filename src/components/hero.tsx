import Image from "next/image";
import { ArrowRight, ArrowUpRight, ScanLine } from "lucide-react";
import { HeroIllustrations } from "./hero-illustrations";
import { HeroBackdrop } from "./hero-backdrop";
import { ActionButton } from "./site-actions";
import { services } from "@/lib/clinic";
import styles from "./hero.module.css";
import buttonMotion from "./arrow-button-motion.module.css";

const serviceLabels: Record<string, string> = {
  ultrasound: "Ultrasound",
  echo: "Echocardiography",
};

export function Hero() {
  return (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
      <HeroBackdrop />
      <div className={styles.content}>
        <div className={styles.visual}>
          <div className={styles.imageBlend}>
            <Image
              className={styles.photo}
              src="/images/scan-care-white-blend.webp"
              alt="A healthcare professional preparing a patient’s scanning bed, viewed through the scanner"
              fill
              preload
              unoptimized
            />
          </div>
          <HeroIllustrations className={styles.illustrations} />
          <a className={styles.careCard} href="#technology">
            <ScanLine size={19} strokeWidth={1.4} />
            <span>Advanced technology.<br />A more human experience.</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>ADVANCED IMAGING. EXPERT CARE.</p>
          <h1 id="hero-title">
            Advanced Diagnostics &amp; <span>Interventional Radiology</span> in Malappuram
          </h1>
          <p className={styles.description}>
            Precision imaging, advanced technology and expert radiology care — all under one roof.
          </p>
          <div className={styles.heroActions}>
            <ActionButton className={`${styles.book} ${buttonMotion.arrowMotion}`}>
              Book an Appointment
              <span aria-hidden="true"><ArrowRight size={19} /></span>
            </ActionButton>
            <a data-site-button className={`${styles.explore} ${buttonMotion.arrowMotion}`} href="#services">Explore Services <ArrowRight size={21} aria-hidden="true" /></a>
          </div>
          <div className={styles.services} aria-label="Schedule a diagnostic visit">
            <div className={styles.servicesHeading}>
              <span className={styles.servicesLabel}>Our diagnostic services</span>
              <a href="/services" className={styles.specialtyLink}>Interventional Radiology <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
            <div className={styles.pills}>
              {services.map((service) => {
                return (
                <ActionButton
                  key={service.id}
                  scan={service.name}
                  label={`Get an Appointment for ${service.name}`}
                  className={`${styles.pill} ${buttonMotion.arrowMotion}`}
                >
                  <span className={styles.serviceImage}>{service.image && <Image src={service.image} alt="" fill sizes="72px" />}</span>
                  <span>{service.id === "echo" ? <>Echocardio<wbr />graphy</> : service.id === "mammography" ? <>Mammo<wbr />graphy</> : serviceLabels[service.id] ?? service.name}</span>
                  <ArrowRight className={styles.serviceArrow} size={14} strokeWidth={1.5} aria-hidden="true" />
                </ActionButton>
                );
              })}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
