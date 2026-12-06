import type { Metadata } from "next";
import { Download } from "@/components/Download";
import { latestRelease } from "@/lib/release";

export const metadata: Metadata = { title: "Download" };

export default async function Page() {
  return <Download release={await latestRelease()} />;
}
