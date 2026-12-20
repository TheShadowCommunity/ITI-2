import React, { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import facilitiesData from '../data/facilities.json';

interface FacilityItem {
  id: string;
  titleHindi: string;
  titleEnglish?: string;
  image: string;
  imageWebp: string;
  imageAlt: string;
  objectPosition?: string;
  points: string[];
}

const OBJECT_POSITION_CLASS: Record<string, string> = {
  'center-25': 'object-[center_25%]',
  'center-30': 'object-[center_30%]',
  'center-35': 'object-[center_35%]',
  'center-40': 'object-[center_40%]',
  'center-45': 'object-[center_45%]',
  'center-50': 'object-[center_50%]',
  'center-55': 'object-[center_55%]',
  'center-60': 'object-[center_60%]',
};

export const FacilitiesPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Facilities | New Lucknow City Private ITI';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const facilities: FacilityItem[] = facilitiesData as FacilityItem[];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-navy-900 selection:bg-[#F2B418] selection:text-[#14171C]">
      {/* 1. Shared Internal-Page Header */}
      <Header compactLg />

      <main className="flex-grow bg-[#F4F5F7]">
        {/* 2. Page Heading & Hindi Subtitle Band with Golden-Yellow Gradient Accent Line */}
         <section className="w-full  bg-white py-[48px] px-[16px] lg:bg-[#F4F5F7] lg:px-[58px] lg:py-[40px] xl:px-[64px] xl:py-[70px]">
          <div className="max-w-[1568px] mx-auto  ">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 lg:gap-6 xl:gap-8">
              {/* Heading: "About Us" */}
              <h1 className="text-[28px] md:text-[38px] lg:text-[34px] xl:text-[48px] leading-[1.2] font-semibold text-navy-900 font-heading font-serat tracking-tight flex-shrink-0 m-0">
                Facilities 
              </h1>

              {/* Active Accent Gradient Line */}
              <div
                className="w-full max-w-[850px] h-[5px] sm:h-[6px] lg:h-[5px] xl:h-[7px] 2xl:h-[8px] rounded-full bg-gradient-to-r from-[#DDE1E7]/40 via-[#F2B418]/60 to-[#F2B418] flex-grow self-center"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* 3. Main Facilities Content Grid (13 Entries, 2 Columns on Desktop, Unboxed Layout) */}
        <section
          className="w-full py-[40px] lg:px-[58px] xl:py-[60px] px-[16px] xl:px-[64px] "
          aria-label="Institute facilities"
        >
          <div className="max-w-[1568px] mx-auto ">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 lg:gap-x-8 xl:gap-x-10 2xl:gap-x-[48px] gap-y-10 sm:gap-y-12 lg:gap-y-10 xl:gap-y-16 2xl:gap-y-[80px]">
              {facilities.map((facility, index) => {
                const objectPositionClass =
                  (facility.objectPosition && OBJECT_POSITION_CLASS[facility.objectPosition]) ||
                  'object-center';

                return (
                  <article
                    key={facility.id}
                    className="w-full flex flex-col md:flex-row items-start gap-4 sm:gap-5 md:gap-6 lg:gap-4 xl:gap-6 bg-transparent"
                  >
                    {/* Portrait Facility Photograph */}
                    <div className="w-full md:w-[220px] lg:w-[190px] xl:w-[245px] 2xl:w-[270px] aspect-[16/10] md:aspect-[270/420] rounded-[14px] xl:rounded-[16px] overflow-hidden relative flex-shrink-0 bg-slate-200">
                      <picture className="block w-full h-full">
                        <source type="image/webp" srcSet={facility.imageWebp} />
                        <img
                          src={facility.image}
                          alt={facility.imageAlt}
                          width={260}
                          height={410}
                          loading={index < 2 ? 'eager' : 'lazy'}
                          fetchPriority={index < 2 ? 'high' : undefined}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${objectPositionClass} md:object-center`}
                        />
                      </picture>
                    </div>

                    {/* Facility Heading, Golden Underline & Bullet Descriptions */}
                    <div className="flex-1 flex flex-col justify-start min-w-0 pt-0.5">
                      <h2 className="text-[22px] sm:text-[24px] md:text-[26px] lg:text-[22px] xl:text-[28px] 2xl:text-[31px] leading-[1.3] font-bold text-navy-900 font-hindi tracking-tight m-0">
                        {facility.titleHindi}
                        {facility.titleEnglish && (
                          <span className="font-heading font-semibold text-[16px] sm:text-[18px] md:text-[19px] lg:text-[16px] xl:text-[21px] 2xl:text-[23px] text-navy-800 ml-1.5">
                            ({facility.titleEnglish})
                          </span>
                        )}
                      </h2>

                      {/* Short Golden-Yellow Underline */}
                      <div
                        className="w-[96px] lg:w-[84px] xl:w-[116px] h-[4px] xl:h-[5px] bg-[#F2B418] rounded-full mt-2.5 mb-4 lg:mt-2 lg:mb-3 xl:mt-3 xl:mb-5"
                        aria-hidden="true"
                      />

                      {/* Descriptive Bullet Points */}
                      <ul className="space-y-2.5 lg:space-y-2 xl:space-y-3.5 list-none p-0 m-0">
                        {facility.points.map((point, pointIdx) => (
                          <li
                            key={pointIdx}
                            className="flex items-start gap-2.5 lg:gap-2 xl:gap-3"
                          >
                            <span
                              className="w-4 h-4 xl:w-[18px] xl:h-[18px] flex-shrink-0 flex items-center justify-center text-[#C89400] mt-[3px] xl:mt-[4px]"
                              aria-hidden="true"
                            >
                              <svg
                                className="w-3.5 h-3.5 xl:w-4 xl:h-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <polyline points="13 17 18 12 13 7" />
                                <polyline points="6 17 11 12 6 7" />
                              </svg>
                            </span>
                            <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] 2xl:text-[16px] leading-[1.65] lg:leading-[1.55] xl:leading-[1.65] text-navy-500 font-hindi font-normal m-0 flex-1">
                              {point}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 4. Shared Institutional Footer */}
      <Footer compactLg />
    </div>
  );
};
