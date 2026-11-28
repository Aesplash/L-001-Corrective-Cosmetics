import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { BRAND_INFO } from '../data/academyData';
import { useModalAccessibility } from '../hooks/useModalAccessibility';

const STORAGE_KEY = 'cfpacc_welcome_popup_dismissed';

export default function PopupMessage() {
  const [isOpen, setIsOpen] = useState(false);
  const [contactValue, setContactValue] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const dwellReadyRef = useRef(false);
  const interactedRef = useRef(false);
  const hasTriggeredRef = useRef(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage write errors
    }
  };

  useModalAccessibility(isOpen, handleClose, modalRef);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') {
        hasTriggeredRef.current = true;
        return;
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }

    const tryOpen = () => {
      if (hasTriggeredRef.current) return;
      if (dwellReadyRef.current && interactedRef.current) {
        hasTriggeredRef.current = true;
        setIsOpen(true);
        try {
          sessionStorage.setItem(STORAGE_KEY, '1');
        } catch {
          // Ignore storage write errors
        }
      }
    };

    const dwellTimer = window.setTimeout(() => {
      dwellReadyRef.current = true;
      tryOpen();
    }, 10500);

    const onScroll = () => {
      if (window.scrollY > 220) {
        interactedRef.current = true;
        tryOpen();
      }
    };

    const onInteract = () => {
      interactedRef.current = true;
      tryOpen();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', onInteract, { passive: true });

    return () => {
      window.clearTimeout(dwellTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onInteract);
    };
  }, []);

  const handleQuickRequest = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = contactValue.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);
    const digits = cleaned.replace(/\D/g, '');
    const isPhone = digits.length >= 10;

    if (!isEmail && !isPhone) {
      setErrorMsg('Please enter a valid email address or 10-digit phone number.');
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'popup-concierge',
          email: isEmail ? cleaned : '',
          phone: isPhone ? cleaned : '',
          interest: 'Kit List & Payment Plan Request',
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setErrorMsg(data.error || 'Unable to send request right now. Please try again.');
        return;
      }

      setSubmitted(true);
      setContactValue('');
    } catch {
      setErrorMsg('Connection issue while sending. Call 1-754-777-9776 or visit Thinkific directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-message-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E1A18]/65 backdrop-blur-xs"
          onClick={handleClose}
        >
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-[#FAF7F4] text-[#1E1A18] rounded-xl border border-[#C5A059]/40 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Accent Header Band */}
            <div className="bg-[#1E1A18] text-[#FAF7F4] px-6 py-5 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <img
                  src="/assets/brand/logo_crest_icon.png"
                  alt=""
                  aria-hidden="true"
                  className="h-11 w-auto object-contain shrink-0 mt-0.5"
                />
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C5A059]">
                    {BRAND_INFO.shortName} · Orlando Admissions Message
                  </p>
                  <h2
                    id="popup-message-title"
                    className="font-serif text-xl sm:text-2xl font-semibold text-[#FAF7F4] leading-snug"
                  >
                    Start With Your Clinical Kit &amp; Business-in-a-Box Included
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close admissions popup message"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-white/15 text-[#FAF7F4] hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body Content */}
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-sm text-[#4A403B] leading-relaxed">
                Complete your AAM-standard certification comfortably in 48 hours with 1-year online access, your starter kit shipped free worldwide (Alpha i, Plamore Plasma Pen, or Halopen), foil-stamped certificate by mail, and PayPal Financing or Shop Pay Installments at checkout.
              </p>

              {submitted ? (
                <div className="p-4 rounded-lg bg-[#F3EDE6] border border-[#1E1A18]/10 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#9E7B3B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1 text-xs sm:text-sm text-[#4A403B]">
                    <div className="font-semibold text-[#1E1A18]">Syllabus &amp; Payment Info Sent</div>
                    <p>
                      Our Orlando admissions coordinator has received your request and will reach out shortly. Need immediate assistance? Call{' '}
                      <a href={BRAND_INFO.phoneHref} className="font-semibold text-[#1E1A18] underline tabular-nums">
                        {BRAND_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickRequest} noValidate className="space-y-3">
                  <label
                    htmlFor="popup-contact-input"
                    className="block text-xs font-semibold tracking-wide uppercase text-[#4A403B]"
                  >
                    Request Kit List &amp; Payment Plan Details
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      id="popup-contact-input"
                      type="text"
                      value={contactValue}
                      onChange={(e) => setContactValue(e.target.value)}
                      placeholder="Email or phone number"
                      className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-[#1E1A18]/20 rounded-md text-[#1E1A18] placeholder:text-[#786C65]"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wide bg-[#C5A059] text-[#1E1A18] rounded-md hover:bg-[#D4B16E] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Info'}
                    </button>
                  </div>
                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-[#B86B77]">
                      {errorMsg}
                    </p>
                  )}
                </form>
              )}

              <div className="pt-4 border-t border-[#1E1A18]/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 text-xs font-semibold text-[#786C65] hover:text-[#1E1A18] transition-colors text-center"
                >
                  No Thanks, Continue Browsing
                </button>
                <a
                  href={BRAND_INFO.thinkificPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-semibold tracking-wide uppercase bg-[#1E1A18] text-[#FAF7F4] rounded-md hover:bg-[#332C28] transition-colors whitespace-nowrap"
                >
                  View Courses on Thinkific
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
