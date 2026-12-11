/*
From Uiverse.io by ke1221 - https://uiverse.io/ke1221/ancient-walrus-24
MIT License, Copyright (c) ke1221
*/
import type { ComponentPropsWithoutRef } from "react";
import styles from "./raised-button.module.css";
import sweepStyles from "./sweep-button.module.css";

export type ButtonVariant = "default" | "raised" | "sweep";

function variantClass(variant: ButtonVariant) {
  return variant === "raised" ? styles.raised : variant === "sweep" ? sweepStyles.sweep : "";
}

type ButtonProps = (
  | (ComponentPropsWithoutRef<"button"> & { href?: never })
  | (ComponentPropsWithoutRef<"a"> & { href: string })
) & { variant?: ButtonVariant };

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant = "raised", className = "", ...rest } = props;
    return <a {...rest} data-site-button className={`${className} ${variantClass(variant)}`} />;
  }
  const { variant = "raised", className = "", type = "button", ...rest } = props;
  return <button {...rest} data-site-button type={type} className={`${className} ${variantClass(variant)}`} />;
}
