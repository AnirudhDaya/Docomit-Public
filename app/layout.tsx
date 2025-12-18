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
