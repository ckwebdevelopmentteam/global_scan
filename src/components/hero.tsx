import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Bone, Brain, CircleDot, HeartPulse, MapPin, Monitor, ScanLine, Waves } from "lucide-react";
import { HeroIllustrations } from "./hero-illustrations";
import { HeroBackdrop } from "./hero-backdrop";
import { ActionButton } from "./site-actions";
import { Button } from "./button";
import { services } from "@/lib/clinic";
import styles from "./hero.module.css";
import buttonMotion from "./arrow-button-motion.module.css";

const serviceIcons = { mri: Brain, ct: CircleDot, ultrasound: Monitor, mammography: Waves, echo: HeartPulse, xray: Bone };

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
          <p className={styles.eyebrow}>ADVANCED IMAGING. PERSONAL CARE.</p>
          <h1 id="hero-title">
            The First Complete{" "}
            <span>Diagnostic &amp; Interventional Radiology</span>{" "}
            Centre in Malappuram
          </h1>
          <p className={styles.description}>
            A clearer picture of your health. MRI, CT and diagnostic care,
            with you at the centre.
          </p>
          <Button href="#services" variant="default" className={`${styles.book} ${buttonMotion.arrowMotion}`}>
            Explore Our Services
            <span aria-hidden="true"><ArrowRight size={19} /></span>
          </Button>
          <div className={styles.services} aria-label="Schedule a diagnostic visit">
            <span className={styles.servicesLabel}>Our diagnostic services</span>
            <div className={styles.pills}>
              {services.map((service) => {
                const Icon = serviceIcons[service.id as keyof typeof serviceIcons];
                return (
                <ActionButton
                  key={service.id}
                  scan={service.name}
                  label={`Get an Appointment for ${service.name}`}
                  className={styles.pill}
                >
                  <Icon className={styles.serviceIcon} size={24} strokeWidth={1.4} aria-hidden="true" />
                  <span>{service.id === "echo" ? <>Echocardio<wbr />graphy (ECHO)</> : service.name}</span>
                  <ArrowRight className={styles.serviceArrow} size={14} strokeWidth={1.5} aria-hidden="true" />
                </ActionButton>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <a href="#contact"><MapPin size={14} /> Malappuram, Kerala</a>
        <span className={styles.signature}><ScanLine size={17} /> Precision. Care. Clarity.</span>
        <a href="#services">Explore our services <ArrowDown size={14} /></a>
      </div>
    </section>
  );
}
