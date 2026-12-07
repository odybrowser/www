import type { Metadata } from "next";
import { Features } from "@/components/Features";
import { inventory } from "@/lib/inventory";
import { downloadUrl } from "@/lib/release";

export const metadata: Metadata = {
  title: "Features",
  description: "Which of Arc’s features work in Ody today, which work in part, and which aren’t built yet.",
};

export default async function Page() {
  return <Features rows={await inventory()} download={await downloadUrl()} />;
}
