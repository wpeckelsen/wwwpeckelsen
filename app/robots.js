import { site } from "../lib/site.mjs";

export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: site.url + "/sitemap.xml" };
}
