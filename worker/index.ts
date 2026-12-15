// Until launch, odybrowser.com shows a holding page and the site stays on workers.dev and preview URLs.
// To launch, delete this file, app/coming-soon and the `main`, `binding` and `run_worker_first` keys in wrangler.jsonc.

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (url.hostname !== "odybrowser.com" || ["/icon.png", "/updates.xml"].includes(url.pathname))
      return env.ASSETS.fetch(request);
    url.pathname = "/coming-soon/";
    const page = await env.ASSETS.fetch(new Request(url, request));
    const response = new Response(page.body, page);
    response.headers.set("x-robots-tag", "noindex");
    return response;
  },
};
