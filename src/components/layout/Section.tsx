import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const tones = {
  charcoal: "bg-charcoal",
  espresso: "bg-espresso",
} as const;

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  /**
   * Background step. Alternate these down the page so sections change by tone
   * rather than by borders.
   */
  tone?: keyof typeof tones;
  /** Drops the vertical padding, for full-bleed sections such as the hero. */
  flush?: boolean;
};

export function Section({
  tone = "charcoal",
  flush = false,
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("relative", tones[tone], !flush && "py-section", className)}
      {...props}
    />
  );
}
