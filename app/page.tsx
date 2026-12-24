import { Home } from "@/components/Home";
import { downloadUrl } from "@/lib/release";
import { shareMetadata } from "@/lib/site";

export const metadata = shareMetadata("/");

export default async function Page() {
  return <Home download={await downloadUrl()} />;
}
