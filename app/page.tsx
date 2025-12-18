'use client';

import { Hero } from '@/components/landing/hero';
import { ProblemGrid } from '@/components/landing/problem-grid';
import { Features } from '@/components/landing/features';
import { HowItWorks } from '@/components/landing/how-it-works';
import { ByokSpotlight } from '@/components/landing/byok-spotlight';
import { FAQ } from '@/components/landing/faq';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <ProblemGrid />
      <Features />
      <HowItWorks />
      <ByokSpotlight />
      <FAQ />
      <Footer />
    </main>
  );
}
