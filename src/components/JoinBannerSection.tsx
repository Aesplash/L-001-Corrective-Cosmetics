import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND_INFO } from '../data/academyData';

const PRACTITIONER_BENEFITS = [
  'AAM Board Certified Instruction & Certificate of Specialization',
  'Clinical Hardware & Permablend Starter Kit Included',
  'Business-in-a-Box Flyers, Video Ads & Starter Photo Portfolio',
  '1-Year Thinkific Portal & 24/7 Student Support App Access',
];

export default function JoinBannerSection() {
  return (
    <section
      aria-labelledby="join-banner-heading"
      className="py-14 lg:py-18 bg-[#F3EDE6] border-t border-[#1E1A18]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="relative rounded-2xl overflow-hidden bg-[#1E1A18] text-[#FAF7F4] border border-[#C5A059]/35 p-8 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & Conversion Action */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3.5">
                <img
                  src="/assets/brand/logo_crest_icon.png"
                  alt="The Center CFPACC Official Crest"
                  className="h-12 w-auto object-contain shrink-0"
                />
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A059]">
                  Be One of Us · Join Our Certified Practitioners
                </p>
              </div>

              <h2
                id="join-banner-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#FAF7F4] leading-[1.12] tracking-tight text-balance"
              >
                Step Into Permanent Cosmetics With Clinical Equipment &amp; Confidence
              </h2>

              <p className="text-sm sm:text-base text-[#D6CEC5] leading-relaxed max-w-2xl">
                Replace guesswork with AAM Board Certified instruction, direct-distributor hardware, and ready-to-launch studio marketing so you can begin booking high-value procedures immediately after certification.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={BRAND_INFO.thinkificPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-wider uppercase bg-[#C5A059] text-[#1E1A18] rounded-md hover:bg-[#D4B16E] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Enroll Now
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#courses"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#FAF7F4] border border-white/25 rounded-md hover:border-[#C5A059] hover:bg-white/5 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Compare All 12 Courses
                </a>
              </div>
            </div>

            {/* Right Structured Trust Panel */}
            <div className="lg:col-span-5 bg-white/[0.04] rounded-xl border border-[#C5A059]/25 p-6 sm:p-7 space-y-5">
              <div className="pb-4 border-b border-white/10">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C5A059]">
                  Every Graduate Receives
                </span>
              </div>

              <ul className="space-y-3.5">
                {PRACTITIONER_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-[#FAF7F4]">
                    <Check
                      className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D6CEC5]">
                <span>Orlando Admissions</span>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="font-semibold text-[#C5A059] hover:text-[#FAF7F4] transition-colors tabular-nums"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
