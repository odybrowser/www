import { updateFeed } from "@/lib/release";

export const dynamic = "force-static";

export async function GET() {
  return new Response(await updateFeed(), { headers: { "content-type": "application/xml; charset=utf-8" } });
}
