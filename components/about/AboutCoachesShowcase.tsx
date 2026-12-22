'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Button, ArrowIcon } from '@/components/ui/Button';
import { Container, LavenderDivider, StatCard, AnimatedSection } from '@/components/ui';

interface AboutCoachSlide {
  id: string;
  tabLabel: string;
  shortName: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  credentials: string[];
  ctaLabel: string;
  ctaHref: string;
}

const ABOUT_SLIDES: AboutCoachSlide[] = [
  {
    id: 'dr-priyanka-chhibber',
    tabLabel: 'Dr. Priyanka',
    shortName: 'Dr. Priyanka Chhibber',
    image: '/priyanka-chhibber.jpg',
    imageAlt: 'Dr. Priyanka Chhibber — Professor, COD Human Resource Management & SHRM Certified Mentor at Ovoid Solution',
    paragraphs: [
      'Dr. Priyanka Chhibber is a distinguished Professor and Coordinator (COD) of Human Resource Management at Lovely Professional University (LPU), Punjab, and Lead Mentor at Ovoid Solution.',
      'A certified professional from the Society for Human Resource Management (SHRM), she brings over 15 years of academic rigor and deep expertise in talent management, organizational behavior, and strategic HR leadership.',
      'Dr. Chhibber mentors working professionals, managers, and aspiring leaders in developing strong managerial presence, mastering team dynamics, and successfully navigating high-impact workplace challenges.',
    ],
    credentials: [
      'Professor, Human Resource Management (LPU)',
      'COD (Curriculum & Department) HRM at LPU',
      'SHRM Certified Professional',
      '15+ Years in Academic & Professional HR Mentorship',
      'Strategic People Leadership & Organizational Behavior Specialist',
    ],
    ctaLabel: 'Start a Conversation',
    ctaHref: '/mentors/dr-priyanka-chhibber',
  },
  {
    id: 'dr-shivani-koccher-dhand',
    tabLabel: 'Dr. Shivani',
    shortName: 'Dr. Shivani Koccher Dhand',
    image: '/about-founder.jpg',
    imageAlt: 'Dr. Shivani Koccher Dhand — Life Coach and Founder of Ovoid Solution',
    paragraphs: [
      'Dr. Shivani Koccher Dhand is the founder of Ovoid Solution and a dedicated Life Coach, NLP Practitioner, HR & Human Capital Expert, and Educator based in Phagwara, India.',
      'With over 15 years of experience across education, human capital development and personal coaching, Dr. Shivani brings a deeply human, practical and evidence-informed approach to her work.',
      'She founded Ovoid Solution with a clear mission: to help individuals and organizations unlock their potential, overcome challenges, and create lives and cultures of greater clarity, confidence and purpose.',
    ],
    credentials: [
      'Life Coach',
      'NLP Practitioner',
      'HR & Human Capital Expert',
      'Educator | 15+ Years Experience',
      'Personal & Professional Development Specialist',
    ],
    ctaLabel: 'Start a Conversation',
    ctaHref: '/contact',
  },
];

const AUTO_SLIDE_MS = 5000;

export function AboutCoachesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % ABOUT_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + ABOUT_SLIDES.length) % ABOUT_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const current = ABOUT_SLIDES[activeIndex];

  return (
    <section
      className="pb-24 pt-16 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT — Sliding Portrait */}
          <AnimatedSection direction="scale" delay={50} className="relative isolate">
            {/* Decorative solid lavender circle overlapping behind image (top-left) */}
            <div
              className="absolute -top-5 -left-4 sm:-top-7 sm:-left-7 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#EEE7FA] border-2 border-[#C9A5E8]/60 pointer-events-none animate-pulse-soft z-0 shadow-xs"
              aria-hidden="true"
            />

            {/* Decorative solid lavender circle overlapping behind image (bottom-right) */}
            <div
              className="absolute -bottom-5 -right-4 sm:-bottom-7 sm:-right-7 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#EEE7FA] border-2 border-[#C9A5E8]/60 pointer-events-none animate-pulse-soft z-0 shadow-xs"
              aria-hidden="true"
            />

            {/* Foreground Image Card with horizontal slide track */}
            <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] shadow-xl shadow-[rgba(74,52,80,0.12)] border border-[#EDE7EE] bg-white">
              <div
                className="flex h-full w-full transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {ABOUT_SLIDES.map((coach) => (
                  <div key={coach.id} className="relative w-full h-full shrink-0">
                    <Image
                      src={coach.image}
                      alt={coach.imageAlt}
                      fill
                      className="object-cover object-top"
                      priority
                      sizes="(max-width: 1024px) 90vw, 50vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#FBE8F0]/20 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* RIGHT — Content */}
          <AnimatedSection direction="up" delay={150}>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-10 bg-gradient-to-r from-[#C9A5E8] to-[#E99AB8]" aria-hidden="true" />
                <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#9B70C7] uppercase">
                  Meet Your Coaches
                </p>
              </div>

              {/* Mentor Switcher Pills */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Select mentor profile">
                {ABOUT_SLIDES.map((coach, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={coach.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`px-3 py-1 rounded-full font-sans text-xs font-medium transition-all duration-300 cursor-pointer border ${
                        isActive
                          ? 'bg-[#9B70C7] text-white border-[#9B70C7] shadow-xs'
                          : 'bg-white text-[#6E6872] border-[#EDE7EE] hover:border-[#C9A5E8] hover:text-[#9B70C7]'
                      }`}
                    >
                      {coach.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[#25222A] leading-[1.1] mb-6">
              Helping People Unlock<br />
              <span className="text-[#9B70C7] italic">Their Human Potential</span>
            </h1>

            <LavenderDivider className="mb-6" />

            <div key={current.id} className="animate-fade-in-up">
              <div className="space-y-4 text-[#6E6872] font-sans text-base leading-relaxed mb-8">
                {current.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Credentials list */}
              <div className="space-y-2.5 mb-8">
                {current.credentials.map((cred) => (
                  <div key={cred} className="flex items-center gap-3 group">
                    <div className="w-5 h-5 rounded-full bg-[#EEE7FA] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="#9B70C7" strokeWidth="3" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <span className="font-sans text-sm text-[#25222A] font-medium group-hover:text-[#9B70C7] transition-colors">
                      {cred}
                    </span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="flex gap-8 mb-8 p-6 bg-[#FCF8FB] rounded-2xl border border-[#EDE7EE] shadow-xs hover:shadow-md transition-shadow">
                <StatCard number="15+" label="Years Experience" />
                <div className="w-[1px] bg-[#EDE7EE]" aria-hidden="true" />
                <StatCard number="1000+" label="People Targeted by 2027" />
              </div>

              {/* CTA + Slide Navigation Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Button href={current.ctaHref} variant="primary" size="lg" icon={<ArrowIcon />}>
                  {current.ctaLabel}
                </Button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous mentor"
                    className="w-9 h-9 rounded-full bg-white border border-[#EDE7EE] hover:border-[#C9A5E8] hover:bg-[#EEE7FA]/60 text-[#6E6872] hover:text-[#9B70C7] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <div className="flex items-center gap-1.5 px-1">
                    {ABOUT_SLIDES.map((coach, idx) => (
                      <button
                        key={coach.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Show ${coach.shortName}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === activeIndex ? 'w-6 bg-[#9B70C7]' : 'w-2 bg-[#C9A5E8]/50 hover:bg-[#9B70C7]/70'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next mentor"
                    className="w-9 h-9 rounded-full bg-white border border-[#EDE7EE] hover:border-[#C9A5E8] hover:bg-[#EEE7FA]/60 text-[#6E6872] hover:text-[#9B70C7] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
