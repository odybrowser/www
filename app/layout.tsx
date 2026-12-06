import * as stylex from "@stylexjs/stylex";
import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { color, font, media } from "@/styles/tokens.stylex";
import "@/styles/global.css";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const sans = DM_Sans({ subsets: ["latin"], axes: ["opsz"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Ody — A space for work. A space for you.", template: "%s — Ody" },
  description:
    "Ody is an open-source Mac browser on Chromium with a place for your tabs, your links, and whatever’s playing.",
};

const styles = stylex.create({
  html: {
    scrollBehavior: { default: "smooth", [media.calm]: "auto" },
    WebkitTextSizeAdjust: "100%",
  },
  body: {
    margin: 0,
    backgroundColor: color.paper,
    color: color.ink,
    fontFamily: font.sans,
    WebkitFontSmoothing: "antialiased",
  },
});

// Scales every drawing before the first paint; Fit keeps them scaled afterwards.
const fit = `for(const e of document.querySelectorAll("[data-w]"))e.style.setProperty("--z",e.clientWidth/e.dataset.w)`;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${stylex.props(styles.html).className}`}>
      <body {...stylex.props(styles.body)}>
        {children}
        <script dangerouslySetInnerHTML={{ __html: fit }} />
      </body>
    </html>
  );
}
