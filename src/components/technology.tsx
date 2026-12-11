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
  caption: "MRI SCANNING · A CLOSER LOOK",
};

const features = [
  {
    id: "imaging", label: "Imaging detail", subtitle: "The technology behind your scan", Icon: ImagingDetailIcon,
    x: "51%", y: "44%", title: "A clearer view starts here.",
    copy: "Explore our 1.5 Tesla MRI suite. Speak with our team about your referral, preparation, and the examination recommended by your doctor.",
    media: mriMedia,
  },
  {
    id: "comfort", label: "Patient comfort", subtitle: "Space for a more considered visit", Icon: HeartHandshake,
    x: "28%", y: "73%", title: "Room to feel more at ease.",
    copy: "A little familiarity can make a difference. Ask us about the scanning space, what to expect, and the support available before your visit.",
    media: {
      src: "/videos/patient-comfort.mp4",
      poster: "/videos/patient-comfort-poster.webp",
      description: "A bright treatment room with a reclining patient chair",
      caption: "SPACES FOR CARE · A CLOSER LOOK",
    },
  },
  {
    id: "guidance", label: "Expert guidance", subtitle: "People to help with your next step", Icon: MessagesSquare,
    x: "74%", y: "27%", title: "Good care begins with a conversation.",
    copy: "From preparation to collecting your report, bring your questions to our team. We’ll help you understand the next step in your visit.",
    media: {
      src: "/videos/expert-guidance.mp4",
      poster: "/videos/expert-guidance-poster.webp",
      description: "A doctor reviewing diagnostic scan images on a monitor",
      caption: "UNDERSTANDING THE IMAGE · A CLOSER LOOK",
    },
  },
];

export function Technology() {
  const [active, setActive] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const videoFrameRef = useRef<HTMLDivElement>(null);
  const current = features[active];
  function selectFeature(index: number) {
    setActive(index);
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
      updatePlayback();
    }, { threshold: .1 });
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
          <div><p className={styles.eyebrow}>A LOOK INSIDE GLOBAL SCANS</p><h2 id="technology-title">Behind the image.<br /><span>Care in every detail.</span></h2></div>
          <p className={styles.introCopy}>Get to know the space around your scan.<br />Three perspectives. One thoughtful experience.</p>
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
                autoPlay={index === active} muted loop playsInline
                preload={index === active ? "auto" : "metadata"}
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
                <Link data-site-button href="/facility">Explore our facility <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
            <span className={styles.provenance}>{current.media.caption}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
