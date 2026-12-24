import { getPosts } from "../../lib/posts.mjs";
import { rss } from "../../lib/feed.mjs";

export const dynamic = "force-static";

export function GET() {
  return new Response(rss(getPosts()), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
