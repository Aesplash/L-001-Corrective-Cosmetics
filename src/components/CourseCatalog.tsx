import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Search, X } from 'lucide-react';
import { COURSES, Course, CourseCategory } from '../data/academyData';
import { useModalAccessibility } from '../hooks/useModalAccessibility';

type FilterTab = 'All' | CourseCategory;
type SortOption = 'featured' | 'price-asc' | 'price-desc';

const FILTER_TABS: FilterTab[] = ['All', 'Brows & Liner', 'Lip & SMP', 'Skin & Devices'];

function CourseCard({
  course,
  onInspect,
}: {
  course: Course;
  onInspect: (course: Course) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col bg-white rounded-xl border border-[#1E1A18]/10 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
    >
      {/* Exact 307:170 Thinkific Banner Aspect Ratio */}
      <div className="relative aspect-[307/170] w-full bg-[#1E1A18]/5 overflow-hidden border-b border-[#1E1A18]/10">
        {!imgError ? (
          <img
            src={course.image}
            alt={course.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3EDE6] to-[#E6DDD3]">
            <span className="font-serif text-2xl text-[#1E1A18]">{course.title}</span>
            <span className="mt-1 text-xs text-[#786C65]">{course.equipmentIncluded}</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex-1 p-6 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          {/* Unboxed clean text metadata (Zero-Pill Discipline) */}
          <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#786C65]">
            <span className="font-semibold text-[#9E7B3B]">{course.category}</span>
            <span aria-hidden="true">·</span>
            <span>{course.accessPeriod}</span>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1E1A18] leading-snug">
              {course.title}
            </h3>
            <span className="font-serif text-xl font-semibold text-[#1E1A18] tabular-nums shrink-0">
              ${course.tuition.toLocaleString()}
            </span>
          </div>

          <p className="text-sm text-[#4A403B] leading-relaxed">{course.summary}</p>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#1E1A18]/10">
          <div className="text-xs text-[#4A403B] space-y-1">
            <div className="font-semibold text-[#1E1A18]">Included Hardware &amp; Kit:</div>
            <div>{course.kitHighlight}</div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={course.thinkificUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold tracking-wide uppercase bg-[#1E1A18] text-[#FAF7F4] rounded-md hover:bg-[#332C28] transition-colors duration-150 whitespace-nowrap"
            >
              Enroll Now
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onInspect(course)}
              className="px-4 py-2.5 text-xs font-semibold text-[#1E1A18] border border-[#1E1A18]/20 rounded-md hover:bg-[#F3EDE6] hover:border-[#C5A059] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Syllabus &amp; Kit
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function CourseCatalog() {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useModalAccessibility(Boolean(selectedCourse), () => setSelectedCourse(null), modalRef);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCourses = COURSES.filter((course) => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.summary.toLowerCase().includes(normalizedQuery) ||
      course.kitHighlight.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    if (sortBy === 'price-asc') return a.tuition - b.tuition;
    if (sortBy === 'price-desc') return b.tuition - a.tuition;
    return 0;
  });

  const gridColumnsClass =
    sortedCourses.length === 2
      ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="courses"
      aria-labelledby="catalog-heading"
      className="scroll-mt-20 py-16 lg:py-22 bg-[#FAF7F4]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header + Search + Sort + Filter Controls */}
        <div className="flex flex-col gap-6 pb-8 border-b border-[#1E1A18]/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7B3B]">
                Accredited Certification Catalog
              </p>
              <h2
                id="catalog-heading"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1A18] tracking-tight text-balance"
              >
                All Courses — Permanent Cosmetics &amp; Esthetic Devices
              </h2>
              <p className="text-sm sm:text-base text-[#4A403B] leading-relaxed">
                All 12 certification programs unified in one catalog. Every course includes 1-year Thinkific access, Certificate of Specialization, and your designated hardware and Permablend kit.
              </p>
            </div>

            {/* Search & Price Sort Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <div className="w-full sm:w-64">
                <label htmlFor="course-search" className="sr-only">
                  Search certification courses
                </label>
                <div className="relative">
                  <input
                    id="course-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search courses or kits..."
                    className="w-full pl-4 pr-10 py-2.5 text-sm bg-white text-[#1E1A18] border border-[#1E1A18]/20 rounded-md placeholder:text-[#786C65]"
                  />
                  <Search
                    className="w-4 h-4 text-[#786C65] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="course-sort" className="sr-only">
                  Sort courses by tuition
                </label>
                <select
                  id="course-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full sm:w-auto px-3.5 py-2.5 text-sm font-medium bg-white text-[#1E1A18] border border-[#1E1A18]/20 rounded-md"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Tuition: Low to High</option>
                  <option value="price-desc">Tuition: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter courses by specialty"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EFE7DE] rounded-lg border border-[#1E1A18]/10"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab;
                const count =
                  tab === 'All'
                    ? COURSES.length
                    : COURSES.filter((c) => c.category === tab).length;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#1E1A18] text-[#FAF7F4]'
                        : 'text-[#4A403B] hover:text-[#1E1A18] hover:bg-white/60'
                    }`}
                  >
                    {tab} ({count})
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[#786C65] tabular-nums">
              Showing {sortedCourses.length} of {COURSES.length} programs
            </span>
          </div>
        </div>

        {/* Course Grid or Empty State */}
        {sortedCourses.length > 0 ? (
          <div className={`mt-10 grid ${gridColumnsClass} gap-7`}>
            <AnimatePresence mode="popLayout">
              {sortedCourses.map((course) => (
                <CourseCard key={course.id} course={course} onInspect={setSelectedCourse} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-10 p-10 rounded-xl bg-white border border-[#1E1A18]/10 text-center space-y-3">
            <p className="font-serif text-2xl text-[#1E1A18]">No matching certification courses</p>
            <p className="text-sm text-[#4A403B]">
              Try clearing your search term or switching back to All Courses.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
                setSortBy('featured');
              }}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wide bg-[#1E1A18] text-[#FAF7F4] rounded-md"
            >
              Show All 12 Courses
            </button>
          </div>
        )}
      </div>

      {/* Animated Course Syllabus & Kit Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-course-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1E1A18]/65 backdrop-blur-xs"
            onClick={() => setSelectedCourse(null)}
          >
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF7F4] rounded-xl border border-[#1E1A18]/15 p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#1E1A18]/10">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[#786C65]">
                    <span className="font-semibold text-[#9E7B3B]">{selectedCourse.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedCourse.duration}</span>
                  </div>
                  <h3
                    id="modal-course-title"
                    className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1A18]"
                  >
                    {selectedCourse.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  aria-label="Close course syllabus modal"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#1E1A18]/15 text-[#1E1A18] hover:bg-[#EFE7DE] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 bg-[#F3EDE6] rounded-lg p-4 border border-[#1E1A18]/10">
                  <div>
                    <span className="text-xs text-[#786C65] block">Complete Tuition + Hardware Kit</span>
                    <span className="font-serif text-3xl font-medium text-[#1E1A18] tabular-nums">
                      ${selectedCourse.tuition.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#4A403B]">
                    <div className="text-right">
                      <span className="font-semibold text-[#1E1A18] block">
                        {selectedCourse.equipmentIncluded}
                      </span>
                      <span>Certificate of Specialization Included</span>
                    </div>
                    <img
                      src="/assets/brand/logo_crest_icon.png"
                      alt="CFPACC Official Crest"
                      className="h-10 w-auto object-contain shrink-0"
                    />
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-xl font-medium text-[#1E1A18] mb-3">
                    4-Module Clinical Curriculum
                  </h4>
                  <div className="space-y-3">
                    {selectedCourse.syllabusModules.map((mod) => (
                      <div
                        key={mod.moduleNumber}
                        className="p-3.5 rounded-lg bg-white border border-[#1E1A18]/10"
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-serif text-base font-medium text-[#9E7B3B] tabular-nums">
                            {mod.moduleNumber}.
                          </span>
                          <span className="text-sm font-semibold text-[#1E1A18]">{mod.title}</span>
                        </div>
                        <p className="mt-1 text-xs sm:text-sm text-[#4A403B] leading-relaxed pl-6">
                          {mod.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-xl font-medium text-[#1E1A18] mb-3">
                    Included Physical Kit &amp; Business-in-a-Box
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedCourse.kitContents.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#4A403B]">
                        <Check
                          className="w-4 h-4 text-[#9E7B3B] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#1E1A18]/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(null)}
                    className="px-5 py-3 text-xs font-semibold text-[#4A403B] border border-[#1E1A18]/15 rounded-md hover:bg-[#EFE7DE] transition-colors"
                  >
                    Return to Catalog
                  </button>
                  <a
                    href={selectedCourse.thinkificUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold tracking-wide uppercase bg-[#1E1A18] text-[#FAF7F4] rounded-md hover:bg-[#332C28] transition-colors"
                  >
                    Enroll in Course on Thinkific
                    <ArrowUpRight className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
