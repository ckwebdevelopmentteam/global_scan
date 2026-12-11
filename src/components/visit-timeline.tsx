"use client";

import { useEffect, useRef, useState } from "react";
import { Timeline, TimelineHeader, TimelineIndicator, TimelineItem, TimelineSeparator } from "./reui/timeline";
import styles from "./visit-timeline.module.css";

/** Line-only adaptation of REUI's c-timeline-8 horizontal timeline. */
export function VisitTimeline() {
  const container = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(1);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    let visible = false;
    const update = () => {
      clearInterval(timer);
      if (preference.matches) { setStep(4); return; }
      if (visible && !document.hidden) {
        timer = setInterval(() => setStep((current) => current === 4 ? 1 : current + 1), 1800);
      }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: .5 });
    observer.observe(element);
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div ref={container} className={styles.animation} aria-hidden="true">
      <Timeline value={step} orientation="horizontal" className={styles.track}>
        {[1, 2, 3, 4].map((number) => (
          <TimelineItem key={number} step={number}>
            <TimelineHeader>
              <TimelineSeparator />
              <TimelineIndicator />
            </TimelineHeader>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  );
}
