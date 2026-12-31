"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { specializedProcedureCategories } from "@/lib/interventional";
import { BodyScan } from "./body-scan";
import { ServiceMedicalIcon } from "./service-medical-icon";
import styles from "./service-explorer.module.css";
import buttonMotion from "./arrow-button-motion.module.css";
import cardEffects from "./service-card-effects.module.css";

const areaShortTitles: Record<string, string> = {
  vascular: "Vascular",
  "womens-health": "Women’s Health",
  "non-vascular": "Non-Vascular",
  "thermal-ablations": "Thermal Ablations",
  "mens-health": "Men’s Health",
  hepatobiliary: "Hepatobiliary",
};

const areaImages: Record<string, { src: string; alt: string }> = {
  vascular: {
    src: "/images/ir-vascular.jpg",
    alt: "Vascular interventional radiology angiography imaging suite",
  },
  "womens-health": {
    src: "/images/ir-womens-health.jpg",
    alt: "Women's health ultrasound and interventional radiology care room",
  },
  "non-vascular": {
    src: "/images/ir-guided-biopsy.jpg",
    alt: "Image-guided biopsy and FNAC sampling workstation",
  },
  "thermal-ablations": {
    src: "/images/ir-thermal-ablations.jpg",
    alt: "Ultrasound-guided thyroid nodule ablation procedure",
  },
  "mens-health": {
    src: "/images/ir-mens-health.jpg",
    alt: "Men's health interventional radiology imaging workstation",
  },
  hepatobiliary: {
    src: "/images/ir-hepatobiliary.jpg",
    alt: "Hepatobiliary C-arm fluoroscopy and interventional angiography suite",
  },
};

export function ServiceExplorer() {
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const detailRef = useRef<HTMLElement>(null);
  const selected = specializedProcedureCategories[selectedIndex];
  const selectedImage = areaImages[selected.id];
  function previewArea(index: number) {
    setSelectedIndex(index);
  }
  function openArea(areaId: string) {
    router.push(`/interventional-radiology?area=${areaId}`);
  }
  function handleNodeClick(index: number, areaId: string) {
    const isMobileOrTouch =
      typeof window !== "undefined" &&
      (window.matchMedia("(max-width: 1050px)").matches ||
        window.matchMedia("(hover: none)").matches);

    if (isMobileOrTouch) {
      previewArea(index);
      return;
    }

    openArea(areaId);
  }
  return (
    <section className={styles.section} id="services" aria-labelledby="services-title">
      <div className={styles.heading}>
        <div>
        <h2 id="services-title">Interventional Radiology<br /><span>across six clinical areas.</span></h2></div>
        <p>Explore our specialized interventional radiology procedures and image-guided treatments.</p>
      </div>
      <div className={styles.explorer}>
      <div className={styles.stage}>
        <div className={styles.orbit} aria-hidden="true" />
        <div className={styles.innerOrbit} aria-hidden="true" />
        <div className={styles.crosshair} aria-hidden="true" />
        <div className={styles.scan}><BodyScan /></div>
        <ul className={styles.serviceList} aria-label="Specialized clinical areas">
          {specializedProcedureCategories.map((area, index) => {
            const shortTitle = areaShortTitles[area.id] ?? area.title;
            return (
              <li
                key={area.id}
                className={`${styles.node} ${styles[`position${index}`]} ${styles[`palette${index}`]}`}
                style={{ "--orbit-start": `${((index + specializedProcedureCategories.length - 2) % specializedProcedureCategories.length) * 100 / specializedProcedureCategories.length}%` } as CSSProperties}
              >
                <button
                  type="button"
                  aria-label={`Open ${area.title} procedures page`}
                  aria-pressed={selectedIndex === index}
                  aria-controls="service-detail-panel"
                  onMouseEnter={() => previewArea(index)}
                  onFocus={() => previewArea(index)}
                  onClick={() => handleNodeClick(index, area.id)}
                  className={`${styles.service} ${cardEffects.card} ${selectedIndex === index ? styles.selected : ""}`}
                >
                  <span className={styles.icon}><ServiceMedicalIcon service={area.id} /></span>
                  <span className={styles.serviceCopy}>
                    <span data-card-text className={styles.serviceName}>{shortTitle}</span>
                    <span data-card-text className={styles.serviceLink}>{selectedIndex === index ? "Explore area" : "View details"} <ArrowUpRight size={11} /></span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className={styles.orbitHint}>Your care. At the centre.</p>
      </div>
      <aside ref={detailRef} id="service-detail-panel" className={`${styles.detailWindow} ${cardEffects.card} ${styles[`palette${selectedIndex}`]}`} aria-labelledby="service-detail-title">
        <div data-card-text className={styles.windowHeader}><span><span />SERVICE IN FOCUS</span><span>{String(selectedIndex + 1).padStart(2, "0")} <span>/ {String(specializedProcedureCategories.length).padStart(2, "0")}</span></span></div>
        <div className={styles.preview} key={`media-${selected.id}`}>
          {selectedImage ? <Image src={selectedImage.src} alt={selectedImage.alt} fill sizes="(max-width: 1050px) 90vw, 36vw" /> : <ServiceMedicalIcon service={selected.id} width={80} height={80} />}
          <div className={styles.previewShade} aria-hidden="true" /><span className={styles.previewTag}>{areaShortTitles[selected.id] ?? selected.title}</span>
        </div>
        <div className={styles.detailBody} aria-live="polite" aria-atomic="true">
          <div className={styles.detailContent} key={selected.id}>
            <div data-card-text className={styles.detailCategory}><ServiceMedicalIcon service={selected.id} width={22} height={22} /><span>Interventional Radiology</span></div>
            <h3 data-card-text id="service-detail-title">{selected.title}</h3><p data-card-text>{selected.summary}</p><p data-card-text className={styles.preparation}>{selected.procedures.map((proc) => proc.name).join(" · ")}</p>
          </div>
        </div>
        <div className={styles.detailFooter}><Link data-site-button href={`/interventional-radiology?area=${selected.id}`} className={`${styles.book} ${buttonMotion.arrowMotion}`}>View Details <ArrowRight size={17} aria-hidden="true" /></Link><Link data-card-text href="/interventional-radiology#procedure-guides">Explore All Interventional Radiology <ArrowUpRight size={14} aria-hidden="true" /></Link></div>
      </aside>
      </div>
    </section>
  );
}
