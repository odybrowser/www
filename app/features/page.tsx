import type { Metadata } from "next";
import { Features } from "@/components/Features";
import { inventory } from "@/lib/inventory";
import { downloadUrl } from "@/lib/release";

export const metadata: Metadata = {
  title: "Features",
  description:
    "See how to find lost tabs, preview links, organize Spaces and more. Explore the full guide to Ody for Mac.",
};

export default async function Page() {
  return <Features rows={await inventory()} download={await downloadUrl()} />;
}
