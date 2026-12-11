import styles from "./hero.module.css";

export function HeroBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <svg className={styles.ribbonPattern} viewBox="0 0 600 1000" fill="none" focusable="false">
        <defs>
          <linearGradient id="hero-brown-ribbon" x1="120" y1="200" x2="560" y2="780" gradientUnits="userSpaceOnUse">
            <stop stopColor="#b49a67" stopOpacity=".16" />
            <stop offset=".48" stopColor="#9c7e48" stopOpacity=".07" />
            <stop offset="1" stopColor="#674d1f" stopOpacity=".16" />
          </linearGradient>
          <linearGradient id="hero-gold-ribbon" x1="300" y1="0" x2="600" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#674d1f" stopOpacity=".1" />
            <stop offset="1" stopColor="#bca779" stopOpacity=".04" />
          </linearGradient>
        </defs>
        <path d="M395-150C130 80 155 275 310 490S560 850 355 1150" stroke="url(#hero-brown-ribbon)" strokeWidth="155" />
        <path d="M340-100C235 85 370 285 740 290" stroke="url(#hero-gold-ribbon)" strokeWidth="105" />
      </svg>
    </div>
  );
}
