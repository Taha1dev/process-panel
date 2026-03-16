/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['local.anjez.sy'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
