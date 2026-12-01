/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Embute o CSS no HTML em vez de um <link> separado: elimina uma ida e
    // volta ao servidor antes do primeiro desenho da página.
    inlineCss: true,
  },
};

module.exports = nextConfig;
