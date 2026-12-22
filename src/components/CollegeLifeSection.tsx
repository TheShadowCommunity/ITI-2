import React from 'react';
import { siteImages } from '../data/assets';
import { navigateTo } from '../utils/navigation';

export const CollegeLifeSection: React.FC = () => {
  return (
    <section id="gallery" className="py-[80px] px-[16px] lg:py-[80px] lg:px-[58px] xl:py-[100px] xl:px-[64px] bg-white 2xl:flex 2xl:justify-center">
      <div className="w-full max-w-[1892px]">
        {/* Header with Title and View More Link */}
        <div className="flex items-end justify-between mb-8 sm:mb-10 lg:mb-[56px] xl:mb-[68px]">
            <div className="mb-[48px] lg:mb-0 xl:mb-[72px]">
          <h2 className="text-[34px] lg:text-[30px] xl:text-[48px] font-medium font-serat text-[#2E2E30] tracking-tight">
            College Life
          </h2>
          <div className="w-[150px] h-[8px] lg:w-[140px] lg:h-[7px] xl:w-[200px] xl:h-[12px] bg-yellow-600 mt-[12px] lg:mt-[8px] xl:mt-[12px] rounded-full" />
        </div>

          <a
            href="/gallery"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/gallery');
            }}
            className="w-[118px] h-[30px] inline-flex items-center justify-end text-[13px] font-bold text-yellow-700 hover:text-navy-900 transition-colors gap-1"
          >
            View More 
             <div className="">
                      <img src="/assets/icons/btn-arrow-right.svg" alt="" className="w-full h-full" />
                    </div>
          </a>
        </div>

        {/* ===================== DESKTOP 4-COLUMN ASYMMETRIC MASONRY ===================== */}
        <div className="hidden lg:grid grid-cols-4 gap-3.5 xl:gap-[24px] w-full">
          {/* Column 1: Tall then Short */}
          <div className="flex flex-col gap-3.5 xl:gap-[24px] w-full">
            <div className="w-full h-[320px] xl:h-[clamp(320px,36vw,625px)] rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7] relative group">
              <img
                src={siteImages.gallery[0]}
                alt="College Life 1"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                width={330}
                height={625}
              />
            </div>
            <div className="w-full h-[156px] xl:h-[clamp(160px,18vw,301px)] rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7] relative group">
              <img
                src={siteImages.gallery[1]}
                alt="College Life 2"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                width={330}
                height={301}
              />
            </div>
          </div>

          {/* Column 2: Short then Tall */}
          <div className="flex flex-col gap-3.5 xl:gap-[24px] w-full">
            <div className="w-full h-[156px] xl:h-[clamp(160px,18vw,301px)] rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7] relative group">
              <img
                src={siteImages.gallery[2]}
                alt="College Life 3"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                width={330}
                height={301}
              />
            </div>
            <div className="w-full h-[320px] xl:h-[clamp(320px,36vw,625px)] rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7] relative group">
              <img
                src={siteImages.gallery[3]}
                alt="College Life 4"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                width={330}
                height={625}
              />
            </div>
          </div>

          {/* Column 3: Tall then Short */}
          <div className="flex flex-col gap-3.5 xl:gap-[24px] w-full">
            <div className="w-full h-[320px] xl:h-[clamp(320px,36vw,625px)] rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7] relative group">
              <img
                src={siteImages.gallery[4]}
                alt="College Life 5"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                width={330}
                height={625}
              />
            </div>
            <div className="w-full h-[156px] xl:h-[clamp(160px,18vw,301px)] rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7] relative group">
              <img
                src={siteImages.gallery[5]}
                alt="College Life 6"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                width={330}
                height={301}
              />
            </div>
          </div>

          {/* Column 4: Short then Tall */}
          <div className="flex flex-col gap-3.5 xl:gap-[24px] w-full">
            <div className="w-full h-[156px] xl:h-[clamp(160px,18vw,301px)] rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7] relative group">
              <img
                src={siteImages.gallery[6]}
                alt="College Life 7"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                width={330}
                height={301}
              />
            </div>
            <div className="w-full h-[320px] xl:h-[clamp(320px,36vw,625px)] rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7] relative group">
              <img
                src={siteImages.gallery[7]}
                alt="College Life 8"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                width={330}
                height={625}
              />
            </div>
          </div>
        </div>

        {/* ===================== MOBILE 2-COLUMN GRID (Figma 10:917, fits 398px) ===================== */}
        <div className="grid lg:hidden grid-cols-2 gap-3 sm:gap-4 w-full max-w-[398px] mx-auto">
          {siteImages.gallery.map((imgSrc, index) => (
            <div
              key={index}
              className="aspect-[4/3] rounded-[12px] overflow-hidden bg-slate-200 border border-[#DDE1E7] relative"
            >
              <img
                src={imgSrc}
                alt={`College Life ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
                width={190}
                height={142}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
