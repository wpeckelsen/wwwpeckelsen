import Link from "next/link";

export default function NotFound() {
  return (
    <main className="column article">
      <h1>Page not found</h1>
      <Link href="/#writing">← Back to writing</Link>
    </main>
  );
}
