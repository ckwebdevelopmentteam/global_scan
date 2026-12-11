"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./service-explorer.module.css";

export function BodyScan() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
      <Image
        src={playing ? "/animations/body-scan.webp" : "/animations/body-scan-still.webp"}
        alt="Whole-body scan showing a sequence of cross-sectional images"
        width={666}
        height={1374}
        unoptimized
        className={styles.animation}
      />
  );
}
