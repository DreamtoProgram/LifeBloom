'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';

// ============================================================
// Navbar — Sticky, translucent → white on scroll
// Design: White + Lavender/Purple palette
// ============================================================

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Life Coaching', href: '/services/life-coaching' },
      { label: 'Career Coaching', href: '/services/career-professional-coaching' },
      { label: 'Mindfulness', href: '/services/mindfulness-stress-management' },
      { label: 'Emotional Intelligence', href: '/services/emotional-intelligence' },
      { label: 'Corporate Workshops', href: '/services/corporate-workshops' },
      { label: 'NLP', href: '/services/nlp-transformation' },
    ],
  },
  { label: 'Who We Help', href: '/who-we-help' },
  { label: 'Insights', href: '/insights' },
  { label: 'Workshops', href: '/workshops' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  const isHomePage = pathname === '/';

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navbarBg = scrolled || !isHomePage
    ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#EDE7EE]'
    : 'bg-white/80 backdrop-blur-sm';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navbarBg}`}
        role="banner"
      >
        <nav
          className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[72px] md:h-[80px]"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0"
            aria-label="Ovoid Solution — Home"
          >
            <LogoMark />
            <div>
              <div className="font-serif text-lg sm:text-xl font-semibold leading-none tracking-tight text-[#25222A]">
                Ovoid Solution
              </div>
              <div className="text-[9px] sm:text-[10px] font-sans text-[#6E6872] tracking-[0.12em] uppercase leading-none mt-0.5">
                Empower. Transform. Grow.
              </div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              if (link.children) {
                return (
                  <li key={link.href} className="relative group">
                    <button
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-sans font-medium rounded-lg transition-colors duration-200
                        ${isActive ? 'text-[#9B70C7] font-semibold' : 'text-[#6E6872]'}
                        hover:text-[#9B70C7] hover:bg-[#EEE7FA]/60`}
                      aria-haspopup="true"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen(!servicesOpen)}
                    >
                      {link.label}
                      <ChevronDownIcon className="w-3.5 h-3.5" />
                    </button>
                    {/* Dropdown */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="bg-white rounded-2xl shadow-xl border border-[#EDE7EE] p-2 min-w-[220px]">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-4 py-2.5 text-sm font-sans text-[#25222A] rounded-xl hover:bg-[#EEE7FA] hover:text-[#9B70C7] transition-colors duration-150"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block px-3 py-2 text-sm font-sans font-medium rounded-lg transition-colors duration-200
                      ${isActive
                        ? 'text-[#9B70C7] font-semibold'
                        : 'text-[#6E6872] hover:text-[#9B70C7] hover:bg-[#EEE7FA]/60'
                      }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button
              href="/contact"
              variant="primary"
              size="md"
              icon={<ArrowRightIcon />}
            >
              Start Your Journey
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-[#9B70C7] hover:bg-[#EEE7FA] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <CloseIcon /> : <HamburgerIcon />}
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-[#25222A]/30 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        {/* Drawer */}
        <div
          className={`absolute top-0 right-0 h-full w-[85%] max-w-[340px] bg-white shadow-2xl transition-transform duration-300 flex flex-col justify-between overflow-y-auto ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            {/* Mobile menu header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#EDE7EE] bg-[#FCF8FB]">
              <div className="flex items-center gap-2">
                <LogoMark size="sm" />
                <span className="font-serif text-lg font-semibold text-[#25222A]">Ovoid Solution</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 rounded-full text-[#9B70C7] hover:bg-[#EEE7FA] flex items-center justify-center transition-colors"
                aria-label="Close menu"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Mobile nav links */}
            <nav className="px-4 py-4" aria-label="Mobile navigation">
              <ul className="space-y-1" role="list">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));

                  if (link.children) {
                    return (
                      <li key={link.href}>
                        <button
                          onClick={() => setServicesOpen(!servicesOpen)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-sans text-base font-medium transition-colors text-left ${
                            isActive
                              ? 'bg-[#EEE7FA] text-[#7F55A8]'
                              : 'text-[#25222A] hover:bg-[#FCF8FB]'
                          }`}
                          aria-expanded={servicesOpen}
                        >
                          <span>{link.label}</span>
                          <ChevronDownIcon
                            className={`w-4 h-4 transition-transform duration-200 ${
                              servicesOpen ? 'rotate-180 text-[#9B70C7]' : 'text-[#6E6872]'
                            }`}
                          />
                        </button>
                        {servicesOpen && (
                          <ul className="pl-4 pr-1 py-1 space-y-1 mt-1 border-l-2 border-[#EEE7FA] ml-4">
                            {link.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block px-3 py-2.5 rounded-lg font-sans text-sm text-[#6E6872] hover:text-[#9B70C7] hover:bg-[#EEE7FA]/60 transition-colors"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-4 py-3 rounded-xl font-sans text-base font-medium transition-colors
                          ${isActive
                            ? 'bg-[#9B70C7] text-white'
                            : 'text-[#25222A] hover:bg-[#EEE7FA] hover:text-[#9B70C7]'
                          }`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Bottom actions */}
          <div className="p-4 bg-[#FCF8FB] border-t border-[#EDE7EE] space-y-3">
            <Button href="/contact" variant="primary" size="lg" fullWidth onClick={() => setMobileOpen(false)}>
              Start Your Journey
            </Button>
            <div className="pt-2 text-center">
              <p className="text-xs text-[#6E6872] font-sans">
                Phagwara, Punjab, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ============================================================
// Inline SVGs
// ============================================================

function LogoMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const s = size === 'sm' ? 30 : 38;
  return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#FCF8FB" stroke="#C9A5E8" strokeWidth="2.2" />
      <path d="M30.5 46.5 C21 47.5, 13.5 43.5, 11.5 36.5 C18 36.5, 24.5 40, 30.5 46.5 Z" fill="#F7C2D7" stroke="#9B70C7" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M33.5 46.5 C43 47.5, 50.5 43.5, 52.5 36.5 C46 36.5, 39.5 40, 33.5 46.5 Z" fill="#F7C2D7" stroke="#9B70C7" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M30.5 46 C19.5 43, 13 34.5, 14 25 C21 27, 26 35, 30.5 46 Z" fill="#DFC7F4" stroke="#7B3E98" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M33.5 46 C44.5 43, 51 34.5, 50 25 C43 27, 38 35, 33.5 46 Z" fill="#DFC7F4" stroke="#7B3E98" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M31 45.5 C21.5 39, 19.5 27.5, 23 18 C27.5 23, 29.5 33.5, 31 45.5 Z" fill="#C9A5E8" stroke="#7B3E98" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M33 45.5 C42.5 39, 44.5 27.5, 41 18 C36.5 23, 34.5 33.5, 33 45.5 Z" fill="#C9A5E8" stroke="#7B3E98" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M32 46 C24.5 37, 24.5 23.5, 32 13.5 C39.5 23.5, 39.5 37, 32 46 Z" fill="#9B70C7" stroke="#6E3587" strokeWidth="1.25" strokeLinejoin="round" />
      <path d="M32 18.5 C30 26, 30 35, 32 42.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      <path d="M21 49.5 Q32 52.5, 43 49.5" stroke="#E99AB8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}
