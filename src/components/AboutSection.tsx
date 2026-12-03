import React from 'react';
import { homeResponsiveImages } from '../data/assets';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-[80px] px-[16px] lg:py-[80px] lg:px-[58px] xl:py-[100px] xl:px-[64px] bg-[#F4F5F7]">
      <div className="w-full max-w-[1892px]">
        {/* ===================== DESKTOP INTRODUCTION (Adaptive 3 Columns: ~1.35fr / 1fr / 1.15fr up to 593 / 356 / 443 px) ===================== */}
        <div className="hidden lg:grid grid-cols-[1.35fr_1fr_1.15fr] 2xl:grid-cols-[593px_356px_443px] items-stretch min-h-[290px] xl:min-h-[380px]">
          {/* Column 1: Left content */}
          <div className="flex flex-col justify-between pr-2 xl:pr-6 w-full">
            <div>
              {/* Eyebrow */}
              <span className="block text-[12px] xl:text-[14px] leading-[20px] xl:leading-[22px] font-semibold text-navy-200 tracking-wide mb-[6px] xl:mb-[10px]">
                About Our College
              </span>
              {/* Title: Montserrat SemiBold, responsive 24-36px */}
              <h2 className="text-[36px] xl:text-[56px] leading-[1.2] xl:leading-[1.25] font-semibold text-navy-900 font-heading tracking-tight mb-[14px] xl:mb-[24px]">
                New Lucknow City<br />Private ITI
              </h2>

              {/* Tags Group */}
              <div className="space-y-2 xl:space-y-3 mb-4 xl:mb-6 ">
                <div className="flex items-center gap-2.5 xl:gap-3 text-sm">
                  <div className="w-4 h-4 xl:w-5 xl:h-5 flex items-center justify-center text-navy-200 flex-shrink-0">
                    <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="1.75" />
                      <line x1="16" y1="2" x2="16" y2="6" strokeWidth="1.75" />
                      <line x1="8" y1="2" x2="8" y2="6" strokeWidth="1.75" />
                      <line x1="3" y1="10" x2="21" y2="10" strokeWidth="1.75" />
                    </svg>
                  </div>
                  <span className="font-hindi text-navy-500 font-medium text-[13px] xl:text-[15px]">2019 में स्थापित</span>
                </div>

                <div className="flex items-center gap-2.5 xl:gap-3 text-sm">
                  <div className="w-4 h-4 xl:w-5 xl:h-5 flex items-center justify-center text-navy-200 flex-shrink-0">
                    <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="1.75" d="M3 21h18M3 10h18M5 10v11M9 10v11M15 10v11M19 10v11M12 3l9 7H3l9-7z" />
                    </svg>
                  </div>
                  <span className="font-hindi text-navy-500 font-medium text-[13px] xl:text-[15px]">भारत सरकार NCVT द्वारा मान्यता प्राप्त</span>
                </div>
              </div>
            </div>

            {/* Desktop CTA */}
            <div>
              <a
                href="#enquiry"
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
              न्यू लखनऊ सिटी प्राइवेट आईटीआई ने लखनऊ के सर्वश्रेष्ठ आईटीआई कॉलेजों में से एक के रूप में तेज़ी से अपनी पहचान बनाई है, जो छात्रों को उद्योग-प्रासंगिक कौशल और व्यावहारिक ज्ञान प्रदान करने के लिए समर्पित है। न्यू लखनऊ सिटी प्राइवेट इंडस्ट्रियल ट्रेनिंग इंस्टीट्यूट, जिसकी स्थापना 2019 में हुई थी, प्राउडली फिनिकल एजुकेशनल ट्रस्ट द्वारा प्रमोट किया गया है। यह ट्रस्ट भारतीय ट्रस्ट अधिनियम, 1882 (पंजीकरण संख्या: 5367) के अंतर्गत पंजीकृत है और इसका पंजीकृत कार्यालय 3 कैनाल स्ट्रीट, लखनऊ - 700014 में स्थित है।
            </p>
            <p>
              ट्रस्ट में ऐसे अनुभवी पेशेवरों की टीम शामिल है, जिन्हें अकादमिक कार्यक्रमों और संस्थानों का एक दशक से भी अधिक समय का प्रबंधन अनुभव है। ट्रस्ट दो विशेष कोर्स प्रदान करता है और गुणवत्तापूर्ण तकनीकी शिक्षा प्रदान करने के लिए प्रतिबद्ध है।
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
                <div className="w-5 h-5 flex items-center justify-center text-navy-900">
                 <div className="">
                      <img src="/assets/icons/year.svg" alt="" className="w-full h-full" />
                    </div>
                </div>
                <span className="font-hindi text-navy-500  text-[12px]">2019 में स्थापित</span>
              </div>

              <div className="flex items-center gap-3">
                 <div className="">
                      <img src="/assets/icons/institute.svg" alt="" className="w-full h-full" />
                    </div>
                <span className="font-hindi text-navy-500   text-[12px]">भारत सरकार NCVT द्वारा मान्यता प्राप्त</span>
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
              न्यू लखनऊ सिटी प्राइवेट आईटीआई ने लखनऊ के सर्वश्रेष्ठ आईटीआई कॉलेजों में से एक के रूप में तेज़ी से अपनी पहचान बनाई है, जो छात्रों को उद्योग-प्रासंगिक कौशल और व्यावहारिक ज्ञान प्रदान करने के लिए समर्पित है। न्यू लखनऊ सिटी प्राइवेट इंडस्ट्रियल ट्रेनिंग इंस्टीट्यूट, जिसकी स्थापना 2019 में हुई थी, प्राउडली फिनिकल एजुकेशनल ट्रस्ट द्वारा प्रमोट किया गया है। यह ट्रस्ट भारतीय ट्रस्ट अधिनियम, 1882 (पंजीकरण संख्या: 5367) के अंतर्गत पंजीकृत है और इसका पंजीकृत कार्यालय 3 कैनाल स्ट्रीट, लखनऊ - 700014 में स्थित है।
            </p>
            <p>
              ट्रस्ट में ऐसे अनुभवी पेशेवरों की टीम शामिल है, जिन्हें अकादमिक कार्यक्रमों और संस्थानों का एक दशक से भी अधिक समय का प्रबंधन अनुभव है। ट्रस्ट दो विशेष कोर्स प्रदान करता है और गुणवत्तापूर्ण तकनीकी शिक्षा प्रदान करने के लिए प्रतिबद्ध है।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
