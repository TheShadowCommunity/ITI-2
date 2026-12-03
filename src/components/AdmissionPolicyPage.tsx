import React, { useEffect } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

/**
 * Double chevron >> icon matching desktop & mobile section headers
 */


const DoubleChevronIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
    <div className="">
                      <img src="/assets/icons/double-arrow.svg" alt="" className={className} />
                    </div>
);

export const AdmissionPolicyPage: React.FC = () => {
  useEffect(() => {
    document.title = "Admission Policy | New Lucknow City Private ITI";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-navy-800 selection:bg-[#F2B418] selection:text-[#14171C]">
      {/* 1. Global Navigation Header */}
      <Header compactLg />

      <main className="flex-grow">
        {/* 2. Page Title Band with Gold Gradient Accent Line */}

        <section className="w-full py-[58px] px-[16px] bg-[#F4F5F7] lg:px-8 lg:py-7 xl:px-[64px] xl:py-[65px]">
          <div className="max-w-[1392px] mx-auto ">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 lg:gap-6 xl:gap-8">
              {/* Heading: "About Us" */}
              <div className="w-full">
                <h1 className="text-[36px] md:text-[38px] lg:text-[34px] xl:text-[56px] leading-[1.2] font-semibold text-navy-800 font-heading font-serat tracking-tight flex-shrink-0 m-0">
                  Admission Policy
                </h1>
                {/* <p className="font-hindi text-[17px] sm:text-[19px] lg:text-[15px] xl:text-[19px] font-medium text-navy-500 mt-2 mb-4 lg:mt-1 lg:mb-1 xl:mt-2 xl:mb-4">
                  प्रवेश प्रक्रिया
                </p> */}
              </div>
              {/* Active Accent Gradient Line */}
              <div
                className="w-full max-w-[850px] h-[5px] sm:h-[6px] lg:h-[5px] xl:h-[7px] 2xl:h-[8px] rounded-full bg-gradient-to-r from-[#DDE1E7]/40 via-[#F2B418]/60 to-[#F2B418] flex-grow self-center"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* 3. Main Rules Content Container */}
        <section className="w-full py-8 sm:py-10 lg:py-9 xl:py-14 bg-white">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-10 2xl:px-0">
            {/* Introductory Guidance Paragraph */}
            {/* <p className="font-hindi text-[15px] sm:text-[16px] lg:text-[14px] xl:text-[16.5px] leading-[26px] sm:leading-[28px] lg:leading-[22px] xl:leading-[28px] text-navy-500 mb-10 sm:mb-12 lg:mb-8 xl:mb-12 max-w-[1260px] text-justify">
              प्रशिक्षण के सुचारु संचालन, अनुशासित वातावरण तथा सभी
              प्रशिक्षणार्थियों के समुचित विकास हेतु कुछ नियम एवं शर्तों का पालन
              आवश्यक है। इन नियमों को ध्यान में रखते हुए प्रशिक्षण कार्यक्रम को
              प्रभावी व सुरक्षित बनाया गया है। सभी प्रशिक्षणार्थियों से अपेक्षा
              की जाती है कि वे इन नियमों का पालन ईमानदारी एवं जिम्मेदारी के साथ
              करें।
            </p> */}

            {/* =========================================================================
                SECTION 1: उपस्थिति (Attendance Rules)
                Manually authored list items with specific inline text highlights
               ========================================================================= */}
            <div className="mb-10 sm:mb-12 lg:mb-9 xl:mb-14">
              <div className="flex items-center gap-2.5 sm:gap-3 mb-5 sm:mb-6 lg:mb-3.5 xl:mb-6">
                <DoubleChevronIcon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 text-[#E65100] flex-shrink-0" />
                <h2 className="text-[22px] sm:text-[26px] lg:text-[22px] xl:text-[28px] font-bold text-navy-800 font-hindi tracking-tight m-0">
                  प्रवेश प्रक्रिया
                </h2>
              </div>

              <ol className="space-y-4 sm:space-y-4.5 lg:space-y-3 xl:space-y-4.5 font-hindi text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] leading-[25px] sm:leading-[27px] lg:leading-[22px] xl:leading-[27px] text-navy-500 max-w-[1280px]">
                <li className="text-justify">
                  1. प्रवेश के समय प्रत्येक अभ्यर्थी को अपने शैक्षिक प्रमाण पत्रों की सत्यापित प्रतिलिपियों की एक-एक प्रति एवं पांच फोटो प्रस्तुत करने होंगे।
                </li>
                <li className="text-justify">
                  2. कोई भी अभ्यर्थी, प्रवेशार्थी तभी माना जाएगा जब उसको प्रवेश के लिए दिया गया आवेदन पत्र प्रवेश नियमों के अनुसार प्रधानाचार्य/ प्रधानाचार्या द्वारा स्वीकृत हो जाए तथा छात्र संस्थान द्वारा निर्धारित फीस जमा न कर दे , ऐसा न करने की स्थिति में प्रवेश निरस्त कर दिया जाएगा और उसके स्थान पर दूसरे आने वाले प्रवेशार्थी को प्रवेश दे दिया जाएगा।
                </li>
                <li className="text-justify">
                  3. संस्थान के निदेशक/ प्रधानाचार्य /प्रधानाचार्या को यह अधिकार होगा कि वह संस्थान हित में कोई कारण बताएं बिना ही किसी प्रवेशार्थी को प्रवेश न दें।
                </li>
              </ol>
            </div>

            {/* =========================================================================
                SECTION 2: शिक्षा शुल्क (Fee Rules)
                Manually authored list items with specific inline text highlights
               ========================================================================= */}
            <div className="mb-10 sm:mb-12 lg:mb-9 xl:mb-14">
              <div className="flex items-center gap-2.5 sm:gap-3 mb-5 sm:mb-6 lg:mb-3.5 xl:mb-6">
                <DoubleChevronIcon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 text-[#E65100] flex-shrink-0" />
                <h2 className="text-[22px] sm:text-[26px] lg:text-[22px] xl:text-[28px] font-bold text-navy-800 font-hindi tracking-tight m-0">
                  प्रवेश फ़ॉर्म सम्बन्धी निर्देश
                </h2>
              </div>

              <ol className="space-y-4 sm:space-y-4.5 lg:space-y-3 xl:space-y-4.5 font-hindi text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] leading-[25px] sm:leading-[27px] lg:leading-[22px] xl:leading-[27px] text-navy-500 max-w-[1280px]">
                <li className="text-justify">
                  1. न्यू लखनऊ सिटी प्रा0 आई0टी0आई0 संस्थान में प्रवेश लेने के इच्छुक छात्र एवं छात्राएँ संस्था द्वारा निर्धारित प्रारूप पर ही अपना आवेदन पत्र प्रस्तुत करेंगे।
                </li>
                <li className="text-justify">
                  2. प्रवेश हेतु दिए गए आवेदन पत्र के साथ निम्नलिखित प्रमाण-पत्रों की सत्यप्रतिलिपि संलग्न करना अनिवार्य है।
                  <ol className="list-disc list-inside pl-4 mt-2 space-y-1">
                    <li>अनिवार्य शैक्षिक योग्यता सम्बन्धी अंकपत्र एवं प्रमाण-पत्र (आठवीं या दसवीं पास या समकक्ष)</li>
                    <li>आधार कार्ड</li>
                    <li>पासपोर्ट साइज़ फोटो (4)</li>
                    <li>आरक्षित वर्ग का प्रमाण-पत्र</li>
                  </ol>
                </li>
                
                <p className="text-yellow-700 font-bold">Important: संस्था से संबंधित किसी भी अन्य विषय पर विस्तृत जानकारी प्राप्त करने हेतु संस्था के प्रबंधक या प्रधानाचार्य/प्रधानाचार्या से किसी भी कार्यदिवस में प्रातः 10:00 बजे से अपराह्न 4:00 बजे के मध्य संपर्क किया जा सकता है।</p>
              </ol>
            </div>
          </div>
        </section>
      </main>

      {/* 4. Global Footer */}
      <Footer compactLg />
    </div>
  );
};
