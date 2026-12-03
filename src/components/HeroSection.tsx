import React from 'react';
import { homeResponsiveImages } from '../data/assets';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full bg-white overflow-hidden">
      {/* ===================== DESKTOP HERO (Fluid proportional layout, up to 1520 x 807 px) ===================== */}
      <div className="hidden lg:flex w-full min-h-[400px] xl:min-h-[500px] lg:h-[clamp(410px,calc(100vh-100px),480px)] xl:h-[clamp(520px,64vh,780px)] 2xl:h-[807px] max-w-[1520px] mx-auto">
        {/* Left text column: proportional width (46% on laptop -> 638px on 2xl) */}
        <div className="w-[40%] xl:w-[44%] 2xl:w-[638px] h-full flex-shrink-0 flex flex-col justify-center lg:pl-8 xl:pl-[52px] lg:pr-6 z-10">
          <div className="w-full max-w-[493px]">
            {/* 1. भविष्य को */}
            <p className="text-[22px] lg:text-[20px] xl:text-[clamp(22px,2vw,30px)] leading-[1.3] font-semibold text-navy-500 font-hindi m-0">
              भविष्य को
            </p>
            {/* 2. आकार दे, */}
            <h1 className="text-[36px] sm:text-[44px] lg:text-[34px] xl:text-[clamp(36px,3.5vw,56px)] leading-[1.18] xl:leading-[1.2] font-semibold text-navy-900 font-hindi tracking-tight m-0">
              आकार दे,
            </h1>
            {/* 3. व्यावसायिक शिक्षा, */}
            <h2 className="text-[36px] sm:text-[44px] lg:text-[34px] xl:text-[clamp(36px,3.5vw,56px)] leading-[1.18] xl:leading-[1.2] font-semibold text-yellow-700 font-hindi tracking-tight m-0">
              व्यावसायिक शिक्षा,
            </h2>
            {/* 4. के साथ l */}
            <p className="text-[22px] lg:text-[20px] xl:text-[clamp(22px,2vw,30px)] leading-[1.3] font-semibold text-navy-500 font-hindi m-0 mb-5 xl:mb-[40px]">
              के साथ l
            </p>

            {/* Primary CTA */}
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center w-[164px] xl:w-[212px] h-[42px] xl:h-[56px] bg-[#F2B418] hover:bg-[#D99A00] text-[#14171C] font-semibold text-[13.5px] xl:text-[15px] rounded-[8px] shadow-xs transition-colors duration-200"
            >
              Go To Enquiry
            </a>
          </div>
        </div>

        {/* Right image column: flex-1 to fill remainder seamlessly without clipping */}
        <div className="flex-1 h-full relative overflow-hidden min-w-0">
          <picture className="block w-full h-full">
            <source
              type="image/webp"
              srcSet={homeResponsiveImages.heroCampus.webpSrcSet}
              sizes={homeResponsiveImages.heroCampus.sizes}
            />
            <img
              src={homeResponsiveImages.heroCampus.src}
              srcSet={homeResponsiveImages.heroCampus.srcSet}
              sizes={homeResponsiveImages.heroCampus.sizes}
              alt={homeResponsiveImages.heroCampus.alt}
              className="w-full h-full object-cover object-center"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              width={homeResponsiveImages.heroCampus.width}
              height={homeResponsiveImages.heroCampus.height}
            />
          </picture>
          {/* Subtle dark navy overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/18 to-navy-900/46 pointer-events-none" />
        </div>
      </div>

      {/* ===================== MOBILE HERO (block lg:hidden, 430 x 807 px) ===================== */}
      <div className="block lg:hidden w-full bg-white">
        {/* Mobile text section: 430 x 462 px */}
        <div className="w-full px-[16px] py-[80px] flex flex-col justify-start">
          <div className="w-full max-w-[394px]">
            {/* Line 1 */}
            <p className="text-[30px] leading-[38px] font-semibold text-navy-500 font-hindi m-0">
              भविष्य को
            </p>
            {/* Line 2 */}
            <h1 className="text-[56px] leading-[70px] font-semibold text-navy-900 font-hindi tracking-tight m-0">
              आकार दे,
            </h1>
            {/* Line 3 */}
            <h2 className="text-[56px] leading-[70px] font-semibold text-yellow-700 font-hindi tracking-tight m-0">
              व्यावसायिक शिक्षा,
            </h2>
            {/* Line 4 */}
            <p className="text-[30px] leading-[38px] font-semibold text-navy-500 font-hindi m-0 mb-[40px]">
              के साथ l
            </p>

            {/* Mobile CTA: 166 x 46 px, 4px radius */}
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center w-[166px] h-[46px] bg-[#F2B418] hover:bg-[#D99A00] text-[#14171C] font-semibold text-[14px] rounded-[8px] shadow-xs transition-colors"
            >
              Go To Enquiry
            </a>
          </div>
        </div>

        {/* Mobile image section: 430 x 345 px */}
        <div className="w-full h-[345px] relative overflow-hidden">
          <picture className="block w-full h-full">
            <source
              type="image/webp"
              srcSet={homeResponsiveImages.heroCampus.webpSrcSet}
              sizes={homeResponsiveImages.heroCampus.sizes}
            />
            <img
              src={homeResponsiveImages.heroCampus.src}
              srcSet={homeResponsiveImages.heroCampus.srcSet}
              sizes={homeResponsiveImages.heroCampus.sizes}
              alt={homeResponsiveImages.heroCampus.alt}
              className="w-full h-full object-cover object-center"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              width={430}
              height={345}
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/18 to-navy-900/46 pointer-events-none" />
        </div>
      </div>
    </section>
  );
};
