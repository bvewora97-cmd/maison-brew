import { Hanken_Grotesk, Newsreader } from "next/font/google";

/**
 * Brand serif: headlines, navigation, product names, editorial text.
 *
 * Variable font with an optical-size axis, so the browser automatically picks
 * a refined, high-contrast cut for huge headlines and a sturdier one for body
 * text (font-optical-sizing is "auto" by default).
 *
 * Italic is deliberately not loaded yet. next/font preloads every file a call
 * loads, so add `style: ["normal", "italic"]` only when a component needs it
 * (the producer quote is the likely first one).
 */
export const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

/** Functional sans: buttons, prices, captions, form fields. */
export const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});
