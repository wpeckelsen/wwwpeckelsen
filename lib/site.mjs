export const site = {
  url: "https://wwwpeckelsen.vercel.app",
  name: "Wessel Peckelsen",
  description: "I write about design, marketing, and software.",
  email: "wpeckelsen@gmail.com",
};

export function metadataFor(title, path, description = site.description, date) {
  const fullTitle = title === site.name ? title : `${title} — ${site.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/feed.xml" } },
    openGraph: {
      title: fullTitle, description, url: path, siteName: site.name,
      ...(date ? { type: "article", publishedTime: date } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
}
