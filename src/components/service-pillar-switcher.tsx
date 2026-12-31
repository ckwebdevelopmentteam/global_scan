import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ActivePillar = "diagnostics" | "interventional";

const pillars = [
  {
    id: "diagnostics" as const,
    href: "/services",
    eyebrow: "01 · DIAGNOSTIC IMAGING",
    title: "Diagnostic Services",
    description:
      "1.5 Tesla MRI, 128-slice CT, Ultrasound (USG), Mammography, ECHO & Digital X-ray.",
    image: "/images/scanner-room.webp",
    alt: "Diagnostic MRI and CT scanning suite at Global Scans",
  },
  {
    id: "interventional" as const,
    href: "/interventional-radiology",
    eyebrow: "02 · MINIMALLY INVASIVE",
    title: "Interventional Radiology",
    description:
      "Image-guided FNAC/Biopsy, Thyroid Ablation, VABB, EVLA & Glue, UFE & PAE.",
    image: "/images/ir-vabb-clinical.jpg",
    alt: "Interventional radiologist performing an ultrasound-guided procedure",
  },
];

export function ServicePillarSwitcher({ active }: { active: ActivePillar }) {
  return (
    <section
      aria-label="Choose service category"
      className="border-b border-[var(--line)] bg-[var(--paper)] py-5 sm:py-7"
    >
      <div className="mx-auto w-[min(1320px,calc(100%-32px))] sm:w-[min(1320px,calc(100%-48px))] lg:w-[min(1320px,calc(100%-96px))]">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-primary">
            <i
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--brand-sage)]"
            />
            TWO SPECIALIST SERVICE PILLARS
          </span>
          <span className="text-xs text-[var(--muted)]">
            Switch between Diagnostic Imaging &amp; Interventional Radiology
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {pillars.map(({ id, href, eyebrow, title, description, image, alt }) => {
            const isCurrent = active === id;
            return (
              <Link
                key={id}
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "group relative isolate flex items-center gap-4 overflow-hidden rounded-2xl border p-3.5 no-underline! transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-5 sm:p-4 motion-reduce:transition-none",
                  isCurrent
                    ? "border-primary bg-primary text-primary-foreground! shadow-[0_16px_36px_rgba(103,77,31,0.22)]"
                    : "border-[var(--line)] bg-background text-[var(--ink)]! shadow-[0_4px_14px_rgba(48,45,37,0.04)] hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_14px_30px_rgba(103,77,31,0.12)] motion-reduce:hover:translate-y-0",
                )}
              >
                {isCurrent && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10"
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      className="object-cover opacity-20"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/88 to-[var(--brand-brown-hover)]/82" />
                  </div>
                )}

                <div
                  className={cn(
                    "relative h-[88px] w-[88px] shrink-0 overflow-hidden rounded-xl border sm:h-[104px] sm:w-[116px]",
                    isCurrent
                      ? "border-secondary/35 bg-[var(--navy)]"
                      : "border-[var(--line)] bg-[var(--accent-soft)]",
                  )}
                >
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    sizes="120px"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "text-[10px] font-semibold uppercase tracking-[0.12em]",
                        isCurrent ? "text-secondary" : "text-[var(--muted)]",
                      )}
                    >
                      {eyebrow}
                    </span>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold transition-colors",
                        isCurrent
                          ? "bg-secondary text-secondary-foreground"
                          : "border border-[var(--line)] bg-[var(--accent-soft)] text-primary group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground",
                      )}
                    >
                      {isCurrent ? "Viewing" : "Explore"}
                      {!isCurrent && (
                        <ArrowUpRight
                          size={12}
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      )}
                    </span>
                  </div>

                  <strong
                    className={cn(
                      "mt-1.5 block text-[17px] font-medium leading-[1.25] tracking-[-0.025em] sm:text-[19px]",
                      isCurrent ? "text-primary-foreground" : "text-[var(--ink)]",
                    )}
                  >
                    {title}
                  </strong>
                  <p
                    className={cn(
                      "mt-1.5! line-clamp-2 text-[12.5px] leading-[1.55] sm:text-[13px]",
                      isCurrent ? "text-secondary" : "text-[var(--muted)]",
                    )}
                  >
                    {description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
