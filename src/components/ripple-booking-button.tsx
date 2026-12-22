/*
From Uiverse.io by mi-series - https://uiverse.io/mi-series/little-frog-95
MIT License, Copyright (c) mi-series (Md Mainul Islam Satabddo)
*/
import { ActionButton } from "./site-actions";
import styles from "./ripple-booking-button.module.css";

export function RippleBookingButton({ className = "", label = "Schedule a Visit" }: { className?: string; label?: string }) {
  return (
    <ActionButton className={`${styles.button} ${className}`}>
      <i className={styles.animation} aria-hidden="true" />
      {label}
      <i className={styles.animation} aria-hidden="true" />
    </ActionButton>
  );
}
