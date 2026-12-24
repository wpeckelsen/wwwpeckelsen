import { notFound } from "next/navigation";
import { socialImage } from "../../components/SocialImage";
import { getPosts } from "../../../lib/posts.mjs";

export const contentType = "image/png";
export const size = { width: 1200, height: 630 };

export default async function Image({ params }) {
  const { slug } = await params;
  const post = getPosts().find((entry) => entry.slug === slug);
  if (!post) notFound();
  return socialImage(post.title);
}
