"use client";

import * as React from "react";
import { LayoutGroup } from "framer-motion";
import { Tab } from "@/components/ui/pricing-tab";

export function TabDemo() {
  const [selected, setSelected] = React.useState("Book an appointment");
  const id = React.useId();
  return (
    <LayoutGroup id={id}>
      <div className="flex w-fit rounded-full bg-muted p-1" role="group" aria-label="Booking type">
        {["Book an appointment", "Doctor appointment"].map((text) => (
          <Tab key={text} text={text} selected={selected === text} setSelected={setSelected} />
        ))}
      </div>
    </LayoutGroup>
  );
}
