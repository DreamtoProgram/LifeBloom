import type { Metadata } from 'next';
import { Button, ArrowIcon } from '@/components/ui/Button';
import { Container, AnimatedSection, FadeInStagger } from '@/components/ui';
import { AboutCoachesShowcase } from '@/components/about/AboutCoachesShowcase';
import { getBreadcrumbSchema } from '@/lib/seo/schema';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.shivi.sbs';

export const metadata: Metadata = {
  title: 'About Dr. Priyanka Chhibber & Dr. Shivani Koccher Dhand | Mentors & Coaches',
  description:
    'Meet Dr. Priyanka Chhibber (Professor & COD Human Resource Management at LPU, SHRM Certified) and Dr. Shivani Koccher Dhand (Founder, Life Coach & NLP Practitioner) at Ovoid Solution.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About Our Mentors & Coaches | Dr. Priyanka Chhibber & Dr. Shivani Koccher Dhand',
    description:
      'Learn about Dr. Priyanka Chhibber and Dr. Shivani Koccher Dhand at Ovoid Solution — empowering individuals and organizations through strategic HR mentorship, life coaching, and NLP.',
    url: `${SITE_URL}/about`,
    type: 'profile',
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
    title: 'About Our Mentors & Coaches | Ovoid Solution',
    description: 'Dr. Priyanka Chhibber (SHRM Certified, COD HRM at LPU) and Dr. Shivani Koccher Dhand (Life Coach & NLP Practitioner) at Ovoid Solution.',
    images: ['/priyanka-chhibber.jpg'],
  },
};

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'About Our Mentors', item: '/about' },
  ]);

  return (
    <div className="pt-[80px] bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Hero — Auto-sliding Mentor & Founder Showcase */}
      <AboutCoachesShowcase />

      {/* Coaching Philosophy */}
      <section className="py-24 bg-[#FCF8FB]">
        <Container>
          <AnimatedSection direction="up" delay={50} className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#C9A5E8]" aria-hidden="true" />
              <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#9B70C7] uppercase">Coaching Philosophy</p>
              <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C9A5E8]" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#25222A] leading-[1.2] mb-8">
              A Human-Centered Approach to Growth
            </h2>
            <div className="space-y-4 text-[#6E6872] font-sans text-base leading-relaxed text-left bg-white p-8 md:p-10 rounded-3xl border border-[#EDE7EE] shadow-sm">
              <p>
                People are the cornerstone of every meaningful enterprise. Grounded in empathetic leadership and strategic HR frameworks, Dr. Priyanka Chhibber empowers professionals, managers, and aspiring leaders to align their strengths with organizational and personal excellence.
              </p>
              <p>
                Dr. Shivani believes that every person has the innate capacity to grow, change and create a more meaningful life. Her coaching philosophy is grounded in the belief that lasting transformation begins with deep self-awareness, honest reflection and purposeful action, integrating principles from NLP, emotional intelligence development, mindfulness and human capital theory.
              </p>
              <p>
                Ovoid Solution&apos;s coaching is a collaborative, forward-focused process — not a prescription, but a partnership. Our mentors work alongside clients to help them clarify what truly matters, identify what stands in the way, and take consistent, courageous steps towards the life and career they want to create.
              </p>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* Why Ovoid Solution */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #FBE8F0 0%, #EEE7FA 100%)' }}
      >
        <div
          className="absolute right-0 top-0 w-64 h-64 rounded-full opacity-50 pointer-events-none animate-float-slow"
          style={{ background: 'radial-gradient(circle, #FFFFFF 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
          aria-hidden="true"
        />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <AnimatedSection direction="up" delay={50} className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[1px] w-8 bg-[#C9A5E8]" aria-hidden="true" />
                <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#9B70C7] uppercase">Why Ovoid Solution</p>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#25222A] leading-[1.2]">
                What Makes Ovoid Solution Different
              </h2>
            </AnimatedSection>

            <FadeInStagger staggerDelay={120} direction="up" className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'Personalized', description: 'Every coaching relationship is tailored to you — your story, your goals, your pace.' },
                { title: 'Holistic', description: 'We look at the whole person — professional goals, personal wellbeing, values and purpose.' },
                { title: 'Evidence-Informed', description: 'Grounded in NLP, emotional intelligence research and positive psychology principles.' },
                { title: 'Human-Centered', description: 'Warm, non-judgmental, confidential and deeply focused on your growth.' },
              ].map((item) => (
                <div key={item.title} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#EDE7EE] card-elevate">
                  <h3 className="font-serif text-lg text-[#25222A] mb-2">{item.title}</h3>
                  <p className="font-sans text-sm text-[#6E6872] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </FadeInStagger>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <Container>
          <AnimatedSection direction="up" delay={50}>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#25222A] mb-6">
              Ready to Begin Your Journey?
            </h2>
            <p className="font-sans text-base text-[#6E6872] mb-8 max-w-lg mx-auto">
              Take the first step. Start a conversation with our expert mentors today.
            </p>
            <Button href="/contact" variant="primary" size="lg" icon={<ArrowIcon />}>
              Start Your Journey
            </Button>
          </AnimatedSection>
        </Container>
      </section>
    </div>
  );
}
