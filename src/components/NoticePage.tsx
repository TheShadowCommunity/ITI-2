import React, { useEffect, useState, useMemo } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { NoticeTable } from './NoticeTable';
import { NoticePagination } from './NoticePagination';
import { NoticeItem } from '../types/notice';
import {
  fetchNotices,
  getPaginatedNotices,
  PAGE_SIZE,
} from '../services/noticeService';
import { siteImages } from '../data/assets';
import { navigateTo } from '../utils/navigation';

export const NoticePage: React.FC = () => {
  const [allNotices, setAllNotices] = useState<NoticeItem[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState<number>(0);

  // Update SEO title and reset scroll position to top
  useEffect(() => {
    document.title = 'All Notice | New Lucknow City Private ITI';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Fetch published notices from Sanity CMS
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setError(null);

    fetchNotices()
      .then((data) => {
        if (isMounted) {
          setAllNotices(data);
          setCurrentPage(1);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('सूचनाएं लोड करने में असमर्थ। कृपया पुनः प्रयास करें। (Unable to load notices. Please try again.)');
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  // Compute paginated slice using single source of truth
  const paginatedResult = useMemo(() => {
    return getPaginatedNotices(allNotices, currentPage, PAGE_SIZE);
  }, [allNotices, currentPage]);
  
  const handleLinkClick = (
      e: React.MouseEvent<HTMLAnchorElement>,
      href: string,
    ) => {
      e.preventDefault();
      navigateTo(href);
    };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    // Smoothly scroll back to the top of the table on mobile/smaller screens
    const tableEl = document.getElementById('notice-table-container');
    if (tableEl) {
      const topOffset = tableEl.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-navy-900 selection:bg-[#F2B418] selection:text-[#14171C]">
      {/* 1. Shared Global Site Header */}
      <Header compactLg />

      <main className="flex-grow">
        {/* 2. Page Title Band with Gold Gradient Accent Line (matching Contact & Guest Lectures) */}
        <section className="w-full bg-white py-[48px] px-[16px] lg:bg-[#F4F5F7] lg:px-[58px] lg:py-[40px] xl:px-[64px] xl:py-[70px]">
          <div className="max-w-[1568px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-10 2xl:px-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 lg:gap-6 xl:gap-8">
              {/* Heading: "All Notice" in #1F2A3C */}
              <h1 className="text-[28px] sm:text-[34px] md:text-[40px] lg:text-[32px] xl:text-[48px] leading-[1.2] 2xl:leading-[70px] font-semibold text-navy-900 font-heading tracking-tight flex-shrink-0 m-0">
                All Notice
              </h1>

              {/* Active Accent Gradient Line */}
              <div
                className="w-full max-w-[850px] h-[5px] sm:h-[6px] lg:h-[5px] xl:h-[7px] 2xl:h-[8px] rounded-full bg-gradient-to-r from-[#DDE1E7]/40 via-[#F2B418]/60 to-[#F2B418] flex-grow self-center"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* 3. Notice Table & Pagination Section */}
        <section
          id="notice-table-container"
          className="w-full bg-white py-[40px] lg:px-[58px] xl:py-[80px] px-[16px] xl:px-[64px] bg-white lg:px-8 xl:px-[64px]"
        >
          <div className="max-w-[1568px] mx-auto">
            {error ? (
              <div className="w-full bg-white border border-red-200 rounded-[12px] p-8 sm:p-10 text-center shadow-2xs">
                <p className="text-sm sm:text-base text-red-700 font-hindi">{error}</p>
                <button
                  type="button"
                  onClick={() => setRetryCount((c) => c + 1)}
                  className="mt-4 inline-flex items-center justify-center px-5 py-2.5 bg-[#F2B418] hover:bg-[#D99A00] text-[#14171C] text-sm font-semibold rounded-[8px] transition-colors cursor-pointer"
                >
                  पुनः प्रयास करें (Retry)
                </button>
              </div>
            ) : (
              <>
                {/* Table Component */}
                <NoticeTable notices={paginatedResult.items} isLoading={isLoading} />

                {/* Pagination Component - Always displayed directly beneath the table */}
                <NoticePagination
                  currentPage={paginatedResult.currentPage}
                  totalPages={paginatedResult.totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>
        </section>

        {/* 4. Three Feature Cards Section (matching Notice_6378bdf7.png) */}
             <section className="w-full py-[40px] lg:px-[58px] xl:py-[100px] px-[16px] xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-6 xl:gap-8">
              <a
                href="/placements"
                onClick={(e) => handleLinkClick(e, "/placements")}
                className="group relative rounded-[16px] overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/10] xl:aspect-[16/11] bg-slate-200 border border-[#DDE1E7] shadow-xs hover:shadow-lg transition-all duration-300 block focus:outline-none focus:ring-2 focus:ring-[#F2B418] focus:ring-offset-2"
                aria-label="View Student's Achievements"
              >
                {/* Card Background Image */}
                <picture className="block w-full h-full">
                  <source
                    srcSet="/images/about/about-student-achievements.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/about/about-student-achievements.jpg"
                    alt="Student's Achievements"
                    width={1024}
                    height={768}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </picture>

                {/* Dark Vignette Overlay for Text Legibility */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent transition-opacity group-hover:from-black/90"
                  aria-hidden="true"
                />

                {/* Bottom-left Card Title */}
                <div className="absolute bottom-5 left-5 right-5 lg:bottom-4 lg:left-4 lg:right-4 xl:bottom-5 xl:left-5 xl:right-5 flex items-center justify-between pointer-events-none">
                  <span className="font-heading font-semibold text-white text-[18px] sm:text-[20px] lg:text-[17px] xl:text-[20px] tracking-tight group-hover:text-[#F2B418] transition-colors">
                    Student's Achievements
                  </span>
                  <span
                    className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-white group-hover:bg-[#F2B418] group-hover:text-[#14171C] transition-colors"
                    aria-hidden="true"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </div>
              </a>

              <a
                href="/fee-structure"
                onClick={(e) => handleLinkClick(e, "/fee-structure")}
                className="group relative rounded-[16px] overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/10] xl:aspect-[16/11] bg-slate-200 border border-[#DDE1E7] shadow-xs hover:shadow-lg transition-all duration-300 block focus:outline-none focus:ring-2 focus:ring-[#F2B418] focus:ring-offset-2"
                aria-label="View Fees Structure"
              >
                {/* Card Background Image */}
                <picture className="block w-full h-full">
                  <source
                    srcSet="/images/about/about-fees-structure.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/about/about-fees-structure.jpg"
                    alt="Fees Structure"
                    width={1024}
                    height={768}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </picture>

                {/* Dark Vignette Overlay for Text Legibility */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent transition-opacity group-hover:from-black/90"
                  aria-hidden="true"
                />

                {/* Bottom-left Card Title */}
                <div className="absolute bottom-5 left-5 right-5 lg:bottom-4 lg:left-4 lg:right-4 xl:bottom-5 xl:left-5 xl:right-5 flex items-center justify-between pointer-events-none">
                  <span className="font-heading font-semibold text-white text-[18px] sm:text-[20px] lg:text-[17px] xl:text-[20px] tracking-tight group-hover:text-[#F2B418] transition-colors">
                    Fees Structure
                  </span>
                  <span
                    className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-white group-hover:bg-[#F2B418] group-hover:text-[#14171C] transition-colors"
                    aria-hidden="true"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </div>
              </a>

              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, "/contact")}
                className="group relative rounded-[16px] overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/10] xl:aspect-[16/11] bg-slate-200 border border-[#DDE1E7] shadow-xs hover:shadow-lg transition-all duration-300 block focus:outline-none focus:ring-2 focus:ring-[#F2B418] focus:ring-offset-2"
                aria-label="View Contact Us"
              >
                {/* Card Background Image */}
                <picture className="block w-full h-full">
                  <source
                    srcSet="/images/about/about-contact-us.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/about/about-contact-us.jpg"
                    alt="Contact Us"
                    width={1024}
                    height={768}
                    className="w-full h-full object-cover object-[center_65%] transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </picture>

                {/* Dark Vignette Overlay for Text Legibility */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent transition-opacity group-hover:from-black/90"
                  aria-hidden="true"
                />

                {/* Bottom-left Card Title */}
                <div className="absolute bottom-5 left-5 right-5 lg:bottom-4 lg:left-4 lg:right-4 xl:bottom-5 xl:left-5 xl:right-5 flex items-center justify-between pointer-events-none">
                  <span className="font-heading font-semibold text-white text-[18px] sm:text-[20px] lg:text-[17px] xl:text-[20px] tracking-tight group-hover:text-[#F2B418] transition-colors">
                    Contact Us
                  </span>
                  <span
                    className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-white group-hover:bg-[#F2B418] group-hover:text-[#14171C] transition-colors"
                    aria-hidden="true"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Shared Global Site Footer */}
      <Footer compactLg />
    </div>
  );
};
