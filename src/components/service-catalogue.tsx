"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Activity, Search } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { catalogueServices as services } from "@/lib/clinic";
import { ActionButton } from "./site-actions";
import styles from "./inner-pages.module.css";
import cardEffects from "./service-card-effects.module.css";

const categories = [
  { id: "all", label: "All services", serviceIds: services.map((service) => service.id) },
  { id: "general-diagnostics", label: "General Diagnostics", serviceIds: ["mri", "ct", "ultrasound", "xray"] },
  { id: "heart-health", label: "Heart Health", serviceIds: ["echo"] },
  { id: "womens-health", label: "Women’s Health", serviceIds: ["ultrasound", "mammography"] },
];

export function ServiceCatalogue() {
  const searchParams = useSearchParams();
  const category = categories.find((item) => item.id === searchParams.get("category")) ?? categories[0];
  function selectCategory(id: string) {
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", id);
    window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }
  const [query, setQuery] = useState("");
  const reduced = useReducedMotion();
  const results = useMemo(() => services.filter((service) =>
    category.serviceIds.includes(service.id) &&
    `${service.name} ${service.tag}`.toLowerCase().includes(query.trim().toLowerCase()),
  ), [category, query]);

  return (
    <section className={`${styles.wrap} ${styles.catalogue}`} id="all-services" aria-labelledby="catalogue-title">
      <div className={styles.catalogueTop}>
        <div><p className={styles.kicker}>FIND YOUR NEXT STEP</p><h2 id="catalogue-title">Explore our services.</h2></div>
        <label className={styles.search}><Search size={18} aria-hidden="true" /><input aria-label="Search diagnostic services" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for a scan" /></label>
      </div>
      <div className={styles.filters} aria-label="Filter services by category">{categories.map((item) => <button key={item.id} type="button" aria-pressed={category.id === item.id} onClick={() => selectCategory(item.id)}>{item.label}</button>)}</div>
      <p className={styles.resultCount} role="status">{results.length} {results.length === 1 ? "service" : "services"} available to explore</p>
      <div className={styles.serviceGrid}>
        <AnimatePresence mode="popLayout" initial={false}>
          {results.map((service) => (
            <motion.article layout={!reduced} initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .25 }} className={`${styles.serviceCard} ${cardEffects.card}`} key={service.id} id={service.id}>
              <div className={styles.serviceCardImage}>
                {service.image ? <Image src={service.image} alt={service.alt ?? service.name} fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw" /> : <div className={styles.serviceArtwork}><Activity size={90} strokeWidth={.8} aria-hidden="true" /></div>}
                <span>{service.tag}</span>
              </div>
              <div className={styles.serviceCardBody}><h3 data-card-text>{service.name}</h3><p data-card-text>{service.detail}</p><ActionButton scan={service.name} label={`Get an Appointment for ${service.name}`} className={styles.serviceCardAction}>Get an Appointment</ActionButton></div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      {results.length === 0 && <div className={styles.empty}><p>No services match your search.<br />Try a different term or explore all services.</p><button className={styles.secondary} onClick={() => { setQuery(""); selectCategory("all"); }}>Show all services</button></div>}
    </section>
  );
}
