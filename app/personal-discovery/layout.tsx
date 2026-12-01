import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Personal Discovery Assessment | Self-Reflection Tool',
  description:
    'Take the Ovoid Solution 20-question Personal Discovery Assessment. Gain actionable self-reflection insights across clarity, emotional balance, growth orientation, and resilience.',
  alternates: {
    canonical: 'https://www.shivi.sbs/personal-discovery',
  },
  openGraph: {
    title: 'Personal Discovery Assessment | Ovoid Solution',
    description:
      'Reflect on your personal and professional journey with the Ovoid Solution 20-Question Personal Discovery Assessment.',
    url: 'https://www.shivi.sbs/personal-discovery',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Personal Discovery Assessment | Ovoid Solution',
    description: 'Explore your growth, emotional balance, and clarity with our guided self-reflection assessment.',
  },
};

export default function PersonalDiscoveryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
