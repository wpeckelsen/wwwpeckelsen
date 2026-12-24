import test from "node:test";
import assert from "node:assert/strict";
import { parsePost, getPosts } from "../lib/posts.mjs";
import { rss } from "../lib/feed.mjs";

const source = '---\ntitle: "Blue & gold"\ndescription: "Ink on paper"\ndate: "2026-12-22"\nlegacyId: 42\n---\n\n## Notes\n\nHello';

test("reads a publishable post with Windows line endings and an old ID", () => {
  const post = parsePost("blue-gold.md", source.replaceAll("\n", "\r\n"));
  assert.equal(post.legacyId, "42");
  assert.equal(post.slug, "blue-gold");
  assert.equal(post.body, "## Notes\n\nHello");
  assert.match(rss([post]), /Blue &amp; gold/);
});
test("omits a draft while its body is still empty", () => {
  assert.equal(parsePost("unfinished.md", "---\ndraft: true\n---\n"), null);
});
test("rejects dates that would silently roll into another month", () => {
  assert.throws(() => parsePost("blue.md", source.replace("12-22", "02-31")), /valid YYYY-MM-DD/);
});
test("checks all published files and legacy URLs for conflicts", () => {
  getPosts();
});
