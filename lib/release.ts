export type Release = { version: string; url: string; megabytes: number; date: string; notes: string };

const LATEST = "https://api.github.com/repos/odybrowser/ody/releases/latest";

/** The newest release of the ody repository with a disk image, or null before there is one. */
export async function latestRelease(): Promise<Release | null> {
  // The token only raises the rate limit, which runners sharing an address can reach.
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(LATEST, {
    headers: { Accept: "application/vnd.github+json", ...(token && { Authorization: `Bearer ${token}` }) },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Latest release: ${response.status} from ${LATEST}`);
  const release = await response.json();
  const image = release.assets.find((asset: { name: string }) => asset.name.endsWith(".dmg"));
  if (!image) return null;
  return {
    version: release.tag_name.replace(/^v/, ""),
    url: image.browser_download_url,
    megabytes: Math.round(image.size / 1_000_000),
    date: new Date(release.published_at).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" }),
    notes: release.html_url,
  };
}
