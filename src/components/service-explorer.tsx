"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/clinic";
import { ActionButton } from "./site-actions";
import { BodyScan } from "./body-scan";
import { ServiceMedicalIcon } from "./service-medical-icon";
import styles from "./service-explorer.module.css";
import buttonMotion from "./arrow-button-motion.module.css";
import cardEffects from "./service-card-effects.module.css";

export function ServiceExplorer() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const detailRef = useRef<HTMLElement>(null);
  const selected = services[selectedIndex];
  function selectService(index: number) {
    setSelectedIndex(index);
    if (window.matchMedia("(max-width: 1050px)").matches) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" }));
    }
  }
  return (
    <section className={styles.section} id="services" aria-labelledby="services-title">
      <div className={styles.heading}>
        <div>
        <h2 id="services-title">The right scan.<br /><span>A clearer understanding.</span></h2></div>
        <p>Explore our diagnostic services, imaging capabilities and examination details.</p>
      </div>
      <div className={styles.explorer}>
      <div className={styles.stage}>
        <div className={styles.orbit} aria-hidden="true" />
        <div className={styles.innerOrbit} aria-hidden="true" />
        <div className={styles.crosshair} aria-hidden="true" />
        <div className={styles.scan}><BodyScan /></div>
        <ul className={styles.serviceList} aria-label="Diagnostic services">
          {services.map((service, index) => {
            return (
              <li
                key={service.id}
                className={`${styles.node} ${styles[`position${index}`]} ${styles[`palette${index}`]}`}
                style={{ "--orbit-start": `${((index + services.length - 2) % services.length) * 100 / services.length}%` } as CSSProperties}
              >
                <button type="button" aria-label={`View ${service.name} details`} aria-pressed={selectedIndex === index} aria-controls="service-detail-panel" onClick={() => selectService(index)} className={`${styles.service} ${cardEffects.card} ${selectedIndex === index ? styles.selected : ""}`}>
                  <span className={styles.icon}><ServiceMedicalIcon service={service.id} /></span>
                  <span className={styles.serviceCopy}>
                    <span data-card-text className={styles.serviceName}>{service.name}</span>
                    <span data-card-text className={styles.serviceTag}>{service.tag}</span>
                    <span data-card-text className={styles.serviceLink}>{selectedIndex === index ? "In focus" : "View details"} <ArrowUpRight size={11} /></span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className={styles.orbitHint}>Your care. At the centre.</p>
      </div>
      <aside ref={detailRef} id="service-detail-panel" className={`${styles.detailWindow} ${cardEffects.card} ${styles[`palette${selectedIndex}`]}`} aria-labelledby="service-detail-title">
        <div data-card-text className={styles.windowHeader}><span><span />SERVICE IN FOCUS</span><span>{String(selectedIndex + 1).padStart(2, "0")} <span>/ {String(services.length).padStart(2, "0")}</span></span></div>
        <div className={styles.preview} key={`media-${selected.id}`}>
          {selected.video ? <video src={selected.video} poster={selected.videoPoster ?? selected.image} autoPlay muted loop playsInline preload="metadata" aria-label={`${selected.name} service preview`} /> : selected.image ? <Image src={selected.image} alt={selected.alt ?? selected.name} fill sizes="(max-width: 1050px) 90vw, 36vw" /> : <ServiceMedicalIcon service={selected.id} width={80} height={80} />}
          <div className={styles.previewShade} aria-hidden="true" /><span className={styles.previewTag}>{selected.tag}</span>
        </div>
        <div className={styles.detailBody} aria-live="polite" aria-atomic="true">
          <div className={styles.detailContent} key={selected.id}>
            <div data-card-text className={styles.detailCategory}><ServiceMedicalIcon service={selected.id} width={22} height={22} /><span>{selected.category}</span></div>
            <h3 data-card-text id="service-detail-title">{selected.name}</h3><p data-card-text>{selected.detail}</p><p data-card-text className={styles.preparation}>Share your referral with the team to confirm examination options and preparation.</p>
          </div>
        </div>
        <div className={styles.detailFooter}><ActionButton action="pricing" scan={selected.name} label={`Enquire about pricing for ${selected.name}`} className={`${styles.book} ${buttonMotion.arrowMotion}`}>Enquire About Pricing <ArrowRight size={17} aria-hidden="true" /></ActionButton><Link data-card-text href={`/services#${selected.id}`}>View Scan Details <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
      </aside>
      </div>
    </section>
  );
}
