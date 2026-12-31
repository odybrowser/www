import type { Metadata } from "next";
import { Privacy } from "@/components/Privacy";
import { downloadUrl } from "@/lib/release";
import { shareMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...shareMetadata("/privacy/"),
  title: "Privacy and usage data",
  description: "What Ody reports, what stays on your Mac, how to turn reporting off and how to request deletion.",
};

export default async function Page() {
  return <Privacy download={await downloadUrl()} />;
}
