/** @type {import('next.js').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Fotos locales en /public/img. Si se sirven desde CDN externo, agregar dominios aquí.
    remotePatterns: [],
  },
};

export default nextConfig;
