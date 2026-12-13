const { withFaust } = require('@faustwp/core');

const remotePatterns = [{ protocol: 'https', hostname: 'github.com', pathname: '/mdo.png' }];
if (process.env.NEXT_PUBLIC_WORDPRESS_URL) {
  const url = new URL(process.env.NEXT_PUBLIC_WORDPRESS_URL);
  remotePatterns.push({
    protocol: url.protocol.slice(0, -1), hostname: url.hostname, port: url.port,
    pathname: `${url.pathname.replace(/\/$/, '')}/wp-content/uploads/**`,
  });
}

/** @type {import('next').NextConfig} */
module.exports = withFaust({
  // Fixture test builds go to a separate folder so they never replace the deployable build.
  distDir: process.env.EDISHUB_DIST_DIR || '.next',
  reactStrictMode: true,
  compiler: { styledComponents: true },
  images: { remotePatterns, unoptimized: process.env.EDISHUB_LOCAL_PREVIEW === '1' },
});
