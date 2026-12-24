import type { Metadata } from "next";
import { Features } from "@/components/Features";
import { inventory } from "@/lib/inventory";
import { downloadUrl } from "@/lib/release";

export const metadata: Metadata = {
  title: "Features",
  description: "Explore Ody with inline demos and search for features, shortcuts and support details.",
};

export default async function Page() {
  return <Features rows={await inventory()} download={await downloadUrl()} />;
}
