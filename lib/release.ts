import { RELEASES } from "@/lib/site";

const LATEST = "https://api.github.com/repos/odybrowser/ody/releases/latest";

interface Release {
  assets: { name: string; browser_download_url: string }[];
}

async function latestRelease(): Promise<Release | undefined> {
  // The token only raises the rate limit, which runners sharing an address can reach.
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(LATEST, {
    headers: { Accept: "application/vnd.github+json", ...(token && { Authorization: `Bearer ${token}` }) },
  });
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`Latest release: ${response.status} from ${LATEST}`);
  return response.json();
}

/** The disk image of the newest ody release, or the releases page before there is one. */
export async function downloadUrl(): Promise<string> {
  const image = (await latestRelease())?.assets.find((asset) => asset.name.endsWith(".dmg"));
  return image?.browser_download_url ?? RELEASES;
}

/** The newest ody release's Sparkle feed, which points at an archive on that same release. */
export async function updateFeed(): Promise<string> {
  // A release without a feed fails the build, so the deployed feed stays on the last release that had one.
  const assets = (await latestRelease())?.assets ?? [];
  const feed = assets.find((asset) => asset.name === "updates.xml");
  if (!feed) throw new Error("The latest release has no updates.xml");
  const response = await fetch(feed.browser_download_url);
  if (!response.ok) throw new Error(`Update feed: ${response.status} from ${feed.browser_download_url}`);
  const xml = await response.text();
  for (const [, url] of xml.matchAll(/<enclosure url="([^"]+)"/g)) {
    if (!assets.some((asset) => asset.browser_download_url === url))
      throw new Error(`Update feed: ${url} is not on the latest release`);
  }
  return xml;
}
