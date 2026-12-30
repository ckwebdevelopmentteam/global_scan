// From Uiverse.io by Admin12121 - https://uiverse.io/Admin12121/little-catfish-39
// MIT License, Copyright (c) Admin12121 (Admin12121)
"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, HeartHandshake, MessagesSquare } from "lucide-react";
import { ImagingDetailIcon } from "./imaging-detail-icon";
import styles from "./technology.module.css";

const mriMedia = {
  src: "/videos/scanner-showcase.mp4",
  poster: "/videos/scanner-showcase-poster.webp",
  description: "A radiology professional preparing a patient for an MRI scan",
  caption: "IMAGING TECHNOLOGY · ILLUSTRATIVE VIDEO",
};

const features = [
  {
    id: "imaging", label: "Imaging Technology", subtitle: "Early accurate diagnosis", Icon: ImagingDetailIcon,
    x: "51%", y: "44%", title: "Early accurate diagnosis with advanced systems.",
    copy: "Equipped with 1.5 Tesla MRI and 128-slice CT alongside ultrasound, mammography, echocardiography, and digital X-ray for reliable diagnostic clarity.",
    media: mriMedia,
  },
  {
    id: "comfort", label: "Interventional Radiology", subtitle: "Minimally invasive, non-surgical care", Icon: HeartHandshake,
    x: "28%", y: "73%", title: "Safer, faster alternatives to surgery.",
    copy: "Board-certified interventional radiologists treat vascular and non-vascular conditions under X-ray, fluoroscopy, ultrasound, MRI, and CT guidance—with less risk, less pain, and faster recovery.",
    media: {
      src: "/videos/patient-comfort-ultrasound.mp4",
      poster: "/videos/patient-comfort-ultrasound-poster.webp",
      description: "A healthcare professional operating ultrasound controls during a patient examination",
      caption: "INTERVENTIONAL RADIOLOGY · ILLUSTRATIVE VIDEO",
    },
  },
  {
    id: "guidance", label: "Patient Facilities", subtitle: "Second Floor, Medimall · Malappuram", Icon: MessagesSquare,
    x: "74%", y: "27%", title: "Expert care across the Malabar region.",
    copy: "From our centre on Valiyavaramba Road in Malappuram, our experienced team delivers cutting-edge diagnostic and interventional care with compassion, precision, and excellence.",
    media: {
      src: "/videos/expert-guidance.mp4",
      poster: "/videos/expert-guidance-poster.webp",
      description: "A doctor reviewing diagnostic scan images on a monitor",
      caption: "PATIENT FACILITIES · ILLUSTRATIVE VIDEO",
    },
  },
];

export function Technology() {
  const [active, setActive] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const videoFrameRef = useRef<HTMLDivElement>(null);
  const current = features[active];
  function selectFeature(index: number) {
    setActive(index);
    setHasEntered(true);
    if ((videoRefs.current[index]?.readyState ?? 0) >= 2) setDisplayed(index);
  }
  useEffect(() => {
    const frame = videoFrameRef.current;
    if (!frame) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const updatePlayback = () => {
      videoRefs.current.forEach((video, index) => {
        if (!video) return;
        if (index === active && visible && !preference.matches && !document.hidden) void video.play().catch(() => {});
        else video.pause();
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (entry.isIntersecting) setHasEntered(true);
      updatePlayback();
    }, { rootMargin: "250px 0px", threshold: .1 });
    updatePlayback();
    observer.observe(frame);
    preference.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      videoRefs.current.forEach((video) => video?.pause());
    };
  }, [active]);
  const Icon = current.Icon;

  return (
    <section className={styles.section} id="technology" aria-labelledby="technology-title">
      <div className="shell">
        <div className={styles.intro} data-reveal>
          <div><h2 id="technology-title">Technology that<br /><span>brings clarity.</span></h2></div>
          <p className={styles.introCopy}>Explore the imaging systems and dedicated clinical facilities behind our diagnostic services.</p>
        </div>
        <div className={styles.showcase}>
          <div className={styles.photo}>
            <div className={styles.videoFrame} ref={videoFrameRef}>
              {features.map((feature, index) => <video
                key={feature.id}
                ref={(element) => { videoRefs.current[index] = element; }}
                className={`${styles.video} ${index === displayed ? styles.videoVisible : ""}`}
                src={feature.media.src}
                poster={feature.media.poster}
                width={1920} height={1080}
                autoPlay={index === active && hasEntered} muted loop playsInline
                preload={index === active && hasEntered ? "auto" : "none"}
                aria-label={feature.media.description}
                aria-hidden={index !== displayed}
                data-visible={index === displayed}
                onLoadedData={() => { if (index === active) setDisplayed(index); }}
              />)}
            </div>
            <div className={styles.photoShade} aria-hidden="true" />
            {current.media.src === mriMedia.src && <div className={styles.specification}><strong>1.5<span>T</span></strong><span>MRI technology</span></div>}
            {features.map((feature, index) => (
              <button type="button" key={feature.id} className={`${styles.hotspot} ${index === active ? styles.activeHotspot : ""}`} style={{ left: feature.x, top: feature.y, "--hotspot-y": `${parseFloat(feature.y) * 3.2}px` } as CSSProperties} aria-label={`View ${feature.label.toLowerCase()}`} aria-pressed={index === active} aria-controls="technology-description" onClick={() => selectFeature(index)}><span>{String(index + 1).padStart(2, "0")}</span></button>
            ))}
            <div className={styles.mobileSelectors} role="group" aria-label="Explore our facility">
              {features.map((feature, index) => (
                <button type="button" key={feature.id} aria-pressed={index === active} aria-controls="technology-description" onClick={() => selectFeature(index)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>{feature.label}
                </button>
              ))}
            </div>
            <div className={styles.detailCard} id="technology-description" aria-live="polite" aria-atomic="true">
              <div className={styles.hoverColorBubble} aria-hidden="true" />
              <div className={styles.cardContent} key={current.id}>
                <div className={styles.cardTop}><span className={styles.featureIcon}><Icon width={30} height={30} strokeWidth={1.35} aria-hidden="true" /></span><span>{current.label}</span><small>{String(active + 1).padStart(2, "0")} / 03</small></div>
                <h3>{current.title}</h3><p>{current.copy}</p>
                <Link data-site-button href="/facility">Explore Our Facilities <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
            <span className={styles.provenance}>{current.media.caption}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
