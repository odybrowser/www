import { Home } from "@/components/Home";
import { hasClip } from "@/lib/clips";
import { PREVIEWS } from "@/lib/features";
import { latestRelease } from "@/lib/release";
import { DOWNLOAD } from "@/lib/site";

export default async function Page() {
  const release = await latestRelease();
  const clips = PREVIEWS.map((preview) => preview.id).filter(hasClip);
  return <Home download={release?.url ?? DOWNLOAD} clips={clips} />;
}
