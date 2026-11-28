import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Star } from 'lucide-react';
import { BRAND_INFO, COURSES, TESTIMONIALS } from '../data/academyData';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  interest: COURSES[0].title,
  message: '',
};

export default function TestimonialsAndContact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name so our admissions team can address you.');
      return;
    }
    if (!emailValid) {
      setErrorMsg('Please provide a valid email address for syllabus and kit details.');
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'contact-form',
          fullName: trimmedName,
          email: trimmedEmail,
          phone: form.phone.trim(),
          interest: form.interest,
          message: form.message.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setErrorMsg(data.error || 'Unable to submit your inquiry right now. Please try again.');
        return;
      }

      setSubmittedName(trimmedName);
      setForm(INITIAL_FORM);
    } catch {
      setErrorMsg('Connection issue while sending inquiry. Please call 1-754-777-9776 or retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Verified Graduate Testimonials */}
      <section
        id="graduates"
        aria-labelledby="graduates-heading"
        className="scroll-mt-20 py-16 lg:py-22 bg-[#F3EDE6] border-t border-[#1E1A18]/10"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl space-y-3 mb-10">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7B3B]">
              94% Recommend on Facebook · Verified Graduates &amp; Clients
            </p>
            <h2
              id="graduates-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1A18] tracking-tight text-balance"
            >
              Trusted by Graduates &amp; Corrective Clients
            </h2>
            <p className="text-sm text-[#4A403B] leading-relaxed">
              Verified 5-star reviews from certified graduates under Director Krista Thompson and official Facebook recommendations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {TESTIMONIALS.map((item) => {
              const initials = item.name
                .split(' ')
                .map((part) => part[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();

              return (
                <figure
                  key={item.id}
                  className="bg-[#FAF7F4] rounded-xl border border-[#1E1A18]/10 p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <div className="text-xs font-semibold text-[#B86B77]">{item.outcome}</div>
                    </div>
                    <blockquote className="text-sm sm:text-[15px] text-[#1E1A18] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="pt-4 border-t border-[#1E1A18]/10 flex items-center gap-3.5">
                    {item.avatar ? (
                      <img
                        src={item.avatar}
                        alt={`${item.name} graduate portrait`}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover border border-[#C5A059]/50 shrink-0"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="w-11 h-11 rounded-full bg-[#EFE7DE] border border-[#1E1A18]/15 flex items-center justify-center font-serif text-sm font-semibold text-[#1E1A18] shrink-0"
                      >
                        {initials}
                      </div>
                    )}
                    <div className="space-y-0.5 min-w-0">
                      <div className="font-sans text-base font-semibold text-[#1E1A18] truncate">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#786C65] truncate">
                        {item.track} · {item.location}
                      </div>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Orlando Campus & Admissions Inquiry */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-20 py-16 lg:py-22 bg-[#FAF7F4] border-t border-[#1E1A18]/10"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Campus Details */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7B3B]">
                  Orlando Campus &amp; Device Distribution
                </p>
                <h2
                  id="contact-heading"
                  className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1A18] tracking-tight text-balance"
                >
                  Speak With Admissions or Reserve Your Cohort Seat
                </h2>
                <p className="text-sm sm:text-base text-[#4A403B] leading-relaxed">
                  Have questions about Florida PMU licensing, live model scheduling, or wholesale device pricing for your clinic? Reach our Orlando team directly.
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-[#1E1A18]/10 text-sm text-[#4A403B]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9E7B3B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#1E1A18]">Orlando Training Institute</div>
                    <a
                      href={BRAND_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1E1A18] underline decoration-[#C5A059]/60 underline-offset-4 transition-colors"
                    >
                      {BRAND_INFO.address}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9E7B3B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#1E1A18]">Direct Admissions Phone</div>
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="hover:text-[#1E1A18] transition-colors tabular-nums"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#9E7B3B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-[#1E1A18]">Admissions &amp; Distributor Desk</div>
                    <a
                      href={BRAND_INFO.emailHref}
                      className="hover:text-[#1E1A18] transition-colors"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="text-xs text-[#786C65] pt-2">{BRAND_INFO.hours}</div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-[#1E1A18]/10 p-6 sm:p-8">
              {submittedName ? (
                <div className="h-full flex flex-col justify-center items-start space-y-4 py-8">
                  <CheckCircle2 className="w-9 h-9 text-[#9E7B3B]" aria-hidden="true" />
                  <h3 className="font-serif text-3xl font-medium text-[#1E1A18]">
                    Inquiry Received, {submittedName}
                  </h3>
                  <p className="text-sm text-[#4A403B] leading-relaxed max-w-lg">
                    Our Orlando admissions coordinator has logged your request and will follow up with upcoming training dates and starter kit specifications. For immediate booking assistance, call{' '}
                    <a href={BRAND_INFO.phoneHref} className="font-semibold text-[#1E1A18] underline">
                      {BRAND_INFO.phoneDisplay}
                    </a>{' '}
                    or email{' '}
                    <a href={BRAND_INFO.emailHref} className="font-semibold text-[#1E1A18] underline">
                      {BRAND_INFO.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedName(null)}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wide border border-[#1E1A18]/20 rounded-md text-[#1E1A18] hover:bg-[#F3EDE6] transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1E1A18]">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#1E1A18]/15 rounded-md text-[#1E1A18] placeholder:text-[#786C65]/70"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#1E1A18]">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="(407) 555-0192"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#1E1A18]/15 rounded-md text-[#1E1A18] placeholder:text-[#786C65]/70"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1E1A18]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@studio.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#1E1A18]/15 rounded-md text-[#1E1A18] placeholder:text-[#786C65]/70"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-interest" className="block text-xs font-semibold text-[#1E1A18]">
                        Course or Device Interest
                      </label>
                      <select
                        id="contact-interest"
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#1E1A18]/15 rounded-md text-[#1E1A18]"
                      >
                        {COURSES.map((course) => (
                          <option key={course.id} value={course.title}>
                            {course.title} (${course.tuition.toLocaleString()})
                          </option>
                        ))}
                        <option value="Wholesale Esthetic Device Distribution">
                          Wholesale Esthetic Device Distribution
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1E1A18]">
                      Goals or Questions
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your preferred Orlando cohort month or licensing background..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F4] border border-[#1E1A18]/15 rounded-md text-[#1E1A18] placeholder:text-[#786C65]/70"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-[#B86B77]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-[#786C65]">
                      Direct response from Orlando admissions within 1 business day.
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-3 text-xs font-semibold tracking-wide uppercase bg-[#1E1A18] text-[#FAF7F4] rounded-md hover:bg-[#332C28] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                    >
                      {isSubmitting ? 'Sending Inquiry...' : 'Request Cohort Details'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
