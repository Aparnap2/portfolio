import { Inter, JetBrains_Mono } from 'next/font/google';

// Primary sans-serif. Exposes `--font-inter` for design tokens.
export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

// Primary monospace. Exposes `--font-jetbrains-mono` for code and labels.
export const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500'],
});
