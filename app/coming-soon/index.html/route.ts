import { downloadUrl } from "@/lib/release";
import { RELEASES, REPO } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const download = await downloadUrl();
  const version = download.match(/\/download\/v(\d+\.\d+\.\d+)\//)?.[1];
  const notes = version ? `${RELEASES}/tag/v${version}` : RELEASES;
  return new Response(
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Ody</title>
<link rel="icon" href="/icon.png" type="image/png">
<style>
  body { margin: 0; padding: 0 16px; min-height: 100svh; display: grid; place-content: center; text-align: center;
    background: #f6f4ee; color: #16161d; font: 18px/1.5 -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
  h1 { margin: 0; display: flex; align-items: center; justify-content: center; gap: 12px;
    font: 400 64px/1 ui-serif, "New York", Georgia, serif; }
  p { margin: 12px 0 0; color: #5f5d6b; }
  a { color: inherit; text-underline-offset: 3px; }
  .download { display: inline-block; margin-top: 28px; padding: 12px 22px; border-radius: 999px;
    background: #16161d; color: #fff; font-weight: 500; text-decoration: none; }
  .download:hover { background: #373744; }
  .details { font-size: 14px; }
</style>
</head>
<body>
  <h1><img src="/icon.png" width="56" height="56" alt="">Ody</h1>
  <p>Coming soon. Follow along on <a href="${REPO}">GitHub</a>.</p>
  <div><a class="download" href="${encodeURI(download)}">Download Ody${version ? ` ${version}` : ""} for Mac</a></div>
  <p class="details">Apple silicon · macOS 14 or later</p>
  <p><a href="${notes}">Release notes</a></p>
</body>
</html>
`,
    { headers: { "content-type": "text/html; charset=utf-8" } },
  );
}
