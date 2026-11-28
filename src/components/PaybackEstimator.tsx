import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { COURSES } from '../data/academyData';

export default function PaybackEstimator() {
  const [selectedCourseId, setSelectedCourseId] = useState<string>('lip-blush');
  const [sessionRate, setSessionRate] = useState<number>(650);
  const [clientsPerMonth, setClientsPerMonth] = useState<number>(6);

  const selectedCourse = useMemo(
    () => COURSES.find((c) => c.id === selectedCourseId) ?? COURSES[0],
    [selectedCourseId]
  );

  const handleCourseChange = (courseId: string) => {
    setSelectedCourseId(courseId);
    const matched = COURSES.find((c) => c.id === courseId);
    if (matched) {
      const clampedRate = Math.min(1500, Math.max(250, matched.defaultSessionRate));
      setSessionRate(clampedRate);
    }
  };

  const clientsToBreakEven = Math.ceil(selectedCourse.tuition / sessionRate);
  const monthsToBreakEven = clientsToBreakEven / clientsPerMonth;
  const weeksToBreakEven = Math.max(1, Math.round(monthsToBreakEven * 4.33));
  const monthlyGross = sessionRate * clientsPerMonth;
  const annualGross = monthlyGross * 12;
  const annualNetAfterTuition = annualGross - selectedCourse.tuition;

  const paybackTimeLabel =
    monthsToBreakEven <= 1
      ? `${weeksToBreakEven} ${weeksToBreakEven === 1 ? 'week' : 'weeks'}`
      : `${monthsToBreakEven.toFixed(1)} months`;

  return (
    <section
      id="roi-estimator"
      aria-labelledby="roi-heading"
      className="scroll-mt-20 py-16 lg:py-22 bg-[#F3EDE6] border-y border-[#1E1A18]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl space-y-3 mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7B3B]">
            Procedure Payback &amp; Income ROI Estimator
          </p>
          <h2
            id="roi-heading"
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1A18] tracking-tight text-balance"
          >
            See How Fast Your Certification &amp; Kit Pays for Itself
          </h2>
          <p className="text-sm sm:text-base text-[#4A403B] leading-relaxed">
            Average permanent cosmetic procedures earn $250–$1,500 per session, with annual touch-ups building long-term $100k+ studio potential. Select your course and monthly client volume below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Controls Card */}
          <div className="lg:col-span-6 bg-[#FAF7F4] rounded-xl border border-[#1E1A18]/10 p-6 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              {/* Course Selector */}
              <div className="space-y-2.5">
                <label
                  htmlFor="roi-course-select"
                  className="block text-xs font-semibold tracking-wide uppercase text-[#4A403B]"
                >
                  1. Choose Certification Course &amp; Included Kit
                </label>
                <select
                  id="roi-course-select"
                  value={selectedCourseId}
                  onChange={(e) => handleCourseChange(e.target.value)}
                  className="w-full px-4 py-3 text-sm font-medium bg-white text-[#1E1A18] border border-[#1E1A18]/20 rounded-md"
                >
                  {COURSES.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title} — ${course.tuition.toLocaleString()} ({course.equipmentIncluded})
                    </option>
                  ))}
                </select>
                <p className="text-xs text-[#786C65]">
                  Includes: {selectedCourse.equipmentIncluded} &amp; Business-in-a-Box
                </p>
              </div>

              {/* Procedure Rate Slider */}
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="roi-rate-slider"
                    className="text-xs font-semibold tracking-wide uppercase text-[#4A403B]"
                  >
                    2. Fee Per Client Session
                  </label>
                  <span className="font-serif text-2xl font-medium text-[#1E1A18] tabular-nums">
                    ${sessionRate.toLocaleString()} / session
                  </span>
                </div>
                <input
                  id="roi-rate-slider"
                  type="range"
                  min={250}
                  max={1500}
                  step={50}
                  value={sessionRate}
                  onChange={(e) => setSessionRate(Number(e.target.value))}
                  className="w-full luxury-slider"
                />
                <div className="flex justify-between text-xs text-[#786C65] tabular-nums">
                  <span>$250</span>
                  <span>$850</span>
                  <span>$1,500</span>
                </div>
              </div>

              {/* Clients Per Month Slider */}
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="roi-clients-slider"
                    className="text-xs font-semibold tracking-wide uppercase text-[#4A403B]"
                  >
                    3. Monthly Client Volume
                  </label>
                  <span className="font-serif text-2xl font-medium text-[#1E1A18] tabular-nums">
                    {clientsPerMonth} {clientsPerMonth === 1 ? 'client' : 'clients'} / mo
                  </span>
                </div>
                <input
                  id="roi-clients-slider"
                  type="range"
                  min={1}
                  max={20}
                  step={1}
                  value={clientsPerMonth}
                  onChange={(e) => setClientsPerMonth(Number(e.target.value))}
                  className="w-full luxury-slider"
                />
                <div className="flex justify-between text-xs text-[#786C65] tabular-nums">
                  <span>1 / mo (Part-time)</span>
                  <span>10 / mo</span>
                  <span>20 / mo (Full studio)</span>
                </div>
              </div>
            </div>

            {/* Quick preset buttons */}
            <div className="pt-5 border-t border-[#1E1A18]/10 flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#786C65] mr-1">Popular benchmarks:</span>
              {[
                { label: 'Lip Blush ($2,500)', id: 'lip-blush', rate: 650 },
                { label: 'SMP ($2,500)', id: 'scalp-micropigmentation', rate: 900 },
                { label: 'Fibroblast ($4,500)', id: 'fibroblast-plasma', rate: 1150 },
              ].map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setSelectedCourseId(preset.id);
                    setSessionRate(preset.rate);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                    selectedCourseId === preset.id
                      ? 'bg-[#1E1A18] text-[#FAF7F4] border-[#1E1A18]'
                      : 'bg-white text-[#4A403B] border-[#1E1A18]/15 hover:border-[#C5A059]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Live ROI Results Card */}
          <div className="lg:col-span-6 bg-[#1E1A18] text-[#FAF7F4] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/15">
                <div>
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#C5A059]">
                    Estimated Break-Even Milestone
                  </span>
                  <motion.div
                    key={`${clientsToBreakEven}-${selectedCourseId}`}
                    initial={{ opacity: 0.7, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-2 font-serif text-5xl sm:text-6xl font-medium text-[#FAF7F4] tabular-nums"
                  >
                    {clientsToBreakEven} {clientsToBreakEven === 1 ? 'Client' : 'Clients'}
                  </motion.div>
                  <p className="mt-1.5 text-sm text-[#D6CEC5]">
                    Recovers your ${selectedCourse.tuition.toLocaleString()} tuition + hardware kit in roughly{' '}
                    <span className="text-[#FAF7F4] font-semibold tabular-nums">{paybackTimeLabel}</span>.
                  </p>
                </div>
              </div>

              {/* Client-by-client visual payback strip */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#D6CEC5]">
                  <span>Client Payback Progression</span>
                  <span className="tabular-nums text-[#C5A059]">
                    {clientsToBreakEven} × ${sessionRate.toLocaleString()} = $
                    {(clientsToBreakEven * sessionRate).toLocaleString()}
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {[1, 2, 3, 4, 5, 6].map((clientNum) => {
                    const isBreakEvenStep = clientNum === clientsToBreakEven;
                    const isProfitable = clientNum > clientsToBreakEven;
                    const isContributing = clientNum < clientsToBreakEven;
                    return (
                      <motion.div
                        key={clientNum}
                        animate={{
                          scale: isBreakEvenStep ? 1.03 : 1,
                        }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className={`rounded-md p-2.5 text-center border transition-colors duration-150 ${
                          isBreakEvenStep
                            ? 'bg-[#C5A059] text-[#1E1A18] border-[#C5A059]'
                            : isProfitable
                              ? 'bg-[#B86B77]/25 text-[#FAF7F4] border-[#B86B77]/50'
                              : isContributing
                                ? 'bg-white/10 text-[#FAF7F4] border-white/15'
                                : 'bg-white/5 text-[#A59A91] border-white/10'
                        }`}
                      >
                        <div className="text-[11px] font-medium tabular-nums">#{clientNum}</div>
                        <div className="text-[11px] font-semibold mt-0.5 tabular-nums">
                          {isBreakEvenStep ? 'Paid' : isProfitable ? 'Profit' : 'Recoup'}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Revenue Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-xs text-[#D6CEC5] block">Course + Kit Cost</span>
                  <span className="mt-1 font-serif text-2xl font-medium text-[#FAF7F4] tabular-nums block">
                    ${selectedCourse.tuition.toLocaleString()}
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-xs text-[#D6CEC5] block">Monthly Gross</span>
                  <span className="mt-1 font-serif text-2xl font-medium text-[#C5A059] tabular-nums block">
                    ${monthlyGross.toLocaleString()}
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-xs text-[#D6CEC5] block">Year-1 Net After Kit</span>
                  <span className="mt-1 font-serif text-2xl font-medium text-[#FAF7F4] tabular-nums block">
                    ${annualNetAfterTuition.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#D6CEC5] max-w-xs leading-relaxed">
                PayPal Financing &amp; Shop Pay Installments accepted at checkout for single or multi-course enrollments.
              </p>
              <a
                href={selectedCourse.thinkificUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-wide uppercase bg-[#C5A059] text-[#1E1A18] rounded-md hover:bg-[#D4B16E] transition-colors whitespace-nowrap shrink-0"
              >
                Enroll in Selected Course
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
