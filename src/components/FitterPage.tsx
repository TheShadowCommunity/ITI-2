import React, { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { navigateTo } from "../utils/navigation";

/**
 * Olive-green sprout seedling SVG icon matching the mobile and desktop headings
 */
const SproutIcon: React.FC<{ className?: string }> = ({
  className = "w-9 h-9",
}) => (
  <div className="">
    <img src="/assets/icons/double-arrow.svg" alt="" className={className} />
  </div>
);

export const FitterPage: React.FC = () => {
  // Update document title and scroll to top on mount
  useEffect(() => {
    document.title = "Fitter Course | New Lucknow City Private ITI";
    window.scrollTo({ top: 0, behavior: "instant" });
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
      {/* 1. Global Header Navigation */}
      <Header compactLg />

      <main className="flex-grow">
        {/* 2. Page Title Band with Gold Gradient Accent Line */}
        <section className="w-full bg-white py-[48px] px-[16px] lg:bg-[#F4F5F7] lg:px-[58px] lg:py-[40] xl:px-[64px] xl:py-[70px]">
          <div className="max-w-[1568px] mx-auto  ">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 lg:gap-6 xl:gap-8">
              {/* Heading: "About Us" */}
              <h1 className="text-[28px] md:text-[38px] lg:text-[34px] xl:text-[48px] leading-[1.2] font-semibold text-navy-900 font-heading font-serat tracking-tight flex-shrink-0 m-0">
                Fitter
              </h1>

              {/* Active Accent Gradient Line */}
              <div
                className="w-full max-w-[850px] h-[5px] sm:h-[6px] lg:h-[5px] xl:h-[7px] 2xl:h-[8px] rounded-full bg-gradient-to-r from-[#DDE1E7]/40 via-[#F2B418]/60 to-[#F2B418] flex-grow self-center"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* 4. Section 2: ITI का विवरण (ITI Details) */}
        <section className="w-full pt-[40px] lg:px-[58px] xl:pt-[100px] px-[16px] xl:px-[64px] bg-white">
          <div className="max-w-[1568px] mx-auto">
            {/* ======================= DESKTOP LAYOUT (2 Columns with Left 3-Photo Mosaic) ======================= */}
            <div className="hidden lg:grid grid-cols-[46%_54%] xl:grid-cols-[45%_55%] gap-8 lg:gap-7 xl:gap-12 items-start">
              {/* Left Column: 3-Photo Campus Mosaic */}
              <div className="flex flex-col space-y-4 lg:space-y-3 xl:space-y-4">
                {/* Top Wide: Institute Campus Building */}
                <div className="w-full h-[240px] lg:h-[195px] xl:h-[260px] rounded-[16px] overflow-hidden border border-[#DDE1E7] bg-slate-200 shadow-xs">
                  <picture className="block w-full h-full">
                    <source
                      srcSet="/images/about/about-campus-gate.webp"
                      type="image/webp"
                    />
                    <img
                      src="/images/about/about-campus-gate.jpg"
                      alt="New Lucknow City Private ITI Campus Entrance"
                      width={636}
                      height={344}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </picture>
                </div>

                {/* Bottom Row: 2 Workshop Photos */}
                <div className="grid grid-cols-2 gap-4 lg:gap-3 xl:gap-4">
                  <div className="h-[220px] lg:h-[175px] xl:h-[240px] rounded-[16px] overflow-hidden border border-[#DDE1E7] bg-slate-200 shadow-xs">
                    <picture className="block w-full h-full">
                      <source
                        srcSet="/images/about/about-workshop-fitter.webp"
                        type="image/webp"
                      />
                      <img
                        src="/images/about/about-workshop-fitter.jpg"
                        alt="Students practicing fitter and mechanical workshop skills at New Lucknow City Private ITI"
                        width={296}
                        height={343}
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                    </picture>
                  </div>
                  <div className="h-[220px] lg:h-[175px] xl:h-[240px] rounded-[16px] overflow-hidden border border-[#DDE1E7] bg-slate-200 shadow-xs">
                    <picture className="block w-full h-full">
                      <source
                        srcSet="/images/about/about-workshop-wiring.webp"
                        type="image/webp"
                      />
                      <img
                        src="/images/about/about-workshop-wiring.jpg"
                        alt="Students performing hands-on electrical wiring and soldering practicals"
                        width={296}
                        height={343}
                        className="w-full h-full object-cover object-center"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                    </picture>
                  </div>
                </div>
              </div>

              {/* Right Column: ITI Description Content */}
              <div className="flex flex-col space-y-5 lg:space-y-3.5 xl:space-y-5">
                <div className="flex items-center gap-3 lg:gap-2.5 xl:gap-3">
                  <SproutIcon className="w-9 h-9 lg:w-7 lg:h-7 xl:w-9 xl:h-9 flex-shrink-0" />
                  <h2 className="text-[28px] lg:text-[26px] xl:text-[36px] font-medium text-navy-900 font-hindi">
                    फ़िटर प्रशिक्षण
                  </h2>
                </div>

                <div className="font-hindi text-[14px] lg:text-[13.5px] xl:text-[16px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 space-y-3 lg:space-y-2.5 xl:space-y-3 text-justify">
                  <p>
                    हस्तशिल्पी प्रशिक्षण योजना (CTS Craftsman Training Scheme) के
                    अंतर्गत फिटर व्यवसाय सबसे लोकप्रिय पाठ्यक्रमों में से एक है, जिसे
                    आई0टी0आई0 के नेटवर्क के माध्यम से देश भर में संचालित किया जाता है। फिटर
                    तथा इलेक्ट्रिशियन, दोनों ही व्यवसाय बहुत से छात्रों की पहली पसंद होते हैं
                    । फिटर व्यवसाय में छात्र-छात्राओं को धातु के हिस्सों को आकार देना और
                    यांत्रिक उपकरणों का उपयोग करके उन्हें मशीनों में फिट और असेंबल करना
                    सिखाया जाता है। फिटर व्यवसाय मैकेनिकल इंजीनियरिंग (Mechanical
                    Engineering) से संबंधित है जो कि पूंजीगत सामान और विनिर्माण क्षेत्र
                    (Capital Goods and Manufacturing Sector) के अंतर्गत आता है।
                  </p>
                  <p>
                    <strong className="text-yellow-700">कोर्स अवधि:</strong> दो
                    वर्ष (2 Years)
                  </p>
                </div>
                <div className="flex items-center lg:pt-[58px] xl:pt-[100px] gap-3 lg:gap-2.5 xl:gap-3">
                  <SproutIcon className="w-9 h-9 lg:w-7 lg:h-7 xl:w-9 xl:h-9 flex-shrink-0" />
                  <h2 className="text-[28px] lg:text-[26px] xl:text-[36px] font-medium text-navy-900 font-hindi">
                    योग्यता (Eligibility)
                  </h2>
                </div>
                <div className="font-hindi text-[14px] lg:text-[13.5px] xl:text-[16px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 space-y-3 lg:space-y-2.5 xl:space-y-3 text-justify">
                  <p>
                    फिटर व्यवसाय में प्रवेश लेने के लिए छात्र- छात्राओं को दसवीं (10th) की
                    परीक्षा उत्तीर्ण करना आवश्यक है।
                  </p>
                </div>
              </div>
            </div>

            {/* ======================= MOBILE LAYOUT (Stacked, 3-photo mosaic omitted) ======================= */}
            <div className="block lg:hidden space-y-5">
              <div className="flex items-center gap-2.5">
                <SproutIcon className="w-8 h-8 text-[#627E58] flex-shrink-0" />
                <h2 className="text-[22px] sm:text-[24px] text-navy-800 font-medium font-hindi">
                  फ़िटर प्रशिक्षण
                </h2>
              </div>

              <div className="font-hindi text-[14px] leading-[24px] text-navy-800 space-y-3 text-justify">
                <p>
                  हस्तशिल्पी प्रशिक्षण योजना (CTS Craftsman Training Scheme) के अंतर्गत
                  इलेक्ट्रीशियन व्यवसाय सबसे लोकप्रिय पाठ्यक्रमों में से एक है, जिसे आई0टी0आई0
                  के नेटवर्क के माध्यम से देश भर में संचालित किया जाता है। यह व्यवसाय बहुत से
                  छात्रों की पहली पसंद है । इलेक्ट्रीशियन व्यवसाय में छात्र-छात्राओं को विद्युत
                  उपकरणों की फिटिंग, वायरिंग और इंस्टॉलेशन करना सिखाया जाता है।
                </p>
                <p>
                  <strong className="text-yellow-700">कोर्स अवधि:</strong> दो वर्ष
                  (2 Years)
                </p>
              </div>

              <div className="flex items-center gap-2.5 pt-[40px] ">
                <SproutIcon className="w-8 h-8 text-[#627E58] flex-shrink-0" />
                <h2 className="text-[22px] sm:text-[24px] text-navy-800 font-medium font-hindi">
                  योग्यता (Eligibility)
                </h2>
              </div>
              <div className="font-hindi text-[14px] lg:text-[13.5px] xl:text-[16px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 space-y-3 lg:space-y-2.5 xl:space-y-3 text-justify">
                <p>
                  फिटर व्यवसाय में प्रवेश लेने के लिए छात्र- छात्राओं को दसवीं (10th) की
                  परीक्षा उत्तीर्ण करना आवश्यक है।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Section 5: ITI के लाभ (Benefits) */}
        <section className="w-full pt-[40px] lg:px-[58px] xl:pt-[100px] px-[16px] xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto ">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 lg:mb-2.5 xl:mb-3">
              <span className="inline-flex ">
                <SproutIcon className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-[#627E58]" />
              </span>
              <h2 className="text-[22px] sm:text-[26px] lg:text-[26px] xl:text-[36px] font-medium text-navy-800 font-hindi">
                आयु सीमा (Age limit)
              </h2>
            </div>

            <div className="space-y-5 lg:space-y-3.5 xl:space-y-5 font-hindi">
              <div className="space-y-1">
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 text-justify">
                  1. प्रशिक्षार्थी की आयु प्रवेश वर्ष में 01 अगस्त को 14 वर्ष से कम एवं 40
                  वर्ष से अधिक नहीं होनी चाहिए ।
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 text-justify">
                  2. न्यूनतम आयु सीमा में किसी प्रकार की कोई छूट का प्रावधान नहीं है।
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 text-justify">
                  3. अनुसूचित जाति एवं अनुसूचित जनजाति के उम्मीदवारों को अधिकतम आयुसीमा में
                  नियमानुसार छूट दी जाती है।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Section 6: ITI के बाद भविष्य (Future Career Pathways) */}
        <section className="w-full pt-[40px] lg:px-[58px] xl:pt-[100px] px-[16px] xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto ">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 lg:mb-2.5 xl:mb-3">
              <span className="inline-flex">
                <SproutIcon className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-[#627E58]" />
              </span>
              <h2 className="text-[22px] sm:text-[26px] lg:text-[26px] xl:text-[36px] font-medium text-navy-800 font-hindi">
                पाठ्यक्रम (Syllabus)
              </h2>
            </div>

            <div className="space-y-4 lg:space-y-3 xl:space-y-4 font-hindi">
              <div className="space-y-1">
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                  1. आई0टी0आई0 इलेक्ट्रिशियन व्यवसाय का पाठ्यक्रम प्रशिक्षण महानिदेशालय
                  (DGT - Directorate General of Training) द्वारा निर्धारित किया
                  गया है।
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                  2. पाठ्यक्रम को दो मुख्य भागों में बाँटा गया है:<br></br>
                  डोमेन क्षेत्र (Domain Area): इसमें व्यवसाय से इसमें व्यवसाय से संबंधित
                  सिद्धांत और प्रायोगिक ज्ञान (Trade Theory & Practical) प्रदान किया
                  जाता है। कोर क्षेत्र (Core Area): इसमें मुख्य रूप से कार्यशाला (Workshop)
                  विज्ञान एवं गणना (Science & Calculation), प्राविधिक कला
                  (Engineering Drawing), और रोजगार कौशल (Employability Skills)
                  संबंधित ज्ञान प्रदान किया जाता है।
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full pt-[40px] lg:px-[58px] xl:pt-[100px] px-[16px] xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto ">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 lg:mb-2.5 xl:mb-3">
              <span className="inline-flex">
                <SproutIcon className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-[#627E58]" />
              </span>
              <h2 className="text-[22px] sm:text-[26px] lg:text-[26px] xl:text-[36px] font-medium text-navy-800 font-hindi">
                सिलाई प्रशिक्षण में आप क्या सीखेंगे
              </h2>
            </div>

            <div className="space-y-4 lg:space-y-3 xl:space-y-4 font-hindi">
              <div className="space-y-1">
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                  1. सिलाई प्रौद्योगिकी व्यवसाय के प्रशिक्षु लेडीज़ टॉप ,पेटिकोट, शॉर्ट
                  कुर्ती, लेडीज़ सूट, नाइट वेयर, ब्लाउज़ ,जींस आदि का निर्माण करते हैं।
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                  2. वे नवजात शिशु के लिए ड्रेस ,टॉडलर ड्रेस ,बच्चों के लिए ड्रेस ,जेंट्स कैजुअल,
                  शर्ट - ट्राउजर आदि भी बनाना सीखते हैं।
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                  3. इसके अतिरिक्त प्रशिक्षुओं को कपड़ों पर बाटिक पेंटिंग करना, विभिन्न
                  प्रकार की कढ़ाइयाँ,जैसे कश्मीरी स्टिच, चिकनकारी, सिंधी वर्क ,शैडो वर्क,
                  रिबन वर्क, मिरर वर्क ,स्मोकिंग , टाई एंड डाई, पिको आदि करना भी
                  सिखाया जाता है।
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                  4. नवीनतम फैशन से संबंधित डिज़ाइनर्स के कपड़े, कुशन्स, तकिए के कवर , बैग्स ,
                  पर्स ,बटुए चादरें आदि सिखाया जाना इस व्यवसाय का प्रमुख आकर्षण है।
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                  5. इस व्यवसाय में प्रशिक्षण लेने वाले प्रशिक्षार्थी बुनियादी सिलाई मशीनों
                  एवं ओवरलॉक मशीनों पर अभ्यास कर सिलाई करना, उनका रख रखाव एवं मशीन
                  चलाते समय बरती जाने वाली सावधानियों आदि के बारे में भी जानकारी प्राप्त
                  करते हैं।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Section 7: Bottom 3 Feature Cards (Student's Achievements, Fees Structure, Contact Us) */}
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

      {/* 10. Shared Global Footer */}
      <Footer compactLg />
    </div>
  );
};
