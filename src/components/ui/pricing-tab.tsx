"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface TabProps {
  text: string;
  selected: boolean;
  setSelected: (text: string) => void;
  discount?: boolean;
  className?: string;
}

export function Tab({ text, selected, setSelected, discount = false, className }: TabProps) {
  const reduceMotion = useReducedMotion();
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => setSelected(text)}
      className={cn(
        "relative w-fit px-4 py-2 text-sm font-semibold capitalize text-foreground transition-colors",
        discount && "flex items-center justify-center gap-2.5",
        className,
      )}
    >
      <span className="relative z-10">{text}</span>
      {selected && (
        <motion.span
          layoutId="tab"
          transition={reduceMotion ? { duration: 0 } : { type: "spring", duration: 0.4 }}
          className="absolute inset-0 z-0 rounded-full bg-background shadow-sm"
        />
      )}
      {discount && (
        <Badge variant="secondary" className={cn("relative z-10 whitespace-nowrap shadow-none", selected && "bg-muted")}>
          Save 35%
        </Badge>
      )}
    </button>
  );
}
