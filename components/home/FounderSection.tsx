'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container, LavenderDivider, StatCard, AnimatedSection } from '@/components/ui';

// ============================================================
// FounderSection — Auto-sliding "Meet Your Coaches" Showcase
// Design: Soft blush background, lavender accents (unchanged theme)
// ============================================================

interface CoachSlide {
  id: string;
  shortName: string;
  tabLabel: string;
  image: string;
  imageAlt: string;
  badgeTitle: string;
  badgeSubtitle: string;
  intro: string;
  chips: string[];
  stat1Number: string;
  stat1Label: string;
  stat2Number: string;
  stat2Label: string;
  ctaLabel: string;
  ctaHref: string;
}

const COACH_SLIDES: CoachSlide[] = [
  {
    id: 'dr-priyanka-chhibber',
    shortName: 'Dr. Priyanka Chhibber',
    tabLabel: 'Dr. Priyanka',
    image: '/priyanka-chhibber.jpg',
    imageAlt: 'Dr. Priyanka Chhibber — Professor, COD Human Resource Management & SHRM Certified Mentor at Ovoid Solution',
    badgeTitle: 'SHRM Certified Mentor',
    badgeSubtitle: 'Professor & COD HRM at LPU • Strategic HR Leadership',
    intro:
      'Dr. Priyanka Chhibber is a Professor and Coordinator (COD) of Human Resource Management at LPU and a SHRM-Certified Mentor empowering professionals and leaders with strategic HR and people leadership.',
    chips: [
      'Human Resource Management',
      'SHRM Certified Strategies',
      'Organizational Behavior',
      'Talent & Team Development',
      'Strategic People Leadership',
    ],
    stat1Number: '15+',
    stat1Label: 'Years Experience',
    stat2Number: '1000+',
    stat2Label: 'People Targeted by 2027',
    ctaLabel: 'Meet Dr. Priyanka',
    ctaHref: '/mentors/dr-priyanka-chhibber',
  },
  {
    id: 'dr-shivani-koccher-dhand',
    shortName: 'Dr. Shivani Koccher Dhand',
    tabLabel: 'Dr. Shivani',
    image: '/coach-portrait.jpg',
    imageAlt: 'Dr. Shivani Koccher Dhand — Founder & Lead Coach at Ovoid Solution',
    badgeTitle: 'Human Capital Expert',
    badgeSubtitle: 'Integrating NLP & Personal Transformation',
    intro:
      'Dr. Shivani Koccher Dhand is a Life Coach, NLP Practitioner, and Human Capital Expert helping individuals and teams create meaningful personal and professional transformation.',
    chips: [
      'Life Coaching',
      'NLP Practitioner',
      'HR & Human Capital',
      'Emotional Intelligence',
      'Mindset Transformation',
    ],
    stat1Number: '15+',
    stat1Label: 'Years Experience',
    stat2Number: '1000+',
    stat2Label: 'People Targeted by 2027',
    ctaLabel: 'Meet Dr. Shivani',
    ctaHref: '/about',
  },
];

const AUTO_SLIDE_MS = 5000;

export function FounderSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % COACH_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + COACH_SLIDES.length) % COACH_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const current = COACH_SLIDES[activeIndex];

  return (
    <section
      className="py-24 bg-[#FCF8FB] overflow-hidden relative"
      aria-labelledby="founder-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background botanical gradient with organic floating */}
      <div
        className="absolute top-1/2 left-0 w-96 h-96 rounded-full opacity-40 pointer-events-none -translate-y-1/2 -translate-x-1/3 animate-float-slow"
        style={{ background: 'radial-gradient(circle, #FBE8F0 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-0 w-72 h-72 rounded-full opacity-30 pointer-events-none -translate-y-1/2 translate-x-1/3 animate-float-reverse"
        style={{ background: 'radial-gradient(circle, #EEE7FA 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT — Sliding Portrait Frame */}
          <div className="lg:col-span-5 relative">
            <AnimatedSection direction="scale" delay={50} className="relative isolate">
              {/* Decorative solid lavender circle overlapping behind image */}
              <div
                className="absolute -top-5 -left-4 sm:-top-7 sm:-left-7 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#EEE7FA] border-2 border-[#C9A5E8]/60 pointer-events-none animate-pulse-soft z-0 shadow-xs"
                aria-hidden="true"
              />

              {/* Foreground Image Card with horizontal slide track */}
              <div className="relative z-10 rounded-3xl overflow-hidden aspect-[4/5] shadow-xl shadow-[rgba(74,52,80,0.10)] border border-[#EDE7EE] bg-white">
                <div
                  className="flex h-full w-full transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                  {COACH_SLIDES.map((coach) => (
                    <div key={coach.id} className="relative w-full h-full shrink-0">
                      <Image
                        src={coach.image}
                        alt={coach.imageAlt}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 1024px) 90vw, 40vw"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#FBE8F0]/25 via-transparent to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Credential badge (bottom right of image) */}
              <div className="absolute -bottom-4 right-2 sm:-bottom-6 sm:-right-6 bg-white text-[#25222A] rounded-2xl p-4 sm:p-5 shadow-xl z-20 max-w-[205px] sm:max-w-[220px] border border-[#EDE7EE] animate-bounce-subtle">
                <p className="font-serif text-xs italic text-[#9B70C7] mb-1 transition-all duration-300">
                  {current.badgeTitle}
                </p>
                <p className="font-sans text-xs text-[#6E6872] leading-snug transition-all duration-300">
                  {current.badgeSubtitle}
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* RIGHT — Sliding Coach Details */}
          <div className="lg:col-span-7">
            <AnimatedSection direction="up" delay={150}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-[1px] w-10 bg-gradient-to-r from-[#C9A5E8] to-[#E99AB8]" aria-hidden="true" />
                  <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#9B70C7] uppercase">
                    Meet Your Coaches
                  </p>
                </div>

                {/* Coach Switcher Pills + Prev/Next */}
                <div className="flex items-center gap-2" role="tablist" aria-label="Select coach profile">
                  {COACH_SLIDES.map((coach, idx) => {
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

              <h2
                id="founder-heading"
                className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-[#25222A] leading-[1.15] mb-6"
              >
                Helping People Unlock
                <br />
                <span className="text-[#9B70C7] italic">Their Human Potential</span>
              </h2>

              <LavenderDivider className="mb-6" />

              {/* Animated slide content wrapper */}
              <div key={current.id} className="animate-fade-in-up">
                <p className="font-sans text-base text-[#6E6872] leading-relaxed mb-6 min-h-[78px]">
                  {current.intro}
                </p>

                {/* Key Expertise Chips */}
                <div className="flex flex-wrap gap-2.5 mb-6">
                  {current.chips.map((chip) => (
                    <span
                      key={chip}
                      className="font-sans text-xs font-medium px-3.5 py-1.5 rounded-full bg-[#EEE7FA] text-[#7F55A8] border border-[#C9A5E8]/40 hover:scale-105 hover:bg-[#E4D7F7] transition-all duration-200 cursor-default"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                {/* Credibility Stats */}
                <div className="grid grid-cols-2 gap-6 p-6 bg-white rounded-2xl border border-[#EDE7EE] mb-6 shadow-xs hover:shadow-md transition-shadow duration-300">
                  <StatCard number={current.stat1Number} label={current.stat1Label} />
                  <StatCard number={current.stat2Number} label={current.stat2Label} />
                </div>

                {/* CTA + Slide Navigation Controls */}
                <div className="flex items-center justify-between gap-4">
                  <Link
                    href={current.ctaHref}
                    className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#9B70C7] hover:text-[#865CB5] transition-colors duration-200 group"
                    aria-label={current.shortName}
                  >
                    <span>{current.ctaLabel}</span>
                    <svg
                      width="16"
                      height="16"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>

                  {/* Subtle Prev / Dots / Next controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous coach"
                      className="w-8 h-8 rounded-full bg-white border border-[#EDE7EE] hover:border-[#C9A5E8] hover:bg-[#EEE7FA]/60 text-[#6E6872] hover:text-[#9B70C7] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <div className="flex items-center gap-1.5 px-1">
                      {COACH_SLIDES.map((coach, idx) => (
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
                      aria-label="Next coach"
                      className="w-8 h-8 rounded-full bg-white border border-[#EDE7EE] hover:border-[#C9A5E8] hover:bg-[#EEE7FA]/60 text-[#6E6872] hover:text-[#9B70C7] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </Container>
    </section>
  );
}
