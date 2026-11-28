import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { BRAND_INFO, FAQS, FaqCategory } from '../data/academyData';

type FaqFilter = 'All' | FaqCategory;

const FAQ_TABS: FaqFilter[] = ['All', 'Certification', 'Kits & Hardware', 'Payment Plans'];

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<FaqFilter>('All');
  const [openId, setOpenId] = useState<string>(FAQS[0]?.id ?? '');

  const visibleFaqs =
    activeCategory === 'All'
      ? FAQS
      : FAQS.filter((item) => item.category === activeCategory);

  const handleTabChange = (tab: FaqFilter) => {
    setActiveCategory(tab);
    const nextList = tab === 'All' ? FAQS : FAQS.filter((item) => item.category === tab);
    if (nextList.length > 0 && !nextList.some((item) => item.id === openId)) {
      setOpenId(nextList[0].id);
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 py-16 lg:py-22 bg-[#FAF7F4] border-t border-[#1E1A18]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro + Topic Filters */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7B3B]">
                Admissions &amp; Enrollment Clarity
              </p>
              <h2
                id="faq-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1A18] tracking-tight text-balance"
              >
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-[#4A403B] leading-relaxed">
                Straightforward answers on licensing prerequisites, what arrives inside your clinical kit, and flexible tuition installment options before you enroll.
              </p>
            </div>

            {/* Interactive Topic Tabs */}
            <div
              role="tablist"
              aria-label="Filter frequently asked questions"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFE7DE] rounded-lg border border-[#1E1A18]/10"
            >
              {FAQ_TABS.map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => handleTabChange(tab)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#1E1A18] text-[#FAF7F4]'
                        : 'text-[#4A403B] hover:text-[#1E1A18] hover:bg-white/60'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Direct Admissions Callout Card */}
            <div className="p-6 rounded-xl bg-[#F3EDE6] border border-[#1E1A18]/10 space-y-3">
              <div className="font-sans text-base font-semibold text-[#1E1A18]">
                Need Personal Guidance on State Licensing or Multi-Course Bundles?
              </div>
              <p className="text-xs sm:text-sm text-[#4A403B] leading-relaxed">
                Speak directly with our Orlando admissions desk at{' '}
                <a
                  href={BRAND_INFO.phoneHref}
                  className="font-semibold text-[#1E1A18] underline decoration-[#C5A059] underline-offset-4 tabular-nums"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>{' '}
                or browse open cohorts on Thinkific.
              </p>
              <div className="pt-1">
                <a
                  href={BRAND_INFO.thinkificPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#1E1A18] hover:text-[#9E7B3B] transition-colors"
                >
                  Open Thinkific Catalog
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Accordion List with Smooth Motion */}
          <div className="lg:col-span-7 divide-y divide-[#1E1A18]/12 border-y border-[#1E1A18]/12">
            {visibleFaqs.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;
              const numberLabel = String(idx + 1).padStart(2, '0');

              return (
                <div key={item.id} className="py-1">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full py-5 flex items-start justify-between gap-6 text-left group"
                  >
                    <div className="space-y-1.5 pr-2">
                      <div className="flex items-center gap-2 text-xs text-[#786C65]">
                        <span className="font-serif text-sm font-medium text-[#9E7B3B] tabular-nums">
                          {numberLabel}.
                        </span>
                        <span className="font-medium text-[#9E7B3B]">{item.category}</span>
                      </div>
                      <span className="block font-sans text-base sm:text-lg font-semibold text-[#1E1A18] group-hover:text-[#9E7B3B] transition-colors leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-2 w-9 h-9 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#1E1A18] text-[#FAF7F4] border-[#1E1A18]'
                          : 'bg-white text-[#1E1A18] border-[#1E1A18]/15 group-hover:border-[#C5A059]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-12 text-sm sm:text-[15px] text-[#4A403B] leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
