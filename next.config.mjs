/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML in out/, served by Cloudflare Pages
  output: 'export',
  trailingSlash: true,
}

export default nextConfig
