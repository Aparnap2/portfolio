import { Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google';

// Primary sans-serif. Exposes `--font-inter` for design tokens.
export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

// Editorial serif display font for headlines on warm archival paper.
export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400'],
  style: ['normal', 'italic'],
});

// Primary monospace. Exposes `--font-jetbrains-mono` for indices, specs, and labels.
export const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: ['400', '500'],
});
