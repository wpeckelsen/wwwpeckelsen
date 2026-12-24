import { getPosts, postPath, archivePath, pageSize } from "../lib/posts.mjs";
import { site } from "../lib/site.mjs";

export default function sitemap() {
  const posts = getPosts();
  const pages = Math.max(1, Math.ceil(posts.length / pageSize));
  return [
    ...Array.from({ length: pages }, (_, i) => ({ url: site.url + archivePath(i + 1) })),
    ...posts.map(({ slug }) => ({ url: site.url + postPath(slug) })),
  ];
}
