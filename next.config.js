/** @type {import('next').NextConfig} */
const nextConfig = {
  // Обычный статический сайт (папка out), сервер не нужен
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  pageExtensions: ['page.jsx'],
  reactStrictMode: false,
  webpack(config, { isServer }) {
    if (!isServer) config.externals.push('sharp');
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      exclude: /node_modules/,
      use: ['raw-loader', 'glslify-loader'],
    });
    return config;
  },
};

module.exports = nextConfig;
