import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { BRAND_INFO, LEGAL_DOCUMENTS, LegalDocument } from '../data/academyData';
import { useModalAccessibility } from '../hooks/useModalAccessibility';

export default function FooterAndLegal() {
  const [activeLegalId, setActiveLegalId] = useState<LegalDocument['id'] | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const activeDoc = activeLegalId ? LEGAL_DOCUMENTS[activeLegalId] : null;

  useModalAccessibility(Boolean(activeDoc), () => setActiveLegalId(null), modalRef);

  return (
    <footer className="bg-[#1E1A18] text-[#FAF7F4] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-3">
            <img
              src="/assets/brand/logo_full_transparent.png"
              alt={BRAND_INFO.fullName}
              className="h-24 w-auto object-contain"
            />
            <p className="text-xs uppercase tracking-[0.12em] text-[#C5A059]">
              {BRAND_INFO.tagline}
            </p>
            <p className="text-sm text-[#D6CEC5] leading-relaxed max-w-md pt-1">
              <a
                href={BRAND_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FAF7F4] transition-colors"
              >
                {BRAND_INFO.address}
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#D6CEC5] pt-1">
              <a href={BRAND_INFO.phoneHref} className="hover:text-[#C5A059] transition-colors tabular-nums">
                {BRAND_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <a href={BRAND_INFO.emailHref} className="hover:text-[#C5A059] transition-colors">
                {BRAND_INFO.email}
              </a>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C5A059]">
              Academy
            </h3>
            <ul className="space-y-2 text-sm text-[#D6CEC5]">
              <li>
                <a href="#courses" className="hover:text-[#FAF7F4] transition-colors">
                  All Certification Courses
                </a>
              </li>
              <li>
                <a href="#roi-estimator" className="hover:text-[#FAF7F4] transition-colors">
                  Procedure Payback Estimator
                </a>
              </li>
              <li>
                <a href="#kit-support" className="hover:text-[#FAF7F4] transition-colors">
                  Hardware &amp; Business-in-a-Box
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#FAF7F4] transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#graduates" className="hover:text-[#FAF7F4] transition-colors">
                  Graduate Testimonials
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.thinkificPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF7F4] transition-colors"
                >
                  Thinkific Student Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Modal Triggers */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C5A059]">
              Policies &amp; Disclosures
            </h3>
            <ul className="space-y-2 text-sm text-[#D6CEC5]">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveLegalId('privacy')}
                  className="hover:text-[#FAF7F4] transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveLegalId('terms')}
                  className="hover:text-[#FAF7F4] transition-colors text-left"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveLegalId('accreditation')}
                  className="hover:text-[#FAF7F4] transition-colors text-left"
                >
                  Training &amp; Licensing Disclosure
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Preview Protection */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#A59A91]">
          <div>
            &copy; {new Date().getFullYear()} {BRAND_INFO.fullName}. All rights reserved.
          </div>
          <div className="text-[#C5A059] font-medium">{BRAND_INFO.footerCredit}</div>
        </div>
      </div>

      {/* Animated Legal Document Modal */}
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E1A18]/75 backdrop-blur-xs"
            onClick={() => setActiveLegalId(null)}
          >
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-xl max-h-[85vh] overflow-y-auto bg-[#FAF7F4] text-[#1E1A18] rounded-xl border border-[#1E1A18]/15 p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1E1A18]/10">
                <div>
                  <span className="text-xs font-medium text-[#9E7B3B]">{activeDoc.updated}</span>
                  <h3
                    id="legal-modal-title"
                    className="font-serif text-3xl font-medium text-[#1E1A18] mt-0.5"
                  >
                    {activeDoc.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLegalId(null)}
                  aria-label="Close legal notice"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#1E1A18]/15 text-[#1E1A18] hover:bg-[#EFE7DE] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                {activeDoc.sections.map((section) => (
                  <div key={section.heading} className="space-y-1.5">
                    <h4 className="text-sm font-semibold text-[#1E1A18]">{section.heading}</h4>
                    <p className="text-sm text-[#4A403B] leading-relaxed">{section.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 pt-4 border-t border-[#1E1A18]/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveLegalId(null)}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wide bg-[#1E1A18] text-[#FAF7F4] rounded-md hover:bg-[#332C28] transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
