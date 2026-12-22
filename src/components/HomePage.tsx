import React from 'react';
import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { MissionVisionBanner } from './MissionVisionBanner';
import { AboutSection } from './AboutSection';
import { EnquiryForm } from './EnquiryForm';
import { RecruitersSection } from './RecruitersSection';
import { TradesSection } from './TradesSection';
import { FeedbackCarousel } from './FeedbackCarousel';
import { NoticeSection } from './NoticeSection';
import { ContactDetailsSection } from './ContactDetailsSection';
import { CollegeLifeSection } from './CollegeLifeSection';
import { Footer } from './Footer';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-navy-900 selection:bg-[#F2B418] selection:text-[#14171C]">
      {/* 1. Header & Navigation (Figma 10:440 / 10:782) */}
      <Header compactLg />

      <main className="flex-grow">
        {/* 2. Hero Section (Figma 20:837 / 66:745) */}
        <HeroSection />

        {/* 3. Features: College Mission & Vision Banner (Figma 10:468 - Visible on Desktop, Hidden on Mobile) */}
        <div className="hidden lg:block">
          <MissionVisionBanner />
        </div>

        {/* 4. Introduction: About Our College (Figma 10:388 / 67:768) */}
        <AboutSection />

        {/* 5. Desktop-specific Middle Section: Enquiry Form + Recruiters */}
        <div className="hidden lg:block px-[58px] py-[80px] xl:py-[100px] xl:px-[64px] bg-white border-y border-[#DDE1E7] 2xl:flex 2xl:justify-center ">
          <div className="w-full max-w-[1892px] ">
            <div className="grid grid-cols-1 lg:grid-cols-[1.28fr_1fr] xl:grid-cols-[750px_551px] lg:gap-[70px] xl:gap-[32px] items-start 2xl:flex 2xl:justify-around">
              <div className="w-full lg:max-w-[630px] xl:max-w-[690px]">
                <EnquiryForm idPrefix="desktop-mid-enquiry" defaultCategory="admission" compactLg />
              </div>
              <div className="w-full max-w-[551px] pl-0 lg:pl-2 xl:pl-6 flex flex-col justify-start">
                <RecruitersSection />
              </div>
            </div>
          </div>
        </div>

        {/* 6. Our Courses (Trades) (Figma 151:1541 / 10:838) */}
        <TradesSection />

        {/* 7. Student Testimonials (Figma 50:1106 / 67:1115) */}
         <FeedbackCarousel compactLg />

        {/* 8. Mobile-specific Logo Banner (Figma 10:898 - Appears after testimonials on mobile) */}
        <div className="block lg:hidden py-12 bg-white px-4 border-b border-[#DDE1E7]  ">
          <div className="max-w-[398px] mx-auto">
            <RecruitersSection />
          </div>
        </div>

        {/* 9. Notice & Announcement Section (Figma 57:1101 / 67:992) */}
        <NoticeSection />

        {/* 10. Mobile-specific Enquiry Form (Figma 69:788 - Appears between notices and contact on mobile) */}
        <div id="enquiry" className="block lg:hidden py-8 px-4 bg-[#F4F5F7]">
          <div className="max-w-[398px] mx-auto">
            <EnquiryForm idPrefix="mobile-enquiry" defaultCategory="admission" />
          </div>
        </div>

        {/* 11. Contact Details Section (Figma 10:667 / 69:989 & 10:928) */}
        <ContactDetailsSection />

        {/* 12. College Life Gallery (Figma 57:1104 / 10:917) */}
        <CollegeLifeSection />
      </main>

      {/* 13. Institutional Footer (Figma 10:718 / 10:974) */}
      <Footer compactLg />
    </div>
  );
};
