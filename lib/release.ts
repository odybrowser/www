import { RELEASES } from "@/lib/site";

const LATEST = "https://api.github.com/repos/odybrowser/ody/releases/latest";

/** The disk image of the newest ody release, or the releases page before there is one. */
export async function downloadUrl(): Promise<string> {
  // The token only raises the rate limit, which runners sharing an address can reach.
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(LATEST, {
    headers: { Accept: "application/vnd.github+json", ...(token && { Authorization: `Bearer ${token}` }) },
  });
  if (response.status === 404) return RELEASES;
  if (!response.ok) throw new Error(`Latest release: ${response.status} from ${LATEST}`);
  const release = await response.json();
  const image = release.assets.find((asset: { name: string }) => asset.name.endsWith(".dmg"));
  return image?.browser_download_url ?? RELEASES;
}
