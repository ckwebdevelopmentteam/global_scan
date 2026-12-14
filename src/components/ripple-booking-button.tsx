/*
From Uiverse.io by mi-series - https://uiverse.io/mi-series/little-frog-95
MIT License, Copyright (c) mi-series (Md Mainul Islam Satabddo)
*/
import { ActionButton } from "./site-actions";
import styles from "./ripple-booking-button.module.css";

export function RippleBookingButton({ className = "" }: { className?: string }) {
  return (
    <ActionButton className={`${styles.button} ${className}`}>
      <i className={styles.animation} aria-hidden="true" />
      Schedule a Visit
      <i className={styles.animation} aria-hidden="true" />
    </ActionButton>
  );
}
