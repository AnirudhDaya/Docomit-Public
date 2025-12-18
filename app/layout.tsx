import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://docomit.dev'),
  title: 'Docomit - Stop Letting Your Documentation Rot',
  description: 'The AI Copilot that writes semantic commit messages and auto-updates your project documentation in real-time. Keep code and docs in sync, effortlessly.',
  keywords: 'VS Code extension, documentation, commit messages, AI, developer tools, semantic commits',
  authors: [{ name: 'Docomit Team' }],
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'Docomit - AI-Powered Documentation Management',
    description: 'The AI Copilot that writes semantic commit messages and auto-updates your project documentation in real-time.',
    type: 'website',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Docomit - Stop Letting Your Documentation Rot',
    description: 'The AI Copilot that writes semantic commit messages and auto-updates your project documentation in real-time.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
