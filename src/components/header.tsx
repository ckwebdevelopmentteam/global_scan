"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Brand } from "./brand";
import { RippleBookingButton } from "./ripple-booking-button";
import { handleHomeNavigation } from "@/lib/home-navigation";
import styles from "./header.module.css";

const serviceOptions = [
  {
    label: "Diagnostic Imaging",
    image: "/images/scanner-room.webp",
    alt: "Diagnostic MRI and CT imaging suite",
    href: "/services",
  },
  {
    label: "Interventional Radiology",
    image: "/images/ir-vabb-clinical.jpg",
    alt: "Interventional radiologist performing an ultrasound-guided procedure",
    href: "/interventional-radiology",
  },
];

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Facility", href: "/facility" },
  { label: "Career", href: "/careers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
export function Header({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesMenuRef = useRef<HTMLDivElement>(null);

  const isServicesActive =
    pathname === "/services" || pathname === "/interventional-radiology";

  useEffect(() => {
    setServicesOpen(false);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        servicesMenuRef.current &&
        !servicesMenuRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen]);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frame = 0;
    setHidden(false);
    setScrolled(lastY > 24);

    const update = () => {
      frame = 0;
      // Clamp overscroll so bouncing at either end cannot flip the direction.
      const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
      setScrolled(y > 24);
      if (y <= 32) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(y - lastY) >= 8) {
        setHidden(y > 120 && y > lastY);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <>
    {!overlay && <div className={styles.spacer} aria-hidden="true" />}
    <header
      className={`${styles.header} ${styles.masthead} ${scrolled ? styles.scrolled : ""} ${hidden && !open ? styles.hidden : ""}`}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setHidden(false);
      }}
    >
      <div className={styles.inner}>
        <Brand />
        <div ref={servicesMenuRef} className={styles.desktopNavShell}>
          <nav className={styles.desktopNav} aria-label="Main navigation">
            {links.map((link) => {
              if (link.href === "/services") {
                return (
                  <button
                    key={link.href}
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="desktop-services-tray"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={`${styles.navDropdownTrigger} ${
                      isServicesActive ? styles.active : ""
                    }`}
                  >
                    <span>Services</span>
                  </button>
                );
              }

              return (
                <Link
                  href={link.href}
                  key={link.href}
                  className={pathname === link.href.split("#")[0] ? styles.active : undefined}
                  aria-current={pathname === link.href.split("#")[0] ? "page" : undefined}
                  onClick={link.href === "/" ? handleHomeNavigation : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <AnimatePresence initial={false}>
            {servicesOpen && (
              <motion.div
                id="desktop-services-tray"
                role="region"
                aria-label="Service pillars"
                initial={
                  reduced
                    ? { opacity: 1 }
                    : { opacity: 0, y: -12, scaleY: 0.94 }
                }
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: -10, scaleY: 0.94 }
                }
                transition={{
                  duration: reduced ? 0 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "top center" }}
                className={styles.servicesSlideTray}
              >
                {serviceOptions.map(({ label, image, alt, href }) => {
                  const isOptionActive = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setServicesOpen(false)}
                      className={`${styles.circleOption} ${
                        isOptionActive ? styles.circleOptionActive : ""
                      }`}
                    >
                      <span className={styles.circleThumb}>
                        <Image
                          src={image}
                          alt={alt}
                          fill
                          sizes="84px"
                        />
                      </span>
                      <span className={styles.circleHeading}>{label}</span>
                    </Link>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className={styles.actions}>
          <RippleBookingButton className={styles.book} />
        </div>
        <button
          className={styles.toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className={styles.mobileNav}
          aria-label="Mobile navigation"
        >
          {links.map((link) => {
            if (link.href === "/services") {
              return (
                <div key={link.href} className={styles.mobileServicesGroup}>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className={`${styles.mobileServicesTrigger} ${
                      isServicesActive ? styles.mobileServicesTriggerActive : ""
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={
                        mobileServicesOpen ? styles.chevronRotated : undefined
                      }
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className={styles.mobileServicesCircles}>
                      {serviceOptions.map(({ label, image, alt, href }) => (
                        <Link
                          key={href}
                          href={href}
                          aria-current={pathname === href ? "page" : undefined}
                          onClick={() => {
                            setOpen(false);
                            setMobileServicesOpen(false);
                          }}
                          className={`${styles.circleOption} ${
                            pathname === href ? styles.circleOptionActive : ""
                          }`}
                        >
                          <span className={styles.circleThumb}>
                            <Image src={image} alt={alt} fill sizes="72px" />
                          </span>
                          <span className={styles.circleHeading}>{label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                href={link.href}
                key={link.href}
                aria-current={pathname === link.href.split("#")[0] ? "page" : undefined}
                onClick={(event) => {
                  setOpen(false);
                  if (link.href === "/") handleHomeNavigation(event);
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <RippleBookingButton className={styles.book} />
        </nav>
      )}
    </header>
    </>
  );
}
