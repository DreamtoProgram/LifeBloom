import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { TrustStrip } from '@/components/home/TrustStrip';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { CoachingApproach } from '@/components/home/CoachingApproach';
import { FounderSection } from '@/components/home/FounderSection';
import { AudienceGrid } from '@/components/home/AudienceGrid';
import { Testimonials } from '@/components/home/Testimonials';
import { InsightsPreview } from '@/components/home/InsightsPreview';
import { FinalCTA } from '@/components/home/FinalCTA';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.shivi.sbs';

export const metadata: Metadata = {
  title: 'Ovoid Solution | Strategic HR Mentorship & Life Coaching | Dr. Priyanka Chhibber',
  description:
    'Ovoid Solution offers strategic HR mentorship, personalized life coaching, career guidance, NLP, mindfulness, and corporate development programs with Dr. Priyanka Chhibber (Professor & COD HRM at LPU, SHRM Certified) and Dr. Shivani Koccher Dhand.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Ovoid Solution | Strategic HR Mentorship & Life Coaching',
    description:
      'Empower. Transform. Grow. Strategic HR mentorship, life coaching, NLP, and leadership development programs led by Dr. Priyanka Chhibber and Dr. Shivani Koccher Dhand at Ovoid Solution.',
    url: SITE_URL,
    type: 'website',
    images: [
      {
        url: '/priyanka-chhibber.jpg',
        width: 1079,
        height: 1457,
        alt: 'Dr. Priyanka Chhibber — Professor, COD Human Resource Management & SHRM Certified Mentor at Ovoid Solution',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ovoid Solution | Strategic HR Mentorship & Life Coaching',
    description:
      'Discover clarity, build confidence, and find purpose with Dr. Priyanka Chhibber and Dr. Shivani Koccher Dhand at Ovoid Solution.',
    images: ['/priyanka-chhibber.jpg'],
  },
};

export default function HomePage() {
  return (
    <>
      {/* SECTION 1 — Hero */}
      <Hero />

      {/* SECTION 2 — Trust / Credibility Strip */}
      <TrustStrip />

      {/* SECTION 3 — Services Preview */}
      <ServicesPreview />

      {/* SECTION 4 — Coaching Approach */}
      <CoachingApproach />

      {/* SECTION 5 — Founder & Coach */}
      <FounderSection />

      {/* SECTION 6 — Who We Help */}
      <AudienceGrid />

      {/* SECTION 7 — Testimonials + Impact */}
      <Testimonials />

      {/* SECTION 8 — Insights / Thought Leadership */}
      <InsightsPreview />

      {/* SECTION 9 — Final CTA */}
      <FinalCTA />
    </>
  );
}
