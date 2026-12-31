"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  Biopsy,
  BloodVessel,
  Gynecology,
  Liver,
  Prostate,
  Thyroid,
} from "healthicons-react/outline";
import {
  interventionalOverview,
  interventionalServiceAreas,
} from "@/lib/interventional";
import { cn } from "@/lib/utils";
import { ActionButton } from "./site-actions";
import { ServicePillarSwitcher } from "./service-pillar-switcher";
import cardEffects from "./service-card-effects.module.css";

const areaImages: Record<string, { src: string; alt: string }> = {
  vascular: {
    src: "/images/ir-suite-vascular.jpg",
    alt: "Vascular interventional radiology angiography suite",
  },
  "womens-health": {
    src: "/images/ir-suite-womens.jpg",
    alt: "Women's health ultrasound and interventional suite",
  },
  "non-vascular": {
    src: "/images/ir-guided-biopsy.jpg",
    alt: "Ultrasound-guided FNAC and biopsy sampling workstation",
  },
  "thermal-ablations": {
    src: "/images/ir-suite-ablation.jpg",
    alt: "Thermal ablation clinical suite and diagnostic console",
  },
  "mens-health": {
    src: "/images/ir-suite-mens.jpg",
    alt: "Men's health interventional radiology diagnostic workstation",
  },
  hepatobiliary: {
    src: "/images/ir-hepatobiliary.jpg",
    alt: "Hepatobiliary C-arm fluoroscopy and angiography suite",
  },
};

const areaIcons: Record<string, typeof BloodVessel> = {
  vascular: BloodVessel,
  "womens-health": Gynecology,
  "non-vascular": Biopsy,
  "thermal-ablations": Thyroid,
  "mens-health": Prostate,
  hepatobiliary: Liver,
};

export function InterventionalPageClient() {
  const searchParams = useSearchParams();
  const areaParam = searchParams.get("area");
  const procedureParam = searchParams.get("procedure");
  const reduced = useReducedMotion();

  const [selectedAreaId, setSelectedAreaId] = useState<string>(
    interventionalServiceAreas[0].id,
  );
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const [userInteracted, setUserInteracted] = useState(false);
  const [heroPaused, setHeroPaused] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced || userInteracted) return;
    const section = heroRef.current;
    if (!section) return;

    let visible = true;
    let timer: ReturnType<typeof setInterval> | undefined;

    const syncTimer = () => {
      clearInterval(timer);
      if (!heroPaused && visible && !document.hidden) {
        timer = setInterval(() => {
          setSelectedAreaId((current) => {
            const idx = interventionalServiceAreas.findIndex(
              (c) => c.id === current,
            );
            const next =
              interventionalServiceAreas[
                (idx + 1) % interventionalServiceAreas.length
              ];
            return next.id;
          });
        }, 4500);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        syncTimer();
      },
      { threshold: 0.2 },
    );

    syncTimer();
    observer.observe(section);
    document.addEventListener("visibilitychange", syncTimer);

    return () => {
      clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncTimer);
    };
  }, [heroPaused, reduced, userInteracted]);

  useEffect(() => {
    if (areaParam) {
      const matchedArea = interventionalServiceAreas.find(
        (cat) => cat.id === areaParam,
      );
      if (matchedArea) {
        setSelectedAreaId(matchedArea.id);
        setUserInteracted(true);
      }
    }

    if (procedureParam) {
      const parentArea = interventionalServiceAreas.find((area) =>
        area.procedures.some((proc) => proc.id === procedureParam),
      );
      if (parentArea) setSelectedAreaId(parentArea.id);
      setSelectedGuideId(procedureParam);
      setUserInteracted(true);
    } else if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.replace("#", "");
      const procParent = interventionalServiceAreas.find((area) =>
        area.procedures.some((proc) => proc.id === hash),
      );
      if (procParent) {
        setSelectedAreaId(procParent.id);
        setSelectedGuideId(hash);
        setUserInteracted(true);
      } else {
        const aMatch = interventionalServiceAreas.find((cat) => cat.id === hash);
        if (aMatch) {
          setSelectedAreaId(aMatch.id);
          setUserInteracted(true);
        }
      }
    }
  }, [areaParam, procedureParam]);

  const activeArea =
    interventionalServiceAreas.find((c) => c.id === selectedAreaId) ??
    interventionalServiceAreas[0];
  const activeAreaImage = areaImages[activeArea.id];

  function selectArea(id: string) {
    setSelectedAreaId(id);
    setSelectedGuideId(null);
    setUserInteracted(true);
  }

  return (
    <div className="overflow-x-clip bg-white">
      <ServicePillarSwitcher active="interventional" />
      <section
        ref={heroRef}
        aria-labelledby="ir-page-title"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        onFocusCapture={() => setHeroPaused(true)}
        onBlurCapture={() => setHeroPaused(false)}
        className="hidden border-b border-[var(--line)] bg-gradient-to-b from-white via-background to-[var(--paper)] py-7 pb-12 sm:block sm:py-9 sm:pb-16"
      >
        <div className="mx-auto w-[min(1320px,calc(100%-32px))] sm:w-[min(1320px,calc(100%-48px))] lg:w-[min(1320px,calc(100%-96px))]">
          <nav
            className="mb-5 flex items-center gap-2.5 text-xs text-[var(--muted)] sm:mb-7"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <span>Interventional Radiology</span>
          </nav>

          <LayoutGroup id="ir-hero-selector">
            <div className="mb-7 rounded-2xl border border-[var(--line)] bg-[var(--accent-soft)] p-2 shadow-[0_4px_18px_rgba(48,45,37,0.04)] sm:p-2.5">
              <div
                className="flex flex-nowrap gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:grid-cols-6"
                role="group"
                aria-label="Select clinical area"
              >
                {interventionalServiceAreas.map((area, index) => {
                  const isSelected = area.id === activeArea.id;
                  const Icon = areaIcons[area.id] ?? BloodVessel;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => selectArea(area.id)}
                      className={cn(
                        "group relative flex min-w-[168px] shrink-0 items-center gap-3 rounded-xl! border px-3.5 py-3 text-left transition duration-200 sm:min-w-0 motion-reduce:transition-none",
                        isSelected
                          ? "border-primary text-primary-foreground! shadow-[0_10px_24px_rgba(103,77,31,0.22)]"
                          : "border-transparent bg-background/85 text-[var(--ink)]! hover:-translate-y-0.5 hover:border-primary/40 hover:bg-background motion-reduce:hover:translate-y-0",
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="ir-hero-area-pill"
                          transition={
                            reduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 360, damping: 30 }
                          }
                          className="absolute inset-0 z-0 overflow-hidden rounded-[11px] bg-gradient-to-br from-primary to-[var(--brand-brown-hover)]"
                          aria-hidden="true"
                        >
                          {!reduced && !heroPaused && !userInteracted && (
                            <motion.span
                              key={`progress-${activeArea.id}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 4.5, ease: "linear" }}
                              style={{ transformOrigin: "left center" }}
                              className="absolute inset-x-2 bottom-1 h-[2px] rounded-full bg-secondary/80"
                            />
                          )}
                        </motion.span>
                      )}
                      <span
                        className={cn(
                          "relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-colors",
                          isSelected
                            ? "border-secondary/35 bg-primary-foreground/15 text-secondary"
                            : "border-[var(--line)] bg-[var(--accent-soft)] text-primary group-hover:bg-primary group-hover:text-primary-foreground",
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="relative z-10 min-w-0">
                        <span
                          className={cn(
                            "block text-[10px] font-bold tracking-[0.1em]",
                            isSelected
                              ? "text-secondary"
                              : "text-muted-foreground",
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <strong
                          className={cn(
                            "block truncate text-[13.5px] font-semibold leading-[1.25]",
                            isSelected
                              ? "text-primary-foreground"
                              : "text-[var(--ink)] group-hover:text-primary",
                          )}
                        >
                          {area.shortTitle}
                        </strong>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </LayoutGroup>

          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeArea.id}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: reduced ? 0 : 0.2, ease: "easeOut" }}
              >
                <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-background px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-primary sm:text-[11px]">
                  <i
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--brand-sage)]"
                  />
                  {interventionalOverview.eyebrow} ·{" "}
                  {activeArea.shortTitle.toUpperCase()}
                </p>
                <h1
                  id="ir-page-title"
                  className="text-[clamp(26px,3.1vw,44px)] font-medium leading-[1.1] tracking-[-0.035em] text-[var(--ink)]"
                >
                  {activeArea.title}{" "}
                  <span className="text-primary">Procedures.</span>
                </h1>
                <p className="mt-3! text-[17px] font-medium leading-[1.45] text-primary">
                  {activeArea.tagline}.
                </p>
                <p className="mt-3.5! max-w-[54ch] text-[15px] leading-[1.75] text-[var(--muted)]">
                  {activeArea.summary}
                </p>
                <ul
                  className="mt-5 flex flex-wrap gap-2"
                  aria-label={`${activeArea.title} procedures`}
                >
                  {activeArea.procedures.map((proc) => (
                    <li key={proc.id}>
                      <a
                        href={`#${proc.id}`}
                        onClick={() => setSelectedGuideId(proc.id)}
                        className="group inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-background px-3.5 py-[7px] text-[12.5px] font-medium text-[var(--ink)]! no-underline! transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground! motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      >
                        <Check
                          size={14}
                          strokeWidth={2.2}
                          aria-hidden="true"
                          className="shrink-0 text-primary transition-colors group-hover:text-secondary"
                        />
                        <span>{proc.name}</span>
                        <ArrowUpRight
                          size={13}
                          aria-hidden="true"
                          className="opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <ActionButton
                    scan={
                      activeArea.procedures[0]?.bookingScan ??
                      activeArea.procedures[0]?.name ??
                      activeArea.shortTitle
                    }
                    className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--button-radius)] border border-primary bg-primary px-[22px] py-[11px] text-sm font-medium text-primary-foreground! transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-brown-hover)] hover:bg-[var(--brand-brown-hover)] sm:w-auto motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <span className="inline-flex items-center gap-2 text-primary-foreground">
                      Book {activeArea.shortTitle} Consultation{" "}
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </ActionButton>
                  <a
                    href="#procedure-guides"
                    className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--button-radius)] border border-[var(--line)] bg-background px-5 py-[11px] text-sm font-medium text-primary! no-underline! transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-[var(--accent-soft)] sm:w-auto motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    Explore Procedure Guides{" "}
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="group rounded-2xl bg-gradient-to-br from-primary to-[var(--brand-brown-hover)] p-3.5 text-primary-foreground shadow-[0_24px_52px_rgba(103,77,31,0.22)] sm:rounded-[26px] sm:p-[18px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeArea.id}
                  initial={reduced ? { opacity: 1 } : { opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? { opacity: 1 } : { opacity: 0.4 }}
                  transition={{ duration: reduced ? 0 : 0.22 }}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[var(--navy)]"
                >
                  <Image
                    src={activeAreaImage.src}
                    alt={activeAreaImage.alt}
                    fill
                    loading="eager"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    sizes="(max-width: 1050px) 100vw, 45vw"
                  />
                </motion.div>
              </AnimatePresence>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`highlights-${activeArea.id}`}
                  initial={reduced ? { opacity: 1 } : { opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? { opacity: 1 } : { opacity: 0.4 }}
                  transition={{ duration: reduced ? 0 : 0.2 }}
                  className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                >
                  {activeArea.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[14px] border border-secondary/20 bg-primary-foreground/10 px-[13px] py-3 transition duration-200 hover:-translate-y-0.5 hover:border-secondary/45 hover:bg-primary-foreground/16 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      <span className="mb-[5px] block text-[10px] font-semibold uppercase tracking-[0.1em] text-secondary">
                        {item.label}
                      </span>
                      <strong className="block text-xs font-medium leading-[1.45] text-primary-foreground">
                        {item.value}
                      </strong>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section
        id="procedure-guides"
        aria-labelledby="ir-guides-title"
        className="scroll-mt-[84px] border-b border-[var(--line)] bg-[var(--paper)] py-10 sm:py-16 lg:py-20"
      >
        <div className="mx-auto w-[min(1320px,calc(100%-32px))] sm:w-[min(1320px,calc(100%-48px))] lg:w-[min(1320px,calc(100%-96px))]">
          {/* Mobile specialty switcher so mobile users can also switch treatments */}
          <div className="mb-6 sm:hidden">
            <div
              className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              role="group"
              aria-label="Select clinical area"
            >
              {interventionalServiceAreas.map((area) => {
                const isSelected = area.id === activeArea.id;
                const Icon = areaIcons[area.id] ?? BloodVessel;
                return (
                  <button
                    key={area.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectArea(area.id)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground! shadow-[0_6px_16px_rgba(103,77,31,0.2)]"
                        : "border-[var(--line)] bg-background text-[var(--ink)]!",
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{area.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeArea.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: "easeOut" }}
            >
              <div className="mb-8 flex flex-col items-start justify-between gap-3 lg:flex-row lg:items-end lg:gap-8">
                <div>
                  <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                    <i
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--brand-sage)]"
                    />{" "}
                    PROCEDURE GUIDES · {activeArea.shortTitle.toUpperCase()}
                  </p>
                  <h2
                    id="ir-guides-title"
                    className="text-[clamp(30px,3.3vw,44px)] font-medium leading-[1.1] tracking-[-0.04em] text-[var(--ink)]"
                  >
                    {activeArea.shortTitle}{" "}
                    <span className="text-primary">procedures &amp; care.</span>
                  </h2>
                </div>
                <p className="max-w-[44ch] text-[14.5px] leading-[1.75] text-[var(--muted)]">
                  {activeArea.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
                {activeArea.procedures.map((proc) => {
                  const isHighlighted = selectedGuideId === proc.id;

                  return (
                    <article
                      key={proc.id}
                      id={proc.id}
                      aria-pressed={isHighlighted || undefined}
                      onMouseEnter={() => setSelectedGuideId(null)}
                      className={cn(
                        cardEffects.card,
                        "group flex scroll-mt-24 flex-col overflow-hidden rounded-[20px] border",
                      )}
                    >
                      <div className="relative h-[214px] w-full overflow-hidden bg-[var(--accent-soft)]">
                        <Image
                          src={proc.image}
                          alt={proc.imageAlt}
                          fill
                          className="object-cover object-[center_20%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                        />
                      </div>

                      <div className="flex flex-1 flex-col items-start p-6">
                        <h3
                          data-card-text
                          className="text-[22px] font-medium leading-[1.22] tracking-[-0.035em] text-[var(--ink)]"
                        >
                          {proc.name}
                        </h3>
                        <p
                          data-card-text
                          className="mt-3! mb-6 text-sm leading-[1.75] text-[var(--muted)]"
                        >
                          {proc.summary}
                        </p>

                        <div className="mt-auto">
                          <ActionButton
                            variant="default"
                            scan={proc.bookingScan ?? proc.name}
                            data-card-action
                            label={`Request a consultation for ${proc.name}`}
                            className="inline-flex items-center gap-1.5 rounded-[var(--button-radius)] border border-primary bg-primary px-4! py-2.5! text-[13px]! font-medium text-primary-foreground! transition duration-300 group-hover:border-primary-foreground group-hover:bg-primary-foreground group-hover:text-primary!"
                          >
                            <span
                              data-card-action
                              className="inline-flex items-center gap-1.5 text-primary-foreground group-hover:text-primary"
                            >
                              Request Consultation{" "}
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </span>
                          </ActionButton>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
