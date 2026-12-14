/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/gallery/events", destination: "/gallery?filter=events", permanent: true },
      { source: "/gallery/activities", destination: "/gallery?filter=activities", permanent: true },
      { source: "/gallery/videos", destination: "/gallery?filter=videos", permanent: true },
      { source: "/gallery/press", destination: "/gallery?filter=press", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
