import { getPosts, postPath } from "./lib/posts.mjs";

const nextConfig = {
  async redirects() {
    return getPosts()
      .filter(({ legacyId, slug }) => legacyId && legacyId !== slug)
      .map(({ legacyId, slug }) => ({
        source: postPath(legacyId),
        destination: postPath(slug),
        permanent: true,
      }));
  },
};

export default nextConfig;
