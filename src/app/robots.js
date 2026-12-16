const SITE_URL = 'https://aparnapradhanportfolio.netlify.app';

/**
 * App Router robots route — served at /robots.txt
 * @returns {import('next').MetadataRoute.Robots}
 */
export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
