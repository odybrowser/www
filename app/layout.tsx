import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import "@/styles/base.css";
import "@/styles/window.css";
import "@/styles/home.css";
import "@/styles/features.css";
import "@/styles/download.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Ody — Arc, rebuilt", template: "%s — Ody" },
  description:
    "Ody is an open-source Mac browser on Chromium that rebuilds Arc’s sidebar, Spaces, Peek and Little windows.",
};

// Scales every drawing before the first paint; Fit keeps them scaled afterwards.
const fit = `for(const e of document.querySelectorAll(".fit"))e.style.setProperty("--z",e.clientWidth/e.dataset.w)`;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{ __html: fit }} />
      </body>
    </html>
  );
}
