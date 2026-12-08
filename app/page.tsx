import { Home } from "@/components/Home";
import { downloadUrl } from "@/lib/release";

export default async function Page() {
  return <Home download={await downloadUrl()} />;
}
