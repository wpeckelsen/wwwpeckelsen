import Image from "next/image";
import { getPosts } from "../lib/posts.mjs";
import { metadataFor, site } from "../lib/site.mjs";
import Writing from "./components/Writing";

export const metadata = metadataFor(site.name, "/");

export default function Home() {
  const posts = getPosts();
  return (
    <main>
      <header className="hero">
        <div className="intro">
          <div className="print">
            <Image src="/print.webp" width={1024} height={1536} sizes="(max-width: 700px) 220px, 360px"
              alt="A blue and white print of Wessel and a dog on a mountain road" preload />
            <span aria-hidden="true">w w w<br />p e c<br />k e l<br />s e n</span>
          </div>
          <div className="bio">
            <h1>{site.name}</h1>
            <p>{site.description}</p>
            <nav aria-label="Contact">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href="https://github.com/wpeckelsen">GitHub</a>
              <a href="https://www.linkedin.com/in/wpeckelsen/">LinkedIn</a>
            </nav>
            {posts.length > 0 && <a className="read" href="#writing">Read the latest ↓</a>}
          </div>
        </div>
      </header>
      <Writing posts={posts} page={1} />
    </main>
  );
}
