import React, { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { feeStructureData, feePolicyPoints } from '../data/feeStructure';
import { siteImages } from '../data/assets';
import { navigateTo } from '../utils/navigation';

export const FeeStructurePage: React.FC = () => {
  // Update page title and scroll to top on mount
  useEffect(() => {
    document.title = 'Fees Structure | New Lucknow City Private ITI';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
  
  const handleLinkClick = (
      e: React.MouseEvent<HTMLAnchorElement>,
      href: string,
    ) => {
      e.preventDefault();
      navigateTo(href);
    };

  return (
    <div className="min-h-screen flex flex-col bg-white text-navy-900 selection:bg-[#F2B418] selection:text-[#14171C]">
      {/* 1. Shared Global Header */}
      <Header compactLg />

      <main className="flex-grow">
        {/* 2. Page Title Band with Gold Gradient Accent Line */}
        <section className="w-full bg-white py-[48px] px-[16px] lg:bg-[#F4F5F7] lg:px-[58px] lg:py-[40px] xl:px-[64px] xl:py-[70px]">
          <div className="max-w-[1568px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 lg:gap-6 xl:gap-8">
              {/* Heading: "Fees Structure" in #1F2A3C */}
              <h1 className="text-[28px] sm:text-[34px] md:text-[38px] lg:text-[32px] xl:text-[48px] leading-[1.2] font-semibold text-navy-900 font-heading tracking-tight flex-shrink-0 m-0">
                Fees Structure
              </h1>

              {/* Active Accent Gradient Line */}
              <div
                className="w-full max-w-[850px] h-[5px] sm:h-[6px] lg:h-[5px] xl:h-[7px] 2xl:h-[8px] rounded-full bg-gradient-to-r from-[#DDE1E7]/40 via-[#F2B418]/60 to-[#F2B418] flex-grow self-center"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* 3. Fee Structure Table & Policy Section */}
        <section className="w-full py-[40px] lg:px-[58px] xl:py-[80px] px-[16px] xl:px-[64px] bg-white lg:px-8 xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto">
            {/* Fee Structure Table Container */}
            <div className="w-full overflow-hidden rounded-[10px] sm:rounded-[12px] border border-[#DDE1E7] shadow-xs bg-white">
              <div className="overflow-x-auto scrollbar-thin">
                <table className="w-full min-w-[560px] sm:min-w-[620px] border-collapse text-left" aria-label="Fee Structure Details">
                  <thead>
                    <tr className="bg-navy-900 text-white">
                      <th
                        scope="col"
                        className="py-3.5 sm:py-4 lg:py-3 xl:py-4 px-4 sm:px-6 lg:px-5 xl:px-6 text-[13px] sm:text-[14px] lg:text-[13px] xl:text-[14px] font-semibold tracking-wide w-[12%] sm:w-[10%] whitespace-nowrap"
                      >
                        S.No
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 sm:py-4 lg:py-3 xl:py-4 px-4 sm:px-6 lg:px-5 xl:px-6 text-[13px] sm:text-[14px] lg:text-[13px] xl:text-[14px] font-semibold tracking-wide w-[44%] sm:w-[45%]"
                      >
                        Trades
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 sm:py-4 lg:py-3 xl:py-4 px-4 sm:px-6 lg:px-5 xl:px-6 text-[13px] sm:text-[14px] lg:text-[13px] xl:text-[14px] font-semibold tracking-wide w-[22%] sm:w-[22%] whitespace-nowrap"
                      >
                        Duration
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 sm:py-4 lg:py-3 xl:py-4 px-4 sm:px-6 lg:px-5 xl:px-6 text-[13px] sm:text-[14px] lg:text-[13px] xl:text-[14px] font-semibold tracking-wide w-[22%] sm:w-[23%] whitespace-nowrap"
                      >
                        Fees
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF0F4] text-[13px] sm:text-[14px] lg:text-[13.5px] xl:text-[15px] text-navy-900">
                    {feeStructureData.map((row) => (
                      <tr
                        key={row.sNo}
                        className="bg-white hover:bg-[#F8FAFC] transition-colors"
                      >
                        <td className="py-4 sm:py-4.5 lg:py-3 xl:py-4.5 px-4 sm:px-6 lg:px-5 xl:px-6 font-medium text-navy-500 whitespace-nowrap">
                          {row.sNo}
                        </td>
                        <td className="py-4 sm:py-4.5 lg:py-3 xl:py-4.5 px-4 sm:px-6 lg:px-5 xl:px-6 font-medium text-navy-900">
                          {row.trades}
                        </td>
                        <td className="py-4 sm:py-4.5 lg:py-3 xl:py-4.5 px-4 sm:px-6 lg:px-5 xl:px-6 text-navy-500 whitespace-nowrap">
                          {row.duration}
                        </td>
                        <td className="py-4 sm:py-4.5 lg:py-3 xl:py-4.5 px-4 sm:px-6 lg:px-5 xl:px-6 font-semibold text-navy-900 whitespace-nowrap">
                          {row.fees}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Subheading Banner: "शिक्षा शुल्क" (Slate Banner) */}
            <div className="mt-8 sm:mt-12 lg:mt-8 xl:mt-14 w-full">
              <div className="bg-navy-500 rounded-[6px] sm:rounded-[8px] py-3 sm:py-3.5 lg:py-2.5 xl:py-3.5 px-4 text-center shadow-xs">
                <h2 className="text-white text-[19px] sm:text-[23px] lg:text-[20px] xl:text-[25px] font-bold font-hindi tracking-wide m-0">
                  शिक्षा शुल्क
                </h2>
              </div>
            </div>

            {/* Policy Guidelines Numbered List */}
            <div className="mt-5 sm:mt-7 lg:mt-5 xl:mt-7 space-y-3 sm:space-y-3.5 lg:space-y-2.5 xl:space-y-3.5 text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[16px] leading-[1.8] sm:leading-[1.85] lg:leading-[1.7] xl:leading-[1.85] text-navy-800 font-hindi">
              {feePolicyPoints.map((point) => (
                <div key={point.id} className="flex items-start gap-2 sm:gap-2.5">
                  <span className="font-semibold text-navy-900 flex-shrink-0 select-none">
                    {point.id}.
                  </span>
                  <p className="m-0">
                    {point.prefix}
                    {point.highlightedText && (
                      <strong className="font-bold text-[#B8860B]">
                        {point.highlightedText}
                      </strong>
                    )}
                    {point.suffix}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Three Feature Cards Section (Electrician & Fitter, Sewing and Fashion, Contact Us) */}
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

      {/* 5. Shared Global Footer */}
      <Footer compactLg />
    </div>
  );
};
