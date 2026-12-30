"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { approvedInterventionalProcedures } from "@/lib/content-approvals";
import { cn } from "@/lib/utils";

const procedureMedia: Record<string, string> = {
  "Guided FNAC / Biopsy": "/images/ir-guided-biopsy.jpg",
  "Thyroid Nodule Ablation": "/images/ir-thermal-ablations.jpg",
  "Vacuum-Assisted Breast Biopsy (VABB)": "/images/ir-vabb.jpg",
  "Varicose Vein EVLA & Glue Treatment": "/images/ir-vascular.jpg",
  "Uterine Fibroid Embolization (UFE)": "/images/ir-womens-health.jpg",
  "Prostatic Artery Embolization (PAE)": "/images/ir-mens-health.jpg",
};

export function InterventionalHome() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return (
    <section
      id="interventional-radiology"
      aria-labelledby="interventional-title"
      className="relative overflow-x-clip border-y border-[var(--line)] bg-[var(--paper)] py-14 sm:py-20 lg:py-[clamp(72px,8vw,116px)]"
    >
      <div className="shell">
        <div
          className="mb-8 grid grid-cols-1 items-end gap-6 border-b border-[var(--line)] pb-8 sm:mb-10 sm:gap-8 sm:pb-10 lg:mb-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pb-12"
          data-reveal
        >
          <div>
            <span className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-background px-3.5 py-[7px] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-primary sm:mb-5 sm:text-[11px]">
              <i
                aria-hidden="true"
                className="h-[7px] w-[7px] rounded-full bg-[var(--brand-sage)]"
              />
              INTERVENTIONAL RADIOLOGY
            </span>
            <h2
              id="interventional-title"
              className="text-[clamp(32px,5vw,70px)] font-medium leading-[1.06] tracking-[-0.045em] text-[var(--ink)] sm:leading-[1.04] sm:tracking-[-0.05em]"
            >
              Beyond imaging.
              <span className="block text-primary">
                Minimally invasive care.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5">
            <p className="max-w-[48ch] text-[14.5px] leading-[1.75] text-[var(--muted)] sm:text-[15.5px] sm:leading-[1.8]">
              Many conditions that once required surgery can now be treated
              non-surgically with image guidance using X-ray, fluoroscopy,
              ultrasound, MRI, and CT—offering less risk, less pain, and faster
              recovery.
            </p>
            <Link
              href="/interventional-radiology"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[var(--button-radius)] border border-primary bg-primary px-6 py-[13px] text-sm font-medium text-primary-foreground! no-underline! transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-brown-hover)] hover:bg-[var(--brand-brown-hover)] sm:w-auto motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="text-primary-foreground">
                Explore All Procedures &amp; Categories
              </span>
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="text-primary-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-0"
              />
            </Link>
          </div>
        </div>

        <LayoutGroup id="interventional-home-bento">
          <div
            className="flex flex-col gap-5 pb-4 md:grid md:grid-cols-2 md:pb-0 lg:grid-cols-3"
            data-reveal
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {approvedInterventionalProcedures.map(
              ({ name, description, href }, index) => {
                const isActive = hoveredIndex === index;
                const imageSrc = procedureMedia[name];

                return (
                  <Link
                    href={href}
                    key={name}
                    aria-label={`Explore ${name}`}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onFocus={() => setHoveredIndex(index)}
                    onBlur={() => setHoveredIndex(null)}
                    style={{
                      top: `${88 + index * 12}px`,
                      zIndex: index + 1,
                    }}
                    className={cn(
                      "relative isolate flex min-h-[220px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-background p-5 no-underline! shadow-[0_-4px_18px_rgba(48,45,37,0.06),0_10px_24px_rgba(48,45,37,0.08)] transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] max-md:sticky sm:min-h-[260px] sm:rounded-3xl sm:p-[26px] md:static! md:z-auto! md:shadow-[0_2px_4px_#343c2a12,0_5px_15px_#343c2a18] lg:min-h-[278px] motion-reduce:transition-none",
                      "hover:border-primary hover:shadow-[0_18px_40px_rgba(103,77,31,0.22)] focus-visible:border-primary focus-visible:shadow-[0_18px_40px_rgba(103,77,31,0.22)] md:hover:-translate-y-1.5 md:focus-visible:-translate-y-1.5 motion-reduce:hover:translate-y-0",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ir-bento-hover-bg"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 320, damping: 30 }
                        }
                        className="absolute inset-0 -z-10 rounded-[23px] bg-primary"
                        aria-hidden="true"
                      />
                    )}

                    {imageSrc && (
                      <div
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute inset-0 z-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                          isActive
                            ? "scale-100 opacity-100"
                            : "scale-[1.06] opacity-0",
                        )}
                      >
                        <Image
                          src={imageSrc}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="(max-width: 680px) 100vw, (max-width: 1050px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-brown-hover)]/55 via-primary/62 to-[var(--navy)]/75" />
                      </div>
                    )}

                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex h-8 items-center justify-center rounded-full border px-3 text-[11px] font-bold tracking-[0.06em] tabular-nums transition-colors duration-300 motion-reduce:transition-none",
                          isActive
                            ? "border-secondary/35 bg-primary-foreground/15 text-secondary"
                            : "border-[var(--line)] bg-[var(--accent-soft)] text-primary",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "grid h-[38px] w-[38px] place-items-center rounded-full border transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                          isActive
                            ? "rotate-90 scale-[1.06] border-secondary bg-secondary text-secondary-foreground motion-reduce:rotate-0 motion-reduce:scale-100"
                            : "border-[var(--line)] bg-[var(--accent-soft)] text-primary",
                        )}
                      >
                        <Plus size={17} strokeWidth={1.8} />
                      </span>
                    </div>

                    <div className="relative z-10 mt-5 sm:mt-[26px]">
                      <h3
                        className={cn(
                          "text-[19px] font-medium leading-[1.24] tracking-[-0.03em] transition-colors duration-200 sm:text-[22px] motion-reduce:transition-none",
                          isActive
                            ? "text-primary-foreground"
                            : "text-[var(--ink)]",
                        )}
                      >
                        {name}
                      </h3>
                      <p
                        className={cn(
                          "mt-2.5! text-[13.5px] leading-[1.7] transition-colors duration-200 motion-reduce:transition-none",
                          isActive ? "text-secondary" : "text-[var(--muted)]",
                        )}
                      >
                        {description}
                      </p>
                    </div>

                    <div
                      className={cn(
                        "relative z-10 mt-6 flex items-center justify-between border-t pt-4 text-[13px] font-medium transition-colors duration-200 motion-reduce:transition-none",
                        isActive
                          ? "border-secondary/25 text-secondary"
                          : "border-[var(--line)] text-primary",
                      )}
                    >
                      <span>Explore procedure</span>
                      <ArrowUpRight
                        size={15}
                        aria-hidden="true"
                        className={cn(
                          "transition-transform duration-200 motion-reduce:transition-none",
                          isActive
                            ? "translate-x-[3px] -translate-y-[2px] motion-reduce:translate-0"
                            : "",
                        )}
                      />
                    </div>
                  </Link>
                );
              },
            )}
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}
