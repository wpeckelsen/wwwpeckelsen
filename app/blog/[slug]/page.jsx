import { join } from "node:path";
import { cache } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import sharp from "sharp";
import { archivePath, getPosts, pageSize, postPath } from "../../../lib/posts.mjs";
import { formatDate, metadataFor } from "../../../lib/site.mjs";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

const article = cache((slug) => {
  const posts = getPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index < 0) notFound();
  const page = Math.floor(index / pageSize) + 1;
  return { post: posts[index], back: archivePath(page) + "#writing" };
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { post } = article(slug);
  return metadataFor(post.title, postPath(slug), post.description, post.date);
}

async function PostImage({ src, alt = "" }) {
  if (!src) return alt;
  if (!src.startsWith("/images/") || src.includes("..") || src.includes("\\")) {
    throw new Error(`Use a local Markdown image path like /images/photo.jpg instead of ${src}`);
  }
  const { width, height } = await sharp(join(process.cwd(), "public", src)).metadata();
  return <Image alt={alt} src={src} width={width} height={height} sizes="(max-width: 800px) 90vw, 704px" />;
}

export default async function Post({ params }) {
  const { post, back } = article((await params).slug);
  return (
    <main className="column article">
      <Link href={back}>← Back to writing</Link>
      <article className="card">
        <header>
          <h1>{post.title}</h1>
          {post.subtitle && <p className="subtitle">{post.subtitle}</p>}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </header>
        <div className="prose">
          <Markdown remarkPlugins={[remarkGfm]} components={{ img: PostImage }} skipHtml>
            {post.body}
          </Markdown>
        </div>
        <footer><Link href={back}>← Back to writing</Link></footer>
      </article>
    </main>
  );
}
