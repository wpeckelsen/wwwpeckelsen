import Link from "next/link";
import { notFound } from "next/navigation";
import Writing from "../../components/Writing";
import { archivePath, getPosts, pageSize } from "../../../lib/posts.mjs";
import { metadataFor, site } from "../../../lib/site.mjs";

export const dynamicParams = false;

export function generateStaticParams() {
  const pages = Math.ceil(getPosts().length / pageSize);
  return Array.from({ length: pages - 1 }, (_, i) => ({ number: String(i + 2) }));
}

export async function generateMetadata({ params }) {
  const { number } = await params;
  return metadataFor(`Writing, page ${number}`, archivePath(number));
}

export default async function Archive({ params }) {
  const { number } = await params;
  const page = Number(number);
  const posts = getPosts();
  if (page < 2 || page > Math.ceil(posts.length / pageSize)) notFound();
  return (
    <main>
      <h1 className="column home-link"><Link href="/">{site.name}</Link></h1>
      <Writing posts={posts} page={page} />
    </main>
  );
}
