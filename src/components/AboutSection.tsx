import React from 'react';
import { homeResponsiveImages } from '../data/assets';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-[80px] px-[16px] lg:py-[80px] lg:px-[58px] xl:py-[100px] xl:px-[64px] bg-[#F4F5F7] 2xl:flex 2xl:justify-center ">
      <div className="w-full max-w-[1892px]">
        {/* ===================== DESKTOP INTRODUCTION (Adaptive 3 Columns: ~1.35fr / 1fr / 1.15fr up to 593 / 356 / 443 px) ===================== */}
        <div className="hidden lg:grid grid-cols-[1.35fr_1fr_1.15fr] 2xl:grid-cols-[593px_356px_443px] items-stretch min-h-[290px] xl:min-h-[380px] 2xl:flex 2xl:justify-between 2xl:gap-[40px] ">
          {/* Column 1: Left content */}
          <div className="flex flex-col justify-between pr-2 xl:pr-6 w-full">
            <div>
              {/* Eyebrow */}
              <span className="block text-[12px] xl:text-[14px] leading-[20px] xl:leading-[22px] font-semibold text-navy-200 tracking-wide mb-[6px] xl:mb-[10px]">
                About Our College
              </span>
              {/* Title: Montserrat SemiBold, responsive 24-36px */}
              <h2 className="text-[36px] xl:text-[48px] leading-[1.2] xl:leading-[1.25] font-semibold text-navy-900 font-heading tracking-tight mb-[14px] xl:mb-[24px]">
                New Lucknow City<br />Private ITI
              </h2>

              {/* Tags Group */}
              <div className="grid grid-cols-1 xl:grid-cols-[auto_1fr] gap-y-2 xl:gap-y-3 xl:gap-x-6 2xl:gap-x-10 mb-4 xl:mb-6">
                <div className="order-1 flex items-center gap-2.5 xl:gap-3 text-sm">
                  <div className="w-4 h-4 xl:w-5 xl:h-5 flex items-center justify-center text-navy-200 flex-shrink-0">
                    <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="1.75" />
                      <line x1="16" y1="2" x2="16" y2="6" strokeWidth="1.75" />
                      <line x1="8" y1="2" x2="8" y2="6" strokeWidth="1.75" />
                      <line x1="3" y1="10" x2="21" y2="10" strokeWidth="1.75" />
                    </svg>
                  </div>
                  <span className="font-hindi text-navy-500 font-medium text-[13px] xl:text-[15px]">2009 में स्थापित</span>
                </div>

                <div className="order-3 xl:order-2 flex items-center gap-2.5 xl:gap-3 text-sm">
                  <div className="w-4 h-4 xl:w-5 xl:h-5 flex items-center justify-center text-navy-200 flex-shrink-0">
                    <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <line x1="4" y1="9" x2="20" y2="9" strokeWidth="1.75" strokeLinecap="round" />
                      <line x1="4" y1="15" x2="20" y2="15" strokeWidth="1.75" strokeLinecap="round" />
                      <line x1="10" y1="3" x2="8" y2="21" strokeWidth="1.75" strokeLinecap="round" />
                      <line x1="16" y1="3" x2="14" y2="21" strokeWidth="1.75" strokeLinecap="round" />
                    </svg>
                  </div>
                  <span className="font-hindi text-navy-500 font-medium text-[13px] xl:text-[15px] whitespace-nowrap">MIS Code: PR09000272</span>
                </div>

                <div className="order-2 xl:order-3 flex items-center gap-2.5 xl:gap-3 text-sm">
                  <div className="w-4 h-4 xl:w-5 xl:h-5 flex items-center justify-center text-navy-200 flex-shrink-0">
                    <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="1.75" d="M3 21h18M3 10h18M5 10v11M9 10v11M15 10v11M19 10v11M12 3l9 7H3l9-7z" />
                    </svg>
                  </div>
                  <span className="font-hindi text-navy-500 font-medium text-[13px] xl:text-[15px]">भारत सरकार NCVT द्वारा मान्यता प्राप्त</span>
                </div>

                <div className="order-4 flex items-center gap-2.5 xl:gap-3 text-sm">
                  <div className="w-4 h-4 xl:w-5 xl:h-5 flex items-center justify-center text-navy-200 flex-shrink-0">
                    <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" d="M5 4l3 1 2-1.5 3.5 3 4.5 2 2.5 3-1.5 3-3.5 1-1.5 3.5-2.5-.5-2-3-3.5.5-1.5-3 2-3.5L4 7.5z" />
                    </svg>
                  </div>
                  <span className="font-hindi text-navy-500 font-medium text-[13px] xl:text-[15px] whitespace-nowrap">State Code: 1241</span>
                </div>

                <div className="order-5 xl:col-span-2 flex items-center gap-2.5 xl:gap-3 text-sm">
                  <div className="w-4 h-4 xl:w-5 xl:h-5 flex items-center justify-center text-navy-200 flex-shrink-0">
                    <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="5.5" r="2.25" strokeWidth="1.75" />
                      <circle cx="5.5" cy="18" r="2.25" strokeWidth="1.75" />
                      <circle cx="18.5" cy="18" r="2.25" strokeWidth="1.75" />
                      <line x1="10.9" y1="7.5" x2="6.6" y2="16" strokeWidth="1.5" />
                      <line x1="13.1" y1="7.5" x2="17.4" y2="16" strokeWidth="1.5" />
                      <line x1="7.75" y1="18" x2="16.25" y2="18" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <span className="font-hindi text-navy-500 font-medium text-[13px] xl:text-[15px]">Affiliation No.: DGET- 6/24/83/2009-TC</span>
                </div>
              </div>
            </div>

            {/* Desktop CTA */}
            <div>
              <a
                href="/contact"
                className="inline-flex items-center justify-center w-[158px] xl:w-[212px] h-[40px] xl:h-[56px] bg-[#F2B418] hover:bg-[#D99A00] text-[#14171C] font-semibold text-[13px] xl:text-[15px] rounded-[8px] shadow-xs transition-colors"
              >
                Go To Enquiry
              </a>
            </div>
          </div>

          {/* Column 2: Image slot */}
          <div className="rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7] relative min-h-[260px] xl:min-h-[320px] 2xl:h-[392px] w-full">
            <picture className="block w-full h-full">
              <source type="image/webp" srcSet={homeResponsiveImages.aboutCampus.webp} />
              <img
                src={homeResponsiveImages.aboutCampus.src}
                alt={homeResponsiveImages.aboutCampus.alt}
                className={`w-full h-full object-cover ${homeResponsiveImages.aboutCampus.objectPosition || 'object-center'}`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                width={356}
                height={392}
              />
            </picture>
          </div>

          {/* Column 3: Description */}
          <div className="flex flex-col justify-start text-[13px] xl:text-[16px] pl-[28px] xl:pl-[64px] leading-[20px] xl:leading-[24px] text-navy-500 font-hindi w-full pl-0 xl:pl-4">
            <p className="mb-3 xl:mb-4">
              न्यू लखनऊ सिटी निजी औद्योगिक प्रशिक्षण संस्थान, मोहान रोड, मौंदा, लखनऊ-आगरा एक्सप्रेस वे के पास, लखनऊ में स्थित है। इसकी स्थापना September, 2009 को निजी क्षेत्रों में तकनीकी विकास हेतु, समाज के ग़रीब व बेरोज़गार नवयुवकों तथा नवयुवतियों को औद्योगिक तकनीकी <strong>(Industrial Technology)</strong>  प्रशिक्षण प्रदान करने एवं उन्हें स्व-रोज़गार के योग्य बनाने के उद्देश्य से की गई थी।
            </p>
            <p>
              यह संस्थान राष्ट्रीय व्यावसायिक प्रशिक्षण परिषद <strong> (NCVT)</strong> द्वारा मान्यता प्राप्त संस्थान है। संस्थान में प्रवेशित प्रशिक्षार्थियों को प्रशिक्षण उपरांत राष्ट्रीय व्यावसायिक परीक्षा में सम्मिलित किया जाता है तथा परीक्षा में सफ़ल परीक्षार्थियों को भारत सरकार द्वारा अंकपत्र/प्रमाण पत्र प्रदान किया जाता है, जो की रोज़गार तथा स्व-रोज़गार हेतु सम्पूर्ण भारतवर्ष एवं विदेशों में पूर्णतः मान्य है।
            </p>
          </div>
        </div>

        {/* ===================== MOBILE INTRODUCTION (Stacked: heading/tags -> image -> description) ===================== */}
        <div className="block lg:hidden w-full max-w-[398px] mx-auto space-y-6">
          {/* Header & Tags */}
          <div>
            <span className="block text-[12px] leading-[18px] font-semibold text-navy-200 tracking-wide mb-[8px]">
              About Our College
            </span>
            <h2 className="text-[36px] leading-[40px] sm:leading-[45px] font-semibold text-navy-900 font-heading tracking-tight mb-[12p]">
              New Lucknow City<br />Private ITI
            </h2>

            <div className="space-y-2 mt-[8px] mb-[40px]">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center text-navy-900 flex-shrink-0">
                 <div className="">
                      <img src="/assets/icons/year.svg" alt="" className="w-full h-full" />
                    </div>
                </div>
                <span className="font-hindi text-navy-500  text-[12px]">2019 में स्थापित</span>
              </div>

              <div className="flex items-center gap-3">
                 <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                      <img src="/assets/icons/institute.svg" alt="" className="w-[19px] h-[18px]" />
                    </div>
                <span className="font-hindi text-navy-500   text-[12px]">भारत सरकार NCVT द्वारा मान्यता प्राप्त</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center text-navy-200 flex-shrink-0">
                  <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <line x1="4" y1="9" x2="20" y2="9" strokeWidth="1.75" strokeLinecap="round" />
                    <line x1="4" y1="15" x2="20" y2="15" strokeWidth="1.75" strokeLinecap="round" />
                    <line x1="10" y1="3" x2="8" y2="21" strokeWidth="1.75" strokeLinecap="round" />
                    <line x1="16" y1="3" x2="14" y2="21" strokeWidth="1.75" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="font-hindi text-navy-500 text-[12px]">MIS Code: PR09000272</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center text-navy-200 flex-shrink-0">
                  <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" d="M5 4l3 1 2-1.5 3.5 3 4.5 2 2.5 3-1.5 3-3.5 1-1.5 3.5-2.5-.5-2-3-3.5.5-1.5-3 2-3.5L4 7.5z" />
                  </svg>
                </div>
                <span className="font-hindi text-navy-500 text-[12px]">State Code: 1241</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 flex items-center justify-center text-navy-200 flex-shrink-0">
                  <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="5.5" r="2.25" strokeWidth="1.75" />
                    <circle cx="5.5" cy="18" r="2.25" strokeWidth="1.75" />
                    <circle cx="18.5" cy="18" r="2.25" strokeWidth="1.75" />
                    <line x1="10.9" y1="7.5" x2="6.6" y2="16" strokeWidth="1.5" />
                    <line x1="13.1" y1="7.5" x2="17.4" y2="16" strokeWidth="1.5" />
                    <line x1="7.75" y1="18" x2="16.25" y2="18" strokeWidth="1.5" />
                  </svg>
                </div>
                <span className="font-hindi text-navy-500 text-[12px]">Affiliation No.: DGET- 6/24/83/2009-TC</span>
              </div>
            </div>
          </div>

          {/* Image slot: 398 x 392 px, 16px radius */}
          <div className="w-full aspect-[398/392] max-h-[392px] rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7]">
            <picture className="block w-full h-full">
              <source type="image/webp" srcSet={homeResponsiveImages.aboutCampus.webp} />
              <img
                src={homeResponsiveImages.aboutCampus.src}
                alt={homeResponsiveImages.aboutCampus.alt}
                className={`w-full h-full object-cover ${homeResponsiveImages.aboutCampus.objectPosition || 'object-center'}`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                width={398}
                height={392}
              />
            </picture>
          </div>

          {/* Description below image: Hind Regular 14px / 24px (CTA is hidden on mobile per spec) */}
          <div className="text-[14px] leading-[24px] text-navy-500 font-hindi space-y-3 mt-[40px]">
            <p>
              न्यू लखनऊ सिटी निजी औद्योगिक प्रशिक्षण संस्थान, मोहान रोड, मौंदा, लखनऊ-आगरा एक्सप्रेस वे के पास, लखनऊ में स्थित है। इसकी स्थापना September, 2009 को निजी क्षेत्रों में तकनीकी विकास हेतु, समाज के ग़रीब व बेरोज़गार नवयुवकों तथा नवयुवतियों को औद्योगिक तकनीकी <strong>(Industrial Technology)</strong>  प्रशिक्षण प्रदान करने एवं उन्हें स्व-रोज़गार के योग्य बनाने के उद्देश्य से की गई थी।
            </p>
            <p>
              यह संस्थान राष्ट्रीय व्यावसायिक प्रशिक्षण परिषद <strong> (NCVT)</strong> द्वारा मान्यता प्राप्त संस्थान है। संस्थान में प्रवेशित प्रशिक्षार्थियों को प्रशिक्षण उपरांत राष्ट्रीय व्यावसायिक परीक्षा में सम्मिलित किया जाता है तथा परीक्षा में सफ़ल परीक्षार्थियों को भारत सरकार द्वारा अंकपत्र/प्रमाण पत्र प्रदान किया जाता है, जो की रोज़गार तथा स्व-रोज़गार हेतु सम्पूर्ण भारतवर्ष एवं विदेशों में पूर्णतः मान्य है।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
