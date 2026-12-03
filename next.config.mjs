/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "**" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/assets/Images/Profile2.png",
        destination: "/images/Portrait2.png",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
