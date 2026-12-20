import React, { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { PLACEMENT_STUDENTS } from '../data/placements';

export const PlacementsPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Placements | New Lucknow City Private ITI';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-navy-900 selection:bg-[#F2B418] selection:text-[#14171C]">
      {/* 1. Shared Internal-Page Navigation Header */}
      <Header compactLg />

      <main className="flex-grow pb-14 sm:pb-16 lg:pb-14 xl:pb-24">
        {/* 2. Page Title Band with Gold Gradient Accent Line (matching Electrician & Fitter sub-pages) */}
        <section className="w-full bg-white py-[48px] px-[16px] lg:bg-[#F4F5F7] lg:px-[58px] lg:py-[40px] xl:px-[64px] xl:py-[70px]">
          <div className="max-w-[1568px] mx-auto  ">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 lg:gap-6 xl:gap-8">
              {/* Heading: "About Us" */}
              <h1 className="text-[28px] md:text-[38px] lg:text-[34px] xl:text-[48px] leading-[1.2] font-semibold text-navy-900 font-heading font-serat tracking-tight flex-shrink-0 m-0">
                Placements
              </h1>

              {/* Active Accent Gradient Line */}
              <div
                className="w-full max-w-[850px] h-[5px] sm:h-[6px] lg:h-[5px] xl:h-[7px] 2xl:h-[8px] rounded-full bg-gradient-to-r from-[#DDE1E7]/40 via-[#F2B418]/60 to-[#F2B418] flex-grow self-center"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* 3. Student Placement Cards Grid (24 Verified Records) */}
        <section className="w-full py-[40px] lg:px-[58px] xl:py-[80px] px-[16px] xl:px-[64px] bg-white lg:px-8 xl:px-[64px]" aria-label="Placed student records">
          <div className="max-w-[1120px] lg:max-w-[1210px] xl:max-w-[1368px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-4 xl:gap-6">
              {PLACEMENT_STUDENTS.map((student, index) => (
                <article
                  key={student.id}
                  className="w-full flex flex-col bg-white rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] overflow-hidden border border-[#DDE1E7]/80 shadow-[0_4px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-shadow duration-300"
                >
                  {/* Student Portrait */}
                  <div className="w-full aspect-[11/10] bg-slate-100 overflow-hidden relative border-b border-[#DDE1E7]/60">
                    <picture className="block w-full h-full">
                      <source type="image/webp" srcSet={student.imageWebp} />
                      <img
                        src={student.image}
                        alt={`${student.name} - ${student.trade} (${student.session})`}
                        width={student.imageWidth}
                        height={student.imageHeight}
                        loading={index < 8 ? 'eager' : 'lazy'}
                        fetchPriority={index < 4 ? 'high' : undefined}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </picture>
                  </div>

                  {/* Student Details */}
                  <div className="flex-1 flex flex-col items-center justify-center text-center px-2.5 py-3 sm:px-3.5 sm:py-4 lg:px-3 lg:py-3.5 xl:px-4 xl:py-4">
                    <h2 className="text-[13.5px] sm:text-[15px] md:text-[15.5px] lg:text-[14.5px] xl:text-[16px] font-bold font-heading text-navy-900 tracking-tight leading-snug m-0 break-words">
                      {student.name}
                    </h2>

                    <p className="mt-1 text-[11px] sm:text-[12px] md:text-[12.5px] lg:text-[11.5px] xl:text-[13px] font-medium text-navy-500 leading-snug m-0">
                      {student.trade} ({student.session})
                    </p>

                    <p className="mt-1 sm:mt-1.5 text-[12.5px] sm:text-[13.5px] md:text-[14px] lg:text-[13px] xl:text-[14.5px] font-semibold font-heading text-yellow-700 leading-tight m-0">
                      ({student.marks})
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 4. Shared Institutional Footer */}
      <Footer compactLg />
    </div>
  );
};
