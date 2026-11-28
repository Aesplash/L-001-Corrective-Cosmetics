import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/academyData';

const HARDWARE_ITEMS = [
  {
    name: 'Alpha i PMU Machine',
    detail:
      'Low-vibration digital rotary handpiece engineered for nano hairstrokes, lip pixelation, eyeliner, and SMP follicle spacing.',
  },
  {
    name: 'Plamore Fibroblast Plasma Pen',
    detail:
      'Calibrated micro-arc frequency control for non-surgical eyelid tightening, neck firming, and collagen resurfacing.',
  },
  {
    name: 'Halopen Microneedling Device',
    detail:
      'Automated vertical collagen induction pen with adjustable needle depth and proprietary BB Halo peptide infusion protocols.',
  },
  {
    name: 'Permablend, Tina Davies & Scalp Doctors',
    detail:
      'Authentic pigments, blades, and SMP solutions—plus exclusive student discounts across all 7 official partner brands.',
  },
];

const BUSINESS_BOX_ITEMS = [
  {
    index: '01.',
    title: 'Complete Starter Kit + Free Worldwide Shipping',
    detail: 'Ships directly to your studio at no extra cost (training-and-certification option without kit also available when offered).',
  },
  {
    index: '02.',
    title: 'Marketing Flyers, Video Ads & Starter Portfolio',
    detail: 'Ready-to-post promotional assets and reference photography to help you book clients immediately.',
  },
  {
    index: '03.',
    title: 'Study Manuals & 24/7 Student Support App',
    detail: 'Printed reference manuals paired with direct ongoing guidance inside The Center Support App.',
  },
  {
    index: '04.',
    title: '1-Year Online Access & Foil-Stamped Certificate',
    detail: 'Complete training comfortably in 48 hours with 12 months of 24/7 Thinkific access and a mailed foil-stamped certificate.',
  },
];

const PARTNER_BRANDS = [
  'Alpha i',
  'BB Halo',
  'Halopen',
  'Plamore Plasma Pen',
  'Permablend Pigment',
  'Scalp Doctors SMP',
  'Tina Davies Microblades',
];

export default function KitBusinessSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="kit-support"
      aria-labelledby="kit-heading"
      className="scroll-mt-20 py-16 lg:py-22 bg-[#FAF7F4]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Hardware Photography & Equipment Breakdown */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#EFE7DE] border border-[#1E1A18]/10">
              {!imgError ? (
                <img
                  src="/src/assets/images/kit_business_box_1795761994822.jpg"
                  alt="Physical PMU equipment, Permablend pigments, hardcover curriculum manual, and Certificate of Specialization"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F3EDE6] to-[#E6DDD3]">
                  <span className="font-serif text-2xl text-[#1E1A18]">
                    Hardware &amp; Permablend Kit Included
                  </span>
                  <span className="mt-2 text-sm text-[#4A403B]">
                    Alpha i PMU Machine · Fibroblast Pen · Halopen
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {HARDWARE_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="p-4 rounded-lg bg-white border border-[#1E1A18]/10 space-y-1.5"
                >
                  <h3 className="font-sans text-sm sm:text-base font-semibold text-[#1E1A18]">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A403B] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Business-in-a-Box + 1-Year Online Access & Specialization */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#F3EDE6] rounded-xl border border-[#1E1A18]/10 p-7 sm:p-10">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7B3B]">
                  Included With Every Enrollment
                </p>
                <h2
                  id="kit-heading"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1A18] tracking-tight text-balance"
                >
                  Hardware, Permablend Pigments &amp; Your Business-in-a-Box
                </h2>
                <p className="text-sm sm:text-base text-[#4A403B] leading-relaxed">
                  As both an accredited Orlando institute and direct distributor for esthetic devices and cosmetics, The Center eliminates separate vendor markups so you graduate fully equipped to book paying clients immediately.
                </p>
              </div>

              <div className="divide-y divide-[#1E1A18]/10 border-y border-[#1E1A18]/10">
                {BUSINESS_BOX_ITEMS.map((item) => (
                  <div key={item.index} className="py-4 flex items-start gap-4">
                    <span className="font-serif text-lg font-medium text-[#9E7B3B] tabular-nums shrink-0 pt-0.5">
                      {item.index}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-semibold text-[#1E1A18]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A403B] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-[#4A403B]">
                <span className="font-semibold text-[#1E1A18] block">
                  PayPal Financing &amp; Shop Pay Installments Accepted
                </span>
                <span>AAM Board Certified Instruction · Free Worldwide Kit Shipping</span>
              </div>
              <a
                href={BRAND_INFO.thinkificPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wide uppercase bg-[#1E1A18] text-[#FAF7F4] rounded-md hover:bg-[#332C28] transition-colors whitespace-nowrap shrink-0"
              >
                Visit Student Portal
                <ArrowUpRight className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Exclusive Student Partner Brands Strip (Clean unboxed typography) */}
        <div className="mt-10 pt-8 border-t border-[#1E1A18]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#9E7B3B] shrink-0">
            Exclusive Student Partner Brands
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#4A403B]">
            {PARTNER_BRANDS.map((brand, idx) => (
              <span key={brand} className="inline-flex items-center gap-3">
                <span className="font-medium text-[#1E1A18]">{brand}</span>
                {idx < PARTNER_BRANDS.length - 1 && (
                  <span aria-hidden="true" className="text-[#C5A059]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
