import * as stylex from "@stylexjs/stylex";
import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { AppearanceProvider } from "@/components/Appearance";
import { initialTheme } from "@/components/Appearance/theme";
import { SITE } from "@/lib/site";
import "@/styles/global.css";
import { styles } from "./styles";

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
  title: { default: "Ody — Sail the web.", template: "%s — Ody" },
  description: "Ody is an open-source Mac browser built on Chromium with separate Spaces for work and weekends.",
};

// Scales every drawing before the first paint; Fit keeps them scaled afterwards.
const fit = `for(const e of document.querySelectorAll("[data-w]"))e.style.setProperty("--z",e.clientWidth/e.dataset.w)`;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable} ${stylex.props(styles.html).className}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
      </head>
      <body {...stylex.props(styles.body)}>
        <AppearanceProvider>{children}</AppearanceProvider>
        <script dangerouslySetInnerHTML={{ __html: fit }} />
      </body>
    </html>
  );
}
