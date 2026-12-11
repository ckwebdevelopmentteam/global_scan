import type { MouseEvent } from "react";

export function handleHomeNavigation(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    window.location.pathname !== "/"
  ) {
    return;
  }

  event.preventDefault();
  window.history.replaceState(window.history.state, "", "/#home");
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  window.dispatchEvent(new Event("global-scan:home"));
}
