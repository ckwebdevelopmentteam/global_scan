"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      autoToggle: true,
      duration: 1.05,
      anchors: { offset: -24 },
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      prevent: (node) => Boolean(node.closest("dialog, [data-lenis-prevent]")),
    });
    const home = () => lenis.scrollTo(0, { immediate: true, force: true });
    window.addEventListener("global-scan:home", home);
    const frame = requestAnimationFrame(() => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (pathname === "/" && id === "home") {
        window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
      }
      const target = id ? document.getElementById(id) : null;
      lenis.scrollTo(target ?? 0, { immediate: true, force: true });
    });
    const lock = () => {
      if (document.querySelector("dialog[open]")) lenis.stop();
      else lenis.start();
    };
    const observer = new MutationObserver(lock);
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("global-scan:home", home);
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
