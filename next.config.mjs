/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        // Página-mãe do produto: a página geral vive em /acelerador
        source: "/acelerador-de-vendas",
        destination: "/acelerador",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
