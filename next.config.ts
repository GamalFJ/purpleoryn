import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray lockfile in the user home folder confuses workspace-root detection.
  outputFileTracingRoot: __dirname,

  // app/global-not-found.tsx: the 404 page, needed with one root layout per market.
  experimental: { globalNotFound: true },

  // Standing rule: Vercel's metered image optimiser 402s on Hobby once the
  // quota runs out. Uploads are converted to right-sized WebP in the browser.
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },

  async redirects() {
    return [
      // Old URLs that were indexed or linked before the rebuild.
      { source: "/pricing", destination: "/servicios", statusCode: 301 },
      { source: "/planes", destination: "/servicios", statusCode: 301 },
      { source: "/calculator.html", destination: "/servicios", statusCode: 301 },
      // Oryn Responde was merged into Oryn Operations (D29).
      { source: "/oryn-responde", destination: "/oryn-operations", statusCode: 301 },
      { source: "/apps", destination: "/", permanent: true },
      { source: "/demos", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
