"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Brand } from "./brand";
import { RippleBookingButton } from "./ripple-booking-button";
import { handleHomeNavigation } from "@/lib/home-navigation";
import styles from "./header.module.css";
const links = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/services" },
  { label: "Facility", href: "/facility" },
  { label: "Career", href: "/careers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
export function Header({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
      className={`${styles.header} ${overlay ? styles.overlay : ""} ${scrolled ? styles.scrolled : ""} ${hidden && !open ? styles.hidden : ""}`}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setHidden(false);
      }}
    >
      <div className={styles.inner}>
        <Brand />
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              className={pathname === link.href.split("#")[0] ? styles.active : undefined}
              aria-current={pathname === link.href.split("#")[0] ? "page" : undefined}
              onClick={link.href === "/#home" ? handleHomeNavigation : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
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
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              aria-current={pathname === link.href.split("#")[0] ? "page" : undefined}
              onClick={(event) => {
                setOpen(false);
                if (link.href === "/#home") handleHomeNavigation(event);
              }}
            >
              {link.label}
            </Link>
          ))}
          <RippleBookingButton className={styles.book} />
        </nav>
      )}
    </header>
    </>
  );
}
