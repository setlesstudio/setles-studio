/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [{ source: "/images/studio-black-two-piece.jpg", destination: "/images/black-sports-bra-biker-shorts.jpg" }];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "setles-studio-dvhz\\.vercel\\.app" }],
        destination: "https://www.setlesstudio.com/:path*",
        permanent: true,
      },
      {
        source: "/blog/apparel-photography-stop-losing-sales-to-bad-photos-",
        destination: "/blog/apparel-photography-stop-losing-sales-to-bad-photos",
        permanent: true,
      },
      {
        source: "/services/luxury-fashion-campaigns",
        destination: "/services/luxury-fashion-ai-campaign",
        permanent: true,
      },
      {
        source: "/services/footwear-photography",
        destination: "/services/footwear-realistic-ai-photography",
        permanent: true,
      },
      {
        source: "/services/lifestyle-photography",
        destination: "/services/lifestyle-realistic-ai-photography",
        permanent: true,
      },
    ];
  },
  async headers() {
    const previewHeaders = process.env.VERCEL_ENV === "preview" ? [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }] : [];

    return [
      ...previewHeaders,
      {
        source: "/login",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/dashboard/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [640, 750, 828, 1080, 1200, 1536, 1920, 2560, 2752],
    imageSizes: [16, 32, 64, 128, 256, 384],
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "img.magnific.com", pathname: "/free-photo/**" },
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

export default nextConfig;
