/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // Permite probar con `npm run dev` desde el celular por la IP del PC
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.*.*.*'],
};

export default nextConfig;
