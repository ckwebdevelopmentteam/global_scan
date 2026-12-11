"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./brand.module.css";
import { handleHomeNavigation } from "@/lib/home-navigation";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/#home"
      className={`brand ${styles.brand} ${light ? `brand-light ${styles.light}` : ""}`}
      aria-label="Global Scans home"
      onClick={handleHomeNavigation}
    >
      <Image src="/images/global-scans-logo-transparent.png" alt="Dr. Nisar’s Global Scans & Diagnostic Centre" width={1254} height={1254} sizes="84px" className={styles.logo} />
    </Link>
  );
}
