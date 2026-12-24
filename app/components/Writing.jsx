import Link from "next/link";
import { archivePath, pageSize, postPath } from "../../lib/posts.mjs";
import { formatDate } from "../../lib/site.mjs";

export default function Writing({ posts, page }) {
  const pages = Math.ceil(posts.length / pageSize);
  const first = (page - 1) * pageSize;
  return (
    <section className="column" id="writing" aria-labelledby="writing-title" tabIndex={-1}>
      <div className="row">
        <h2 id="writing-title">Writing</h2>
        <a href="/feed.xml">RSS</a>
      </div>
      {posts.length === 0 && <p>Subscribe via RSS to get the next post.</p>}
      {posts.slice(first, first + pageSize).map((post) => (
        <article className="card preview" key={post.slug}>
          <h3><Link href={postPath(post.slug)}>{post.title}</Link></h3>
          {post.subtitle && <p className="subtitle">{post.subtitle}</p>}
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <p>{post.description}</p>
          <Link className="read" href={postPath(post.slug)} aria-label={`Read more about ${post.title}`}>Read more →</Link>
        </article>
      ))}
      {pages > 1 && (
        <nav className="pagination" aria-label="Writing pages">
          {page > 1 && <Link href={`${archivePath(page - 1)}#writing`}>← Previous</Link>}
          <span>Page {page} of {pages}</span>
          {page < pages && <Link href={`${archivePath(page + 1)}#writing`}>Next →</Link>}
        </nav>
      )}
    </section>
  );
}
