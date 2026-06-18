/** @type {import('next').NextConfig} */
const backendOrigin = process.env.BACKEND_ORIGIN || "https://cogney1.zeabur.app";

const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "lh3.googleusercontent.com" }],
  },
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${backendOrigin}/api/:path*` },
    ];
  },
};

export default nextConfig;
