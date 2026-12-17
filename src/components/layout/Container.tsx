import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Centres content in the page column: up to 1320px of content, with a fluid
 * gutter (20px on phones, 72px on large screens) on either side.
 *
 * Use it inside <Section>. Full-bleed photography sits outside it.
 */
export function Container({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-page px-gutter", className)}
      {...props}
    />
  );
}
