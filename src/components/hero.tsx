import Image from "next/image";
import { ArrowRight, ArrowUpRight, ScanLine } from "lucide-react";
import { HeroIllustrations } from "./hero-illustrations";
import { HeroBackdrop } from "./hero-backdrop";
import { ActionButton } from "./site-actions";
import { services } from "@/lib/clinic";
import styles from "./hero.module.css";
import buttonMotion from "./arrow-button-motion.module.css";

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
              sizes="(max-width: 900px) 100vw, 55vw"
            />
          </div>
          <HeroIllustrations className={styles.illustrations} />
          <a className={styles.careCard} href="#technology">
            <ScanLine size={19} strokeWidth={1.4} />
            <span>Early accurate diagnosis.<br />Minimally invasive care.</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            ADVANCED IMAGING &amp; INTERVENTIONAL CARE
          </p>
          <h1 id="hero-title">
            The First Complete{" "}
            <span>Diagnostic &amp; Interventional Radiology</span>{" "}
            Centre in Malappuram
          </h1>
          <p className={styles.description}>
            Transforming healthcare through innovation — combining accurate diagnostic imaging with minimally invasive, image-guided treatments that offer safer, faster alternatives to traditional surgery.
          </p>
          <div className={styles.heroActions}>
            <ActionButton className={`${styles.book} ${buttonMotion.arrowMotion}`}>
              Book an Appointment
              <span aria-hidden="true"><ArrowRight size={19} /></span>
            </ActionButton>
          </div>
          <div className={styles.services} aria-label="Schedule a diagnostic visit">
            <div className={styles.servicesHeading}>
              <span className={styles.servicesLabel}>Our diagnostic services</span>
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
                  <span>{service.id === "echo" ? <>Echocardio<wbr />graphy (ECHO)</> : service.id === "mammography" ? <>Mammo<wbr />graphy</> : service.name}</span>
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
