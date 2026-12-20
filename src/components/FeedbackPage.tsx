import React, { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { EnquiryForm } from './EnquiryForm';
import { FeedbackCarousel } from './FeedbackCarousel';

export const FeedbackPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Feedback | New Lucknow City Private ITI';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-navy-900 selection:bg-[#F2B418] selection:text-[#14171C]">
      {/* 1. Global Navigation Header */}
      <Header compactLg />

      <main className="flex-grow">
        {/* 2. Page Title Band with Gold Gradient Accent Line */}
          <section className="w-full bg-white py-[48px] px-[16px] lg:bg-[#F4F5F7] lg:px-[58px] lg:py-[40px] xl:px-[64px] xl:py-[70px]">
          <div className="max-w-[1568px] mx-auto  ">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 lg:gap-6 xl:gap-8">
              {/* Heading: "About Us" */}
              <h1 className="text-[28px] md:text-[38px] lg:text-[34px] xl:text-[48px] leading-[1.2] font-semibold text-navy-900 font-heading font-serat tracking-tight flex-shrink-0 m-0">
                Feedbacks
              </h1>

              {/* Active Accent Gradient Line */}
              <div
                className="w-full max-w-[850px] h-[5px] sm:h-[6px] lg:h-[5px] xl:h-[7px] 2xl:h-[8px] rounded-full bg-gradient-to-r from-[#DDE1E7]/40 via-[#F2B418]/60 to-[#F2B418] flex-grow self-center"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* 3. Section 1: Feedback Form & Classroom Photo */}
        <section id="feedback-form" className="w-full py-[40px] lg:px-[58px] xl:py-[80px] px-[16px] xl:px-[64px] bg-white lg:px-8 xl:px-[64px]">
          <div className="max-w-[1568px] mx-auto ">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-8 xl:gap-14 items-start">
              {/* Left Column: Reused Homepage Form with Feedback category selected by default */}
              <div className="w-full flex justify-center lg:justify-start">
                <EnquiryForm
                  idPrefix="feedback-page-form"
                  defaultCategory="feedback"
                  headerTitle="Feedback Form"
                  headerSubtitle={`दिए गए फॉर्म के माध्यम से अपना फीडबैक या साझा करें।\nहम आपकी राय का स्वागत करते हैं।`}
                  className="w-full shadow-md"
                  compactLg
                />
              </div>

              {/* Right Column: High Fidelity Classroom Photo */}
              <div className="w-full flex flex-col items-center lg:items-end">
                <div className="w-full max-w-[620px] lg:max-w-[500px] xl:max-w-[620px] rounded-[18px] sm:rounded-[22px] overflow-hidden border border-[#DDE1E7] bg-slate-200 shadow-md">
                  <img
                    src="/images/feedback-classroom.jpeg"
                    alt="Students attending vocational lectures and classroom training at New Lucknow City Private ITI"
                    className="w-full h-[510px] xl:h-[640px] object-cover"
                    loading="eager"
                    width={620}
                    height={550}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Section 2: Dedicated Independent Feedback Carousel with Sliding Cards */}
        <section className="w-full mt-[28px] mt-[42px] border-t border-[#DDE1E7]/60">
          <FeedbackCarousel compactLg />
        </section>
      </main>

      {/* 5. Global Footer */}
      <Footer compactLg />
    </div>
  );
};
