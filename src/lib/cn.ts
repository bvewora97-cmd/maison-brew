type ClassValue = string | false | null | undefined;

/**
 * Joins class names and skips falsy values: cn("a", flag && "b") gives "a b".
 *
 * It does not resolve conflicts (two padding classes, say). We avoid conflicts
 * by design, with variants and props, rather than by merging.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
