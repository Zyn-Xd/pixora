/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    // Single-page site: inline the CSS into the HTML so first paint
    // doesn't wait on a separate render-blocking stylesheet request.
    inlineCss: true,
    // Tree-shake per-icon / per-feature imports.
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
