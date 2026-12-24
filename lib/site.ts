import type { Metadata } from "next";

export const SITE = "https://odybrowser.com";
export const REPO = "https://github.com/odybrowser/ody";
export const DOCS = "https://odybrowser.github.io/ody/";
export const RELEASES = `${REPO}/releases`;
export const INVENTORY = `${REPO}/blob/main/docs/features/README.md`;

export function shareMetadata(path: string): Metadata {
  return {
    openGraph: {
      type: "website",
      siteName: "Ody",
      url: path,
      images: [
        {
          url: "/ody-share.jpg",
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: "Ody — Sail the web. An open-source browser for Mac. Work, Studio and Weekend Spaces beside a sailboat.",
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
