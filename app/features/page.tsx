import type { Metadata } from "next";
import { Features } from "@/components/Features";
import { downloadUrl } from "@/lib/release";
import { shareMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...shareMetadata("/features/"),
  title: "Features",
  description: "See how to find lost tabs, preview links, organize Spaces and more. Watch short demos of Ody for Mac.",
};

export default async function Page() {
  return <Features download={await downloadUrl()} />;
}
