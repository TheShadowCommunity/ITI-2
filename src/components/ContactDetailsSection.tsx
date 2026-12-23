import React from 'react';
import { EnquiryForm } from './EnquiryForm';

export const ContactDetailsSection: React.FC = () => {
  return (
    <section id="contact" className="py-[80px] px-[16px] lg:py-[80px] lg:px-[58px] xl:py-[100px] xl:px-[64px] bg-[#F4F5F7] 2xl:flex 2xl:justify-center">
      <div className="w-full max-w-[1892px] ">
        {/* Section Heading with 200px Yellow Active Indicator (Figma 47:768) */}
        <div className="mb-[48px] lg:mb-8 xl:mb-[72px] ">
          <h2 className="text-[34px] lg:text-[30px] xl:text-[48px] font-medium font-serat text-[#2E2E30] tracking-tight">
            Contact Details
          </h2>
          <div className="w-[150px] h-[8px] lg:w-[140px] lg:h-[7px] xl:w-[200px] xl:h-[12px] bg-yellow-600 mt-[12px] lg:mt-[8px] xl:mt-[12px] rounded-full" />
        </div>

        {/* 3 Contact Blocks: 3 columns on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-5 xl:gap-8 mb-12 lg:mb-[80px] xl:mb-[100px]  justify-items-center">
          {/* 1. Address */}
          <div className="flex items-start gap-4 lg:gap-3 xl:gap-4 p-4 lg:p-0 rounded-lg  max-sm:w-[80%]">
            <div className="w-10 h-10 lg:w-6 lg:h-6 xl:w-8 xl:h-8 flex-shrink-0">
                <img src="/assets/icons/location.svg" alt="" className="w-full h-full" />
            </div>
            <div>
              <h3 className="text-[16px] lg:text-[15px] xl:text-[18px] font-medium text-navy-500">Address</h3>
              <p className=" text-[12px] lg:text-[13px] xl:text-[14px] text-navy-800 mt-0.5 leading-snug">
                Para Road Rajajipuram, Lucknow
              </p>
            </div>
          </div>

          {/* 2. Email */}
          <div className="flex items-start gap-4 lg:gap-3 xl:gap-4 p-4 lg:p-0 rounded-lg  max-sm:w-[80%]">
            <div className="w-8 h-8 lg:w-6 lg:h-6 xl:w-8 xl:h-8 flex-shrink-0">
                <img src="/assets/icons/email.svg" alt="" className="w-full h-full" />
            </div>
            <div>
              <h3 className="text-[16px] lg:text-[15px] xl:text-[18px] font-medium text-navy-500">Email</h3>
              <a
                href="mailto:newlucknowcitypvtiti@gmail.com"
                className=" text-[12px] lg:text-[13px] xl:text-[14px] text-navy-800 mt-0.5 leading-snug hover:text-navy-900 block break-all"
              >
                narendra2343@gmail.com
              </a>
            </div>
          </div>

          {/* 3. Mobile Number */}
          <div className="flex items-start gap-4 lg:gap-3 xl:gap-4 p-4 lg:p-0 rounded-lg  max-sm:w-[80%]">
            <div className="w-8 h-8 lg:w-6 lg:h-6 xl:w-8 xl:h-8 flex-shrink-0">
                <img src="/assets/icons/Call.svg" alt="" className="w-full h-full" />
            </div>
            <div>
              <h3 className="text-[16px] lg:text-[15px] xl:text-[18px] font-medium text-navy-500">Mobile Number</h3>
              <p className=" text-[12px] lg:text-[13px] xl:text-[14px] text-navy-800 mt-0.5 leading-snug">
                9451244076, 7905988426
              </p>
            </div>
          </div>
        </div>

        {/* ===================== DESKTOP CONTACT CONTENT (Form + Map) ===================== */}
        <div className="hidden lg:grid grid-cols-1 lg:grid-cols-[1.32fr_1fr] xl:grid-cols-[750px_519px] gap-6 xl:gap-10 2xl:gap-[64px] items-stretch justify-center">
          {/* Form Column */}
          <div className="w-full lg:max-w-[580px] xl:max-w-[690px]">
            <EnquiryForm idPrefix="contact-desktop-section" defaultCategory="other" compactLg />
          </div>

          {/* Map Column */}
          <div className="w-full max-w-[519px] h-full min-h-[410px] xl:min-h-[580px] 2xl:min-h-[645px] rounded-[16px] overflow-hidden border border-[#DDE1E7] relative bg-slate-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56969.264804638704!2d80.83108955650926!3d26.82152905686997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfe5fab9b784d%3A0x99ef370c0f5f1e69!2sLucknow%20City%20Private%20ITI%20Training%20-Lucknow!5e0!3m2!1sen!2sin!4v1797489825249!5m2!1sen!2sin"
              title="Google Map showing Lucknow City Private ITI"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>

        {/* ===================== MOBILE CONTACT / MAP ONLY (Section 10: 430 x 401 px, inner 398 x 369 px) ===================== */}
        <div className="block lg:hidden w-full max-w-[398px] mx-auto">
          <div className="w-full h-[369px] rounded-[16px] overflow-hidden border border-[#DDE1E7] relative bg-slate-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56969.264804638704!2d80.83108955650926!3d26.82152905686997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfe5fab9b784d%3A0x99ef370c0f5f1e69!2sLucknow%20City%20Private%20ITI%20Training%20-Lucknow!5e0!3m2!1sen!2sin!4v1797489825249!5m2!1sen!2sin"
              title="Google Map showing Lucknow City Private ITI"
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
