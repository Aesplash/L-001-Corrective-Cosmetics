import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_INFO } from '../data/academyData';

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Payback Estimator', href: '#roi-estimator' },
  { label: 'Kit & Support', href: '#kit-support' },
  { label: 'Graduates', href: '#graduates' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F4]/95 backdrop-blur-md border-b border-[#1E1A18]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark + Official Crest */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 font-serif text-lg sm:text-xl font-semibold tracking-wider text-[#1E1A18] whitespace-nowrap shrink-0"
        >
          <img
            src="/assets/brand/logo_crest_icon.png"
            alt=""
            aria-hidden="true"
            className="h-9 w-auto object-contain shrink-0"
          />
          <span>{BRAND_INFO.shortName}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A403B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#1E1A18] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#courses"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide uppercase bg-[#1E1A18] text-[#FAF7F4] rounded-md hover:bg-[#332C28] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Enroll Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#1E1A18]/15 text-[#1E1A18] hover:bg-[#F3EDE6] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#1E1A18]/10 bg-[#FAF7F4] px-6 py-5 space-y-3">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-[#1E1A18] border-b border-[#1E1A18]/8"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#courses"
            onClick={() => setMobileOpen(false)}
            className="mt-3 w-full inline-flex items-center justify-center px-5 py-3 text-xs font-semibold tracking-wide uppercase bg-[#1E1A18] text-[#FAF7F4] rounded-md"
          >
            Explore Courses & Enroll
          </a>
        </div>
      )}
    </header>
  );
}
