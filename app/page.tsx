import { Home } from "@/components/Home";
import { hasClip } from "@/lib/clips";
import { PREVIEWS } from "@/lib/features";
import { downloadUrl } from "@/lib/release";

export default async function Page() {
  const clips = PREVIEWS.map((preview) => preview.id).filter(hasClip);
  return <Home download={await downloadUrl()} clips={clips} />;
}
