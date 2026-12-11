/*
From Uiverse.io by vinodjangid07 - https://uiverse.io/vinodjangid07/chilly-newt-81
MIT License, Copyright (c) vinodjangid07 (Vinod Jangid)
*/
import type { ComponentPropsWithoutRef } from "react";
import { Button } from "./button";
import styles from "./compass-button.module.css";

export function CompassButton({ children = "Explore", className = "", ...props }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  return (
    <Button {...props} variant="sweep" className={`${styles.button} ${className}`}>
      <svg className={styles.icon} viewBox="0 0 512 512" height="1em" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm50.7-186.9L162.4 380.6c-19.4 7.5-38.5-11.6-31-31l55.5-144.3c3.3-8.5 9.9-15.1 18.4-18.4l144.3-55.5c19.4-7.5 38.5 11.6 31 31L325.1 306.7c-3.2 8.5-9.9 15.1-18.4 18.4zM288 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z" />
      </svg>
      {children}
    </Button>
  );
}
