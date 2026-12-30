import type { Metadata } from "next";
import { Suspense } from "react";
import { InterventionalPageClient } from "@/components/interventional-page-client";
import common from "@/components/inner-pages.module.css";

export const metadata: Metadata = {
  title: "Interventional Radiology & Procedure Guides | Global Scans, Malappuram",
  description:
    "Explore minimally invasive, image-guided Interventional Radiology procedures at Dr Nisar’s Global Scans & Diagnostic Centre in Malappuram, including Guided FNAC/Biopsy, Thyroid Nodule Ablation, VABB, EVLA & Glue, UFE, and PAE.",
};

export default function InterventionalRadiologyPage() {
  return (
    <Suspense
      fallback={
        <div className={common.wrap} style={{ paddingBlock: "80px" }} role="status">
          Loading Interventional Radiology procedures…
        </div>
      }
    >
      <InterventionalPageClient />
    </Suspense>
  );
}

