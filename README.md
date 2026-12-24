# Wessel Peckelsen

A personal site about design, marketing, and software. Next.js builds the writing from Markdown files in this repository. The print, article images, and Roboto Mono font are served with the site.

## Publish from GitHub

1. Open [the post template](content/post-template.md) and copy its contents. In the [posts folder](content/posts), choose **Add file → Create new file**. If you already wrote the file on your computer, use **Add file → Upload files**.
2. Name the file something like `drawing-in-blue.md`. This gives the post the address `/blog/drawing-in-blue`. Keep the filename stable after publication.
3. At the top, fill in the title, a one-sentence description, and the publication date in `YYYY-MM-DD` format. Put the article below the second `---` line. The site adds the title for you. Start sections with `##`.
4. To preview, set `draft: false`, commit to a new branch, and open a pull request. Open Vercel’s preview for that branch. When you’re happy with it, merge into `main`. The connected Vercel project rebuilds the site.
5. The article appears on the homepage, in the RSS feed at `/feed.xml`, and in the sitemap. The newest date appears first. To edit a published post, edit the same file and repeat the preview and merge steps.

With `draft: true`, the file is excluded from the site, including preview deployments. Files committed to this public repository can still be read on GitHub. The date controls ordering. Setting a future date does not schedule publication.

### Add an image

Upload the image to [public/images](public/images) on the same branch. Use a short filename such as `blue-print.jpg`, then write the following in the article. The words in brackets describe the image for someone who cannot see it.

```markdown
![Blue ink printed on textured paper](/images/blue-print.jpg)
```

Use a local JPEG, PNG or WebP. The build reads the image dimensions and generates responsive image markup. You can group images into subfolders by article.

### Bring back an older post

Use its original Markdown body, title, preview text and publication date. Add an optional `subtitle` and an optional `legacyId` to the header. For example, `legacyId: "42"` redirects the original `/blog/42` link to the new article. Copy its images into `public/images/` and update their links before publishing.

## Run locally

Use Node.js 22.13 or newer. Install dependencies with `npm ci`, start the local site with `npm run dev`, and open `http://localhost:3000`. Run `npm test`, `npm run lint`, and `npm run build` to check a change. Use `npm start` to serve the production build.

The primary domain used for canonical links, RSS and social previews is in `lib/site.mjs`.
