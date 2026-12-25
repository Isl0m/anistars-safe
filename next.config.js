/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["devislom.a.pinggy.link"],
  images: {
    unoptimized: process.env.DEV_IMAGES_DIRECT === "1",
    minimumCacheTTL: 604800,
    qualities: [90],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8080",
        pathname: "/assets/**",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
        port: "",
        pathname: "/anistars/**",
      },
    ],
  },
};

module.exports = nextConfig;
