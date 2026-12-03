/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://sola.dk/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;