import React, { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { navigateTo } from '../utils/navigation';

/**
 * Olive-green sprout seedling SVG icon matching the mobile and desktop headings
 */
const SproutIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
    <div className="">
                      <img src="/assets/icons/double-arrow.svg" alt="" className={className} />
                    </div>
);



export const AboutUsPage: React.FC = () => {
  // Update document title and scroll to top on mount
  useEffect(() => {
    document.title = 'About Us | New Lucknow City Private ITI';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-navy-900 selection:bg-[#F2B418] selection:text-[#14171C]">
      {/* 1. Global Header Navigation */}
      <Header compactLg />

      <main className="flex-grow">
        {/* 2. Page Title Band with Gold Gradient Accent Line */}
        <section className="w-full bg-white py-[48px] px-[16px] lg:bg-[#F4F5F7] lg:px-[58px] lg:py-[40px] xl:px-[64px] xl:py-[70px]">
          <div className="max-w-[1568px] mx-auto  ">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 lg:gap-6 xl:gap-8">
              {/* Heading: "About Us" */}
              <h1 className="text-[28px] md:text-[38px] lg:text-[34px] xl:text-[48px] leading-[1.2] font-semibold text-navy-900 font-heading font-serat tracking-tight flex-shrink-0 m-0">
                About Us
              </h1>

              {/* Active Accent Gradient Line */}
              <div
                className="w-full max-w-[850px] h-[5px] sm:h-[6px] lg:h-[5px] xl:h-[7px] 2xl:h-[8px] rounded-full bg-gradient-to-r from-[#DDE1E7]/40 via-[#F2B418]/60 to-[#F2B418] flex-grow self-center"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* 3. Section 1: From Principal's Desk */}
        <section id="director" className="w-full pt-[80px] lg:px-[58px] xl:pt-[100px] px-[16px] xl:px-[64px] bg-white lg:px-8 xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto">
            
            {/* ======================= DESKTOP LAYOUT (2 Columns) ======================= */}
            <div className="hidden lg:grid grid-cols-2 gap-10 lg:gap-8 xl:gap-14 items-start">
              {/* Left Column: Principal photo speaking + Hindi paragraphs + CTA button */}
              <div className="flex flex-col space-y-5 lg:space-y-3.5 xl:space-y-5">
                <div className="w-full rounded-[16px] xl:rounded-[20px] overflow-hidden border border-[#DDE1E7] bg-slate-100 shadow-xs">
                  <picture className="block w-full">
                    <source srcSet="/images/about/about-principal-ceremony.webp" type="image/webp" />
                    <img
                      src="/images/about/about-principal-ceremony.jpg"
                      alt="Principal Narendra lighting the ceremonial lamp during the DigiShakti event at New Lucknow City Private ITI"
                      width={668}
                      height={374}
                      className="w-full h-[320px] lg:h-[240px] xl:h-[360px] object-cover object-[center_25%]"
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </picture>
                </div>

                <div className="font-hindi text-[14px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-800 space-y-4 lg:space-y-3 xl:space-y-4">
                  <p className="text-justify">
                    शिक्षा के माध्यम से ही हम अपने सपनों को साकार कर सकते हैं। हमारा संस्थान आपको तकनीकी शिक्षा और प्रशिक्षण प्रदान करने के लिए प्रतिबद्ध है, जिससे आप अपने करियर में सफलता प्राप्त कर सकें। हमारे अनुभवी शिक्षक और आधुनिक प्रशिक्षण सुविधाएं आपको उद्योग जगत में आवश्यक कौशल प्रदान करेंगी। हमारा उद्देश्य आपको न केवल तकनीकी रूप से सक्षम बनाना है, बल्कि आपको एक जिम्मेदार नागरिक बनाने का भी प्रयास करना है।
                  </p>
                  <p className="text-justify">
                    हमें विश्वास है कि हमारे संस्थान में प्रदान की जाने वाली शिक्षा और प्रशिक्षण आपको अपने लक्ष्यों को प्राप्त करने में मदद करेगा और आपको एक सफल करियर बनाने में सहायक होगा। न्यू लखनऊ सिटी प्राइवेट आईटीआई में प्रवेश लेकर आप अपने भविष्य को एक नई दिशा दे सकते हैं। तो आइए, हमारे साथ जुड़कर अपने सपनों को साकार करने की दिशा में एक कदम उठाइए।
                  </p>
                </div>

                <div className="pt-2 lg:pt-1 xl:pt-2">
                  <a
                    href="/contact"
                    onClick={(e) => handleLinkClick(e, '/contact')}
                    className="inline-flex items-center justify-center px-7 py-3 lg:px-5 lg:py-2.5 xl:px-7 xl:py-3 bg-[#F2B418] hover:bg-[#D99A00] text-[#14171C] font-semibold text-[14px] lg:text-[13.5px] xl:text-[15px] rounded-[8px] shadow-xs transition-colors"
                  >
                    Go To Enquiry
                  </a>
                </div>
              </div>

              {/* Right Column: Heading + Gold bar + Gunjan Saxena + 2 Award Photos */}
              <div className="flex flex-col">
                <h2 className="text-[28px] lg:text-[28px] xl:text-[48px] leading-[1.2] font-semibold text-navy-900 font-heading tracking-tight">
                  From Principal's Desk
                </h2>

                {/* Gold horizontal accent bar */}
                <div className="w-[150px] h-[8px] bg-[#F2B418] rounded-full my-3 lg:w-[140px] lg:h-[7px] lg:my-2 xl:w-[200px] xl:h-[12px] xl:my-3" />

                {/* Subtitle / Principal Name: Right aligned */}
                <div className="text-right text-navy-900 font-heading font-medium text-[16px] lg:text-[14.5px] xl:text-[18px] mb-6 lg:mb-4 xl:mb-6">
                  Narendra Gupta
                </div>

                {/* Two side-by-side award photos */}
                <div className="grid grid-cols-2 gap-4 xl:gap-6 mt-2">
                  <div className="rounded-[16px] overflow-hidden border border-[#DDE1E7] bg-slate-100 shadow-xs">
                    <picture className="block w-full">
                      <source srcSet="/images/about/about-principal-bouquet.webp" type="image/webp" />
                      <img
                        src="/images/about/about-principal-bouquet.jpg"
                        alt="Principal Narendra with floral bouquet"
                        width={299}
                        height={483}
                        className="w-full h-[400px] lg:h-[295px] xl:h-[450px] object-cover object-top"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                    </picture>
                  </div>
                  <div className="rounded-[16px] overflow-hidden border border-[#DDE1E7] bg-slate-100 shadow-xs">
                    <picture className="block w-full">
                      <source srcSet="/images/about/about-principal-group.webp" type="image/webp" />
                      <img
                        src="/images/about/about-principal-group.jpg"
                        alt="Principal Narendra with faculty and guests at campus"
                        width={299}
                        height={483}
                        className="w-full h-[400px] lg:h-[295px] xl:h-[450px] object-cover object-[center_35%]"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            </div>

            {/* ======================= MOBILE LAYOUT (Stacked, strictly matching mobile design) ======================= */}
            <div className="block lg:hidden space-y-5">
              {/* Heading */}
              <div>
                <span className="block text-[24px] font-medium text-[#646362] tracking-wide mb-[32px] font-heading">
                  From Principal's Desk
                </span>
                <h2 className="text-[24px]  font-medium text-[#2E3B4E] font-heading">
                  Narendra
                </h2>
              </div>

              {/* Hindi Introductory Text */}
              <div className="font-hindi text-[14px] sm:text-[15px] leading-[24px] text-navy-800 space-y-3 text-justify">
                <p>
                  न्यू लखनऊ सिटी प्राइवेट आईटीआई ने लखनऊ के सर्वश्रेष्ठ आईटीआई कॉलेजों में से एक के रूप में तेजी से अपनी पहचान बनाई है, जो छात्रों को उद्योग-प्रासंगिक कौशल और व्यावहारिक ज्ञान प्रदान करने के लिए समर्पित है। न्यू लखनऊ सिटी प्राइवेट इंडस्ट्रियल ट्रेनिंग इंस्टीट्यूट, जिसकी स्थापना 2019 में हुई थी, प्राउडली पिनैकल एजुकेशनल ट्रस्ट द्वारा प्रमोट किया गया है। यह ट्रस्ट भारतीय ट्रस्ट अधिनियम, 1882 (पंजीकरण संख्या: 5367) के अंतर्गत पंजीकृत है और इसका पंजीकृत कार्यालय 3 कैनाल स्ट्रीट, लखनऊ - 700014 में स्थित है।
                </p>
                <p>
                  ट्रस्ट में ऐसे अनुभवी पेशेवरों की टीम शामिल है, जिन्हें अकादमिक कार्यक्रमों और संस्थानों का एक दशक से भी अधिक समय का प्रबंधन अनुभव है। ट्रस्ट दो विशेष कोर्स प्रदान करता है और गुणवत्तापूर्ण तकनीकी शिक्षा प्रदान करने के लिए प्रतिबद्ध है। ट्रस्ट में ऐसे अनुभवी पेशेवरों की टीम शामिल है, जिन्हें अकादमिक कार्यक्रमों और संस्थानों का एक दशक से भी अधिक समय का प्रबंधन अनुभव है। ट्रस्ट दो विशेष कोर्स प्रदान करता है और गुणवत्तापूर्ण तकनीकी शिक्षा प्रदान करने के लिए प्रतिबद्ध है।
                </p>
              </div>

              {/* Mobile CTA Button: Dark Red/Maroon */}
              <div>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="w-[212px] inline-flex items-center justify-center py-3 px-6 bg-yellow-500 text-[#14171C] font-medium text-[15px] rounded-[8px] shadow-xs transition-colors"
                >
                  Go To Enquiry
                </a>
              </div>

              {/* Single Principal Speech Photo (Award photos omitted on mobile) */}
              <div className="w-full overflow-hidden border border-[#DDE1E7] bg-slate-100 shadow-xs mt-3">
                <picture className="block w-full">
                  <source srcSet="/images/about/about-principal-ceremony.webp" type="image/webp" />
                  <img
                    src="/images/about/about-principal-ceremony.jpg"
                    alt="Principal Narendra lighting the ceremonial lamp during the DigiShakti event at New Lucknow City Private ITI"
                    width={668}
                    height={374}
                    className="w-full h-[240px] sm:h-[300px] object-cover object-[center_25%]"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </picture>
              </div>
            </div>

          </div>
        </section>

        {/* 4. Section 2: ITI का विवरण (ITI Details) */}
        <section className="w-full pt-[80px] lg:px-[58px] xl:pt-[100px] px-[16px] xl:px-[64px] bg-white">
          <div className="max-w-[1568px] mx-auto">
            
            {/* ======================= DESKTOP LAYOUT (2 Columns with Left 3-Photo Mosaic) ======================= */}
            <div className="hidden lg:grid grid-cols-[46%_54%] xl:grid-cols-[45%_55%] gap-8 lg:gap-7 xl:gap-12 items-start">
              
              {/* Left Column: 3-Photo Campus Mosaic */}
              <div className="flex flex-col space-y-4 lg:space-y-3 xl:space-y-4">
                {/* Top Wide: Institute Campus Building */}
                <div className="w-full h-[240px] lg:h-[195px] xl:h-[260px] rounded-[16px] overflow-hidden border border-[#DDE1E7] bg-slate-200 shadow-xs">
                  <picture className="block w-full h-full">
                    <source srcSet="/images/about/about-campus-gate.webp" type="image/webp" />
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
                      <source srcSet="/images/about/about-workshop-fitter.webp" type="image/webp" />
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
                      <source srcSet="/images/about/about-workshop-wiring.webp" type="image/webp" />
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
                    ITI का विवरण
                  </h2>
                </div>

                <div className="font-hindi text-[14px] lg:text-[13.5px] xl:text-[16px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 space-y-3 lg:space-y-2.5 xl:space-y-3 text-justify">
                      <p>
                  आई0टी0आई0 Test(Industrial Training Institute) एक प्रकार का <strong className="text-yellow-700">औद्योगिक प्रशिक्षण संस्थान</strong> है जो कि इंजीनियरिंग और नॉन-इंजीनियरिंग दोनों तकनीकी क्षेत्रों में इंडस्ट्री स्तर की ट्रेनिंग प्रदान करता है। आई0टी0आई0 का गठन प्रशिक्षण महानिदेशालय <strong className="text-yellow-700">(DGT - Directorate General of Training), कौशल विकास एवं उद्यमिता मंत्रालय (Ministry of Skill Development & Entrepreneurship) , भारत सरकार (Union Government) </strong> द्वारा छात्रों को विभिन्न तकनीकी क्षेत्रों में प्रशिक्षण प्रदान करने के लिए किया गया है।
                </p>
                <p>
                 आई0टी0आई0 में विभिन्न ट्रेड्स (Subjects) जैसे कि - <strong className="text-yellow-700">इलेक्ट्रिकल (Electrical), मैकेनिकल/फिटर (Mechanical/Fitter), सिलाई तकनीक (Sewing Technology), कोपा (COPA-Computer Operator and Programming Assistant)</strong> आदि विषयों में प्रशिक्षण दिया जाता है। इन संस्थानों को मुख्य रूप से उन छात्रों को ध्यान में रखते हुए स्थापित किया गया है जो दसवीं या बारहवीं की परीक्षा उत्तीर्ण करने के बाद उच्च अध्ययन (Higher studies) न चुनकर तकनीकी शिक्षा (Technical Education) प्राप्त करने के इच्छुक होते हैं।
                </p>
                </div>

                {/* Green/Slate Highlight Callout Box */}
                <div className="mt-2 lg:mt-1 xl:mt-2 text-navy-800 font-hindi font-medium text-[15px] text-semibold lg:text-[17px] xl:text-[23px]">
                  आईटीआई प्रशिक्षण आप किस प्रकार से प्राप्त कर सकते हैं?
                </div>

                <div className="font-hindi text-[14px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-navy-800 space-y-4 lg:space-y-3 xl:space-y-4">
                  <p className="font-medium text-navy-800">
                    आईटीआई (औद्योगिक प्रशिक्षण संस्थान) का प्रशिक्षण आप दो प्रकार से प्राप्त कर सकते हैं:
                  </p>

                  <div className="space-y-1">
                    <h3 className="font-medium text-navy-800 text-[15px] lg:text-[14.5px] xl:text-[16px]">
                      1. राष्ट्रीय व्यावसायिक प्रशिक्षण परिषद (NCVT - National Council of Vocational Training)
                    </h3>
                    <p className="text-[#3E4C5E] text-justify">
                      यह केंद्र सरकार के अधीन कार्य करती है। इसके अंतर्गत मान्यता प्राप्त संस्थान देशभर में तकनीकी प्रशिक्षण प्रदान करते हैं।
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-medium text-navy-800 text-[15px] lg:text-[14.5px] xl:text-[16px]">
                      2. राज्य व्यावसायिक प्रशिक्षण परिषद (SCVT - State Council of Vocational Training)
                    </h3>
                    <p className="text-[#3E4C5E] text-justify">
                      यह राज्य सरकार के अधीन कार्य करती है। इसके अंतर्गत मान्यता प्राप्त संस्थान संबंधित राज्य में तकनीकी प्रशिक्षण प्रदान करते हैं।
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* ======================= MOBILE LAYOUT (Stacked, 3-photo mosaic omitted) ======================= */}
            <div className="block lg:hidden space-y-5">
              <div className="flex items-center gap-2.5">
                <SproutIcon className="w-8 h-8 text-[#627E58] flex-shrink-0" />
                <h2 className="text-[22px] sm:text-[24px] font-medium text-yellow-700 font-hindi">
                  ITI का विवरण
                </h2>
              </div>

              <div className="font-hindi text-[14px] leading-[24px] text-navy-800 space-y-3 text-justify">
                <p>
                  आई0टी0आई0 Test(Industrial Training Institute) एक प्रकार का <strong className="text-yellow-700">औद्योगिक प्रशिक्षण संस्थान</strong> है जो कि इंजीनियरिंग और नॉन-इंजीनियरिंग दोनों तकनीकी क्षेत्रों में इंडस्ट्री स्तर की ट्रेनिंग प्रदान करता है। आई0टी0आई0 का गठन प्रशिक्षण महानिदेशालय <strong className="text-yellow-700">(DGT - Directorate General of Training), कौशल विकास एवं उद्यमिता मंत्रालय (Ministry of Skill Development & Entrepreneurship) , भारत सरकार (Union Government) </strong> द्वारा छात्रों को विभिन्न तकनीकी क्षेत्रों में प्रशिक्षण प्रदान करने के लिए किया गया है।
                </p>
                <p>
                 आई0टी0आई0 में विभिन्न ट्रेड्स (Subjects) जैसे कि - <strong className="text-yellow-700">इलेक्ट्रिकल (Electrical), मैकेनिकल/फिटर (Mechanical/Fitter), सिलाई तकनीक (Sewing Technology), कोपा (COPA-Computer Operator and Programming Assistant)</strong> आदि विषयों में प्रशिक्षण दिया जाता है। इन संस्थानों को मुख्य रूप से उन छात्रों को ध्यान में रखते हुए स्थापित किया गया है जो दसवीं या बारहवीं की परीक्षा उत्तीर्ण करने के बाद उच्च अध्ययन (Higher studies) न चुनकर तकनीकी शिक्षा (Technical Education) प्राप्त करने के इच्छुक होते हैं।
                </p>
             
              </div>

              {/* Callout Box */}
              <div className="text-navy-800 font-hindi font-semibold text-[14px]">
                आईटीआई प्रशिक्षण आप किस प्रकार से प्राप्त कर सकते हैं?
              </div>

              <div className="font-hindi text-[14px] leading-[24px] text-navy-800 space-y-3.5">
                <p className=" text-navy-500">
                  आईटीआई (औद्योगिक प्रशिक्षण संस्थान) का प्रशिक्षण आप दो प्रकार से प्राप्त कर सकते हैं:
                </p>

                <div className="space-y-1">
                  <h3 className="font-medium text-yellow-700 text-[14px] sm:text-[15px]">
                    1. राष्ट्रीय व्यावसायिक प्रशिक्षण परिषद (NCVT - National Council of Vocational Training)
                  </h3>
                  <p className="text-[#3E4C5E] text-justify">
                    यह केंद्र सरकार के अधीन कार्य करती है। इसके अंतर्गत मान्यता प्राप्त संस्थान देशभर में तकनीकी प्रशिक्षण प्रदान करते हैं।
                  </p>
                </div>

                <div className="space-y-1">
                  <h3 className="font-medium text-yellow-700 text-[14px] sm:text-[15px]">
                    2. राज्य व्यावसायिक प्रशिक्षण परिषद (SCVT - State Council of Vocational Training)
                  </h3>
                  <p className="text-[#3E4C5E] text-justify">
                    यह राज्य सरकार के अधीन कार्य करती है। इसके अंतर्गत मान्यता प्राप्त संस्थान संबंधित राज्य में तकनीकी प्रशिक्षण प्रदान करते हैं।
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 5. Section 3: व्यवसायिक विकल्प (Trades) */}
        <section className="w-full pt-[80px] lg:px-[58px] xl:pt-[100px] px-[16px] xl:px-[64px] bg-white">
          <div className="max-w-[1568px] mx-auto ">
            
            {/* Heading: Double chevron on desktop, Sprout on mobile */}
            <div className="flex items-center gap-2.5 sm:gap-3 mb-2">
              
              <span className="inline-flex">
                <SproutIcon className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-[#627E58]" />
              </span>
              <h2 className="text-[22px] sm:text-[26px] lg:text-[26px] xl:text-[36px] font-semibold text-navy-800 font-hindi">
                व्यवसायिक विकल्प (Trades)
              </h2>
            </div>

            <p className="font-hindi text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] text-navy-500 mt-[24px] mb-[24px] lg:mt-3 lg:mb-4 xl:mt-[24px] xl:mb-[24px]">
              आईटीआई के व्यवसायिक पाठ्यक्रम मुख्यतः दो प्रकार के होते हैं:
            </p>

            {/* ======================= DESKTOP LAYOUT (2 Dual Image Cards) ======================= */}
            <div className="hidden lg:grid grid-cols-2 gap-6 lg:gap-5 xl:gap-8 items-stretch">
              <div className="rounded-[16px] border border-navy-200 bg-[#DDE1E7] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
                <div className="p-6 lg:p-5 xl:p-7 space-y-[16px] lg:space-y-3 xl:space-y-[16px]">
                  <div>
                    <h3 className="font-medium text-navy-800 text-[17px] lg:text-[19px] xl:text-[24px] font-hindi">
                      1. इंजीनियरिंग ट्रेड्स
                    </h3>
                    <p className="font-hindi text-[14px] lg:text-[13.5px] xl:text-[16px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 ">
                      (Engineering Trades)
                    </p>
                  </div>
                  <p className="font-hindi text-[14px] lg:text-[13.5px] xl:text-[16px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 text-justify">
                    यह ट्रेड्स पूरी तरह से तकनीकी (Technical) होते हैं। इन पाठ्यक्रमों में छात्रों को गणित, विज्ञान और विभिन्न तकनीकी विषयों का व्यावहारिक एवं सैद्धांतिक ज्ञान दिया जाता है।
                  </p>
                </div>

                <div className="w-full h-[220px] lg:h-[180px] xl:h-[250px] overflow-hidden border-t border-[#DDE1E7] bg-slate-200">
                  <picture className="block w-full h-full">
                    <source srcSet="/images/about/about-engineering-trades.webp" type="image/webp" />
                    <img
                      src="/images/about/about-engineering-trades.jpg"
                      alt="1. इंजीनियरिंग ट्रेड्स (Engineering Trades)"
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </picture>
                </div>
              </div>

              <div className="rounded-[16px] border border-navy-200 bg-[#DDE1E7] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
                <div className="p-6 lg:p-5 xl:p-7 space-y-[16px] lg:space-y-3 xl:space-y-[16px]">
                  <div>
                    <h3 className="font-medium text-navy-800 text-[17px] lg:text-[19px] xl:text-[24px] font-hindi">
                      2. नॉन-इंजीनियरिंग ट्रेड्स
                    </h3>
                    <p className="font-hindi text-[14px] lg:text-[13.5px] xl:text-[16px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 ">
                      (Non-Engineering Trades)
                    </p>
                  </div>
                  <p className="font-hindi text-[14px] lg:text-[13.5px] xl:text-[16px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 text-justify">
                    इन ट्रेड्स में तकनीकी विषय शामिल नहीं होते हैं। यह पाठ्यक्रम विज्ञान या तकनीकी विषयों से कम या कोई संबंध नहीं रखते हैं। इनमें छात्रों को सामान्य व्यावसायिक कौशल जैसे कंप्यूटर, सिलाई, डाटा एंट्री, स्टेनोग्राफी आदि का प्रशिक्षण दिया जाता है।
                  </p>
                </div>

                <div className="w-full h-[220px] lg:h-[180px] xl:h-[250px] overflow-hidden border-t border-[#DDE1E7] bg-slate-200">
                  <picture className="block w-full h-full">
                    <source srcSet="/images/about/about-non-engineering-trades.webp" type="image/webp" />
                    <img
                      src="/images/about/about-non-engineering-trades.jpg"
                      alt="2. नॉन-इंजीनियरिंग ट्रेड्स (Non-Engineering Trades)"
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </picture>
                </div>
              </div>
            </div>

            {/* ======================= MOBILE & TABLET LAYOUT (Trade points with their respective images) ======================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
              <div className="flex flex-col justify-between space-y-3 font-hindi">
                <div className="space-y-1.5">
                  <h3 className="font-medium text-yellow-700 text-[15px]">
                    1. इंजीनियरिंग ट्रेड्स
                  </h3>
                  <p className="text-[14px] leading-[23px] text-navy-500 text-justify">
                    यह ट्रेड्स पूरी तरह से तकनीकी (Technical) होते हैं। इन पाठ्यक्रमों में छात्रों को गणित, विज्ञान और विभिन्न तकनीकी विषयों का व्यावहारिक एवं सैद्धांतिक ज्ञान दिया जाता है।
                  </p>
                </div>
                <div className="w-full aspect-[16/9] rounded-[14px] overflow-hidden border border-[#DDE1E7] bg-slate-200 shadow-xs">
                  <picture className="block w-full h-full">
                    <source srcSet="/images/about/about-engineering-trades.webp" type="image/webp" />
                    <img
                      src="/images/about/about-engineering-trades.jpg"
                      alt="1. इंजीनियरिंग ट्रेड्स (Engineering Trades)"
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </picture>
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-3 font-hindi">
                <div className="space-y-1.5">
                  <h3 className="font-medium text-yellow-700 text-[15px]">
                    2. नॉन-इंजीनियरिंग ट्रेड्स
                  </h3>
                  <p className="text-[14px] leading-[23px] text-navy-500 text-justify">
                    इन ट्रेड्स में तकनीकी विषय शामिल नहीं होते हैं। यह पाठ्यक्रम विज्ञान या तकनीकी विषयों से कम या कोई संबंध नहीं रखते हैं। इनमें छात्रों को सामान्य व्यावसायिक कौशल जैसे कंप्यूटर, सिलाई, डाटा एंट्री, स्टेनोग्राफी आदि का प्रशिक्षण दिया जाता है।
                  </p>
                </div>
                <div className="w-full aspect-[16/9] rounded-[14px] overflow-hidden border border-[#DDE1E7] bg-slate-200 shadow-xs">
                  <picture className="block w-full h-full">
                    <source srcSet="/images/about/about-non-engineering-trades.webp" type="image/webp" />
                    <img
                      src="/images/about/about-non-engineering-trades.jpg"
                      alt="2. नॉन-इंजीनियरिंग ट्रेड्स (Non-Engineering Trades)"
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </picture>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 6. Section 4: मुख्य उद्देश्य (Objectives) */}
        <section className="pt-[80px] lg:px-[58px] xl:pt-[100px] px-[16px] xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-4 lg:mb-3 xl:mb-4">
            
              <span className="inline-flex">
                <SproutIcon className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-[#627E58]" />
              </span>
              <h2 className="text-[22px] sm:text-[26px] lg:text-[26px] xl:text-[36px] font-semibold lg:text-navy-800 font-hindi">
                मुख्य उद्देश्य
              </h2>
            </div>

            <p className="font-hindi text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[16px] leading-[25px] lg:leading-[21px] xl:leading-[28px] text-navy-500 text-justify">
              आई0टी0आई0 का प्रमुख उद्देश्य छात्र-छात्राओं को तकनीकी रूप से सुदृढ़ बनाना है एवं विभिन्न औद्योगिक क्षेत्रों <strong className="text-yellow-700">( Industrial Sectors)</strong>  में कार्य करने के लिए तैयार करना है , जिससे कि उन्हें बढ़ते औद्योगिक क्षेत्रों में रोज़गार के अवसर प्रदान किए जा सकें । आई0टी0आई0 की विशेषता यह है कि इसमें लिखित <strong className="text-yellow-700">(Written ) </strong>की अपेक्षा व्यवहारिक ज्ञान <strong className="text-yellow-700">( Practical)</strong> की ओर अधिक ध्यान दिया जाता है जिससे बच्चों के व्यावहारिक ज्ञान में वृद्धि होती है और उनके अंदर एक विशेष प्रकार की तकनीकी क्षमता <strong className="text-yellow-700">( Technical Skill) </strong>विकसित हो जाती है जो आगे चलकर उनके भविष्य के लिए सहायक सिद्ध होती है।
            </p>
          </div>
        </section>

        {/* 7. Section 5: ITI के लाभ (Benefits) */}
        <section className="w-full pt-[80px] lg:px-[58px] xl:pt-[100px] px-[16px] xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto ">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 lg:mb-2.5 xl:mb-3">
          
              <span className="inline-flex ">
                <SproutIcon className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-[#627E58]" />
              </span>
              <h2 className="text-[22px] sm:text-[26px] lg:text-[26px] xl:text-[36px] font-semibold lg:text-navy-800 font-hindi">
                ITI के लाभ
              </h2>
            </div>

            <p className="font-hindi text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] text-navy-500 mb-6 lg:mb-4 xl:mb-6">
              आईटीआई प्रशिक्षण कई मायनों में फायदेमंद होता है। इसके कुछ मुख्य लाभ निम्नलिखित हैं:
            </p>

            <div className="space-y-5 lg:space-y-3.5 xl:space-y-5 font-hindi">
              <div className="space-y-1">
                <h3 className="font-medium text-yellow-700 text-[15px] sm:text-[16px] lg:text-[14.5px] xl:text-[17px]">
                  1. कम लागत में प्रशिक्षण
                </h3>
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 text-justify">
                  आई0टी0आई0 प्रशिक्षण बहुत ही कम शुल्क में उपलब्ध होता है। जहाँ अन्य डिप्लोमा कोर्स करने में ₹1,00,000 से ₹1,50,000 तक खर्च हो सकता है, वहीं आई0टी0आई0 का पूरा कोर्स सिर्फ ₹16,000 से ₹36,000 के बीच में किया जा सकता है।
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="font-medium text-yellow-700 text-[15px] sm:text-[16px] lg:text-[14.5px] xl:text-[17px]">
                  2. कम समय में पूरा कोर्स
                </h3>
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 text-justify">
                  आई0टी0आई0 का एक और बड़ा लाभ यह है कि इसका प्रशिक्षण बहुत कम समय में पूरा हो जाता है। कोर्स की अवधि आमतौर पर 6 महीने से 2 वर्ष तक होती है, जो अन्य डिग्री या डिप्लोमा कोर्स की तुलना में कहीं कम है।
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="font-medium text-yellow-700 text-[15px] sm:text-[16px] lg:text-[14.5px] xl:text-[17px]">
                  3. सरकारी और निजी क्षेत्रों में रोजगार के अवसर
                </h3>
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 text-justify">
                  आई0टी0आई0 पास अभ्यर्थियों को विभिन्न सरकारी, अर्ध-सरकारी एवं निजी क्षेत्रों में रोजगार के अवसर मिलते हैं, जैसे: रेलवे, <strong className="text-yellow-700">सेना (Army)</strong>, <strong className="text-yellow-700">नौसेना (Navy)</strong>, <strong className="text-yellow-700">वायुसेना (Air Force), पीएसयू कंपनियाँ जैसे: बीएचईएल (BHEL), गेल इंडिया (GAIL), सेल (SAIL), एनटीपीसी (NTPC), उत्तर प्रदेश पावर कॉर्पोरेशन लिमिटेड (UPPCL), निजी क्षेत्र की कंपनियाँ जैसे: टाटा मोटर्स (Tata Motors), मारुति सुज़ुकी (Maruti Suzuki), हीरो मोटोकॉर्प, TVS</strong>, बजाज आदि। ये संस्थान समय-समय पर आई0टी0आई0 पास उम्मीदवारों के लिए भर्ती करते हैं।
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="font-medium text-yellow-700 text-[15px] sm:text-[16px] lg:text-[14.5px] xl:text-[17px]">
                  4. स्वरोजगार के अवसर
                </h3>
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 text-justify">
                  आई0टी0आई0 का प्रशिक्षण स्वरोज़गार में सहायक सिद्ध हुआ है तथा आई0टी0आई0 प्रशिक्षित व्यक्तियों को स्वरोज़गार हेतु सरकार द्वारा प्रधानमंत्री योजना के अंतर्गत बिना गारंटी के ऋण उपलब्ध कराया जाता है।
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="font-medium text-yellow-700 text-[15px] sm:text-[16px] lg:text-[14.5px] xl:text-[17px]">
                  5. छात्रवृत्ति और प्रोत्साहन योजना
                </h3>
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15.5px] leading-[24px] lg:leading-[21px] xl:leading-[26px] text-navy-500 text-justify">
                  आई0टी0आई0 प्रशिक्षण के दौरान योग्य छात्रों को राज्य सरकार द्वारा निर्धारित नियमों के अनुसार छात्रवृत्ति और वित्तीय सहायता भी दी जाती है।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Section 6: ITI के बाद भविष्य (Future Career Pathways) */}
        <section className="w-full pt-[80px] lg:px-[58px] xl:pt-[100px] px-[16px] xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto ">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 lg:mb-2.5 xl:mb-3">
           
              <span className="inline-flex">
                <SproutIcon className="w-8 h-8 lg:w-7 lg:h-7 xl:w-8 xl:h-8 text-[#627E58]" />
              </span>
              <h2 className="text-[22px] sm:text-[26px] lg:text-[26px] xl:text-[36px] font-semibold lg:text-navy-800 font-hindi">
                ITI के बाद भविष्य
              </h2>
            </div>

            <p className="font-hindi text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] text-navy-500 mb-6 lg:mb-4 xl:mb-6">
              आई0टी0आई0 प्रशिक्षण पूर्ण कर लेने के उपरांत आप निम्नलिखित किसी भी मार्ग का चयन कर सकते हैं:
            </p>

            <div className="space-y-4 lg:space-y-3 xl:space-y-4 font-hindi">
              <div className="space-y-1">
                <h3 className="font-medium text-yellow-700 text-[15px] sm:text-[16px] lg:text-[14.5px] xl:text-[16px]">
                  1. राष्ट्रीय अप्रेंटिसशिप सर्टिफिकेट (NAC):
                </h3>
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                 राष्ट्रीय अप्रेंटिसशिप सर्टिफिकेट (NAC- National Apprenticeship Certificate) प्राप्त करने के लिए आप विभिन्न प्रकार के उद्योगों में चलाए जा रहे अप्रेंटिसशिप प्रोग्राम में हिस्सा ले सकते हैं।
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="font-medium text-yellow-700 text-[15px] sm:text-[16px] lg:text-[14.5px] xl:text-[16px]">
                  2.  पार्श्व प्रविष्टि(Lateral Entry)द्वारा डिप्लोमा कोर्सेज:
                </h3>
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                 इंजीनियरिंग की अधिसूचित शाखाओं में डिप्लोमा कोर्स में प्रवेश ले सकते हैं (Diploma in Electrical Engineering)
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="font-medium text-yellow-700 text-[15px] sm:text-[16px] lg:text-[14.5px] xl:text-[16px]">
                  3. शिल्प प्रशिक्षक प्रशिक्षण योजना (CITS- Crafts Instructor Training Scheme):
                </h3>
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                  इस प्रशिक्षण के सफल समापन के उपरांत आप आई0टी0आई0 में अनुदेशक (Instructor) बनने के लिए CITS के प्रशिक्षण में शामिल हो सकते हैं।
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="font-medium text-yellow-700 text-[15px] sm:text-[16px] lg:text-[14.5px] xl:text-[16px]">
                  4. NIOS से इंटरमीडिएट योग्यता:
                </h3>
                <p className="text-[14px] sm:text-[15px] lg:text-[13.5px] xl:text-[15px] leading-[24px] lg:leading-[21px] xl:leading-[24px] text-[#3E4C5E] text-justify">
                राष्ट्रीय मुक्त विद्यालय शिक्षा संस्थान (NIOS- National Institute of Open Schooling) के माध्यम से इंटरमीडिएट की परीक्षा पूर्ण कर सकते हैं और तकनीकी शिक्षा के लिए आगे जा सकते हैं।
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Section 7: Bottom 3 Feature Cards (Student's Achievements, Fees Structure, Contact Us) */}
        <section className="w-full py-[80px] lg:px-[58px] xl:py-[100px] px-[16px] xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-6 xl:gap-8">
              <a
                href="/placements"
                onClick={(e) => handleLinkClick(e, '/placements')}
                className="group relative rounded-[16px] overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/10] xl:aspect-[16/11] bg-slate-200 border border-[#DDE1E7] shadow-xs hover:shadow-lg transition-all duration-300 block focus:outline-none focus:ring-2 focus:ring-[#F2B418] focus:ring-offset-2"
                aria-label="View Student's Achievements"
              >
                {/* Card Background Image */}
                <picture className="block w-full h-full">
                  <source srcSet="/images/about/about-student-achievements.webp" type="image/webp" />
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
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </a>

              <a
                href="/fee-structure"
                onClick={(e) => handleLinkClick(e, '/fee-structure')}
                className="group relative rounded-[16px] overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/10] xl:aspect-[16/11] bg-slate-200 border border-[#DDE1E7] shadow-xs hover:shadow-lg transition-all duration-300 block focus:outline-none focus:ring-2 focus:ring-[#F2B418] focus:ring-offset-2"
                aria-label="View Fees Structure"
              >
                {/* Card Background Image */}
                <picture className="block w-full h-full">
                  <source srcSet="/images/about/about-fees-structure.webp" type="image/webp" />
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
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </a>

              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="group relative rounded-[16px] overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/10] xl:aspect-[16/11] bg-slate-200 border border-[#DDE1E7] shadow-xs hover:shadow-lg transition-all duration-300 block focus:outline-none focus:ring-2 focus:ring-[#F2B418] focus:ring-offset-2"
                aria-label="View Contact Us"
              >
                {/* Card Background Image */}
                <picture className="block w-full h-full">
                  <source srcSet="/images/about/about-contact-us.webp" type="image/webp" />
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
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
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
