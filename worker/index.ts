// Until launch, odybrowser.com shows a holding page and the site stays on workers.dev and preview URLs.
// To launch, delete this file and the `main`, `binding` and `run_worker_first` keys in wrangler.jsonc.

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const holdingPage = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Ody</title>
<link rel="icon" href="/icon.png" type="image/png">
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-content: center; text-align: center;
    background: #f6f4ee; color: #16161d; font: 18px/1.5 -apple-system, BlinkMacSystemFont, system-ui, sans-serif; }
  h1 { margin: 0; display: flex; align-items: center; justify-content: center; gap: 12px;
    font: 400 64px/1 ui-serif, "New York", Georgia, serif; }
  p { margin: 12px 0 0; color: #5f5d6b; }
  a { color: inherit; }
</style>
</head>
<body>
  <h1><img src="/icon.png" width="56" height="56" alt="">Ody</h1>
  <p>Coming soon. Follow along on <a href="https://github.com/odybrowser/ody">GitHub</a>.</p>
</body>
</html>
`;

export default {
  fetch(request: Request, env: Env) {
    const { hostname, pathname } = new URL(request.url);
    if (hostname !== "odybrowser.com" || pathname === "/icon.png") return env.ASSETS.fetch(request);
    return new Response(holdingPage, {
      headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" },
    });
  },
};
