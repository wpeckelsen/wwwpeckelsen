import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

export const pageSize = 5;
export const archivePath = (page) => page === 1 ? "/" : `/page/${page}`;
export const postPath = (slug) => `/blog/${slug}`;

export function parsePost(filename, source) {
  const slug = filename.slice(0, -3);
  const fail = (message) => { throw new Error(`${filename}: ${message}`); };
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    fail("Use lowercase letters, numbers and hyphens in the filename.");
  }
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n"));
  if (!match) fail("Add a YAML header between two --- lines.");
  let data;
  try {
    data = parse(match[1], { maxAliasCount: 0 });
  } catch (error) {
    fail(error.message);
  }
  if (!data || typeof data !== "object") fail("Missing header fields.");
  if ("draft" in data && typeof data.draft !== "boolean") fail("Use draft: true or draft: false.");
  if (data.draft) return null;
  for (const key of ["title", "description"]) {
    if (typeof data[key] !== "string" || !data[key].trim()) fail(`Add a ${key}.`);
  }
  const { date, subtitle, legacyId } = data;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date) fail("Use a valid YYYY-MM-DD date.");
  if (subtitle != null && typeof subtitle !== "string") fail("Subtitle must be text.");
  if (legacyId != null && !/^[a-zA-Z0-9_-]+$/.test(String(legacyId))) fail("Invalid legacyId.");
  const body = match.input.slice(match[0].length).trim();
  if (!body) fail("Write some text below the header.");
  return {
    slug, date, subtitle, body,
    title: data.title.trim(),
    description: data.description.trim(),
    legacyId: legacyId == null ? undefined : String(legacyId),
  };
}

export function getPosts() {
  const posts = readdirSync(join(process.cwd(), "content/posts"))
    .filter((name) => name.endsWith(".md"))
    .map((name) => parsePost(name, readFileSync(join(process.cwd(), "content/posts", name), "utf8")))
    .filter(Boolean)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

  const paths = new Set(posts.map((post) => post.slug));
  for (const { legacyId, slug } of posts) {
    if (!legacyId || legacyId === slug) continue;
    if (paths.has(legacyId)) throw new Error(`Duplicate blog path: ${legacyId}`);
    paths.add(legacyId);
  }
  return posts;
}
