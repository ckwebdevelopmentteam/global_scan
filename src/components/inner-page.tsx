import Image from "next/image";
import { ScanLine } from "lucide-react";
import { clinic } from "@/lib/clinic";
import { ActionButton } from "./site-actions";
import { Reveal } from "./page-motion";
import styles from "./inner-pages.module.css";

export function EditorialImage({ src, alt, caption, className = "", eager = false }: { src: string; alt: string; caption?: string; className?: string; eager?: boolean }) {
  return (
    <Reveal className={`${styles.editorialImage} ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, 70vw" loading={eager ? "eager" : "lazy"} />
      {caption && <span className={styles.imageCaption}>{caption}</span>}
    </Reveal>
  );
}

export function PageCTA({ title = "A clearer picture starts with a conversation.", description = "Our team can help you choose your next step, prepare for your visit, and understand the cost.", branded = false }: { title?: string; description?: string; branded?: boolean }) {
  return (
    <section className={`${styles.wrap} ${styles.cta} ${branded ? styles.ctaBranded : ""}`}>
      <Reveal><ScanLine size={32} strokeWidth={1.2} /><p className={styles.kicker}>HERE WHEN YOU NEED US</p><h2>{title}</h2><p>{description}</p></Reveal>
      <div className={styles.ctaActions}><ActionButton className={styles.primary} variant={branded ? "default" : "raised"}>Book Your Consultation</ActionButton><a className={styles.lightLink} href={clinic.telephone}>Call {clinic.phone}</a></div>
    </section>
  );
}

