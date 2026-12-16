/**
 * App Router web app manifest — served at /manifest.webmanifest
 * (referenced from `metadata.manifest` in src/app/layout.js).
 * @returns {import('next').MetadataRoute.Manifest}
 */
export default function manifest() {
  return {
    name: 'Aparna Pradhan — AI workflow systems',
    short_name: 'Aparna Pradhan',
    description:
      'Independent AI engineering studio building bounded AI systems inside deterministic, auditable workflows with human-approved actions.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0d12',
    theme_color: '#0b0d12',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
