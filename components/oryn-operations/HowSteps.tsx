"use client";

import { motion } from "framer-motion";
import { Gear, PlugsConnected, Wrench, type Icon } from "@phosphor-icons/react";

const ICONS: Icon[] = [Wrench, PlugsConnected, Gear];

// Three managed-service steps joined by a line that draws as it scrolls in.
export function HowSteps({ steps }: { steps: readonly string[] }) {
  return (
    <div className="relative mt-8">
      <motion.span
        aria-hidden="true"
        className="absolute left-[1.375rem] top-6 bottom-6 w-0.5 origin-top bg-linear-to-b from-accent via-teal to-warm"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "0px 0px -20% 0px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
      <ol className="relative space-y-5">
        {steps.map((step, i) => {
          const StepIcon = ICONS[i] ?? Gear;
          return (
            <motion.li
              key={step}
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-accent ring-2 ring-accent/30">
                <StepIcon size={22} weight="duotone" aria-hidden="true" />
              </span>
              <span className="text-lg font-medium text-ink">
                <span className="text-accent">{i + 1}.</span> {step}
              </span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
