import React from 'react';
import { ItiLogo } from './ItiLogo';
import { navigateTo } from '../utils/navigation';

interface FooterProps {
  compactLg?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ compactLg = false }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('mailto:') || href.startsWith('http://') || href.startsWith('https://')) {
      return;
    }
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <footer className={`relative overflow-hidden  bg-white pt-[72px] pb-[42px] px-[40px] xl:px-[62px] pb-8 ${compactLg ? 'lg:pt-9 lg:pb-6 xl:pt-14 xl:pb-[42px]' : 'lg:pt-14'}`}>
      {/* Diagonal light grey-blue background partition (mobile rounded-top skewed layer, tablet/desktop polygon) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[75%] -right-[120%] z-0 origin-top -skew-x-[21.5deg] sm:-skew-x-[28deg] rounded-tl-[28px] bg-[#DDE1E7] md:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 z-0 bg-[#DDE1E7] md:[clip-path:polygon(78%_0%,100%_0%,100%_100%,24%_100%)] lg:[clip-path:polygon(78%_0%,100%_0%,100%_100%,33.3%_100%)]"
      />

      <div className="relative z-10 max-w-[1568px] mx-auto ">
        {/* Main Footer Links & Branding Row */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 ${
            compactLg ? 'lg:gap-8 lg:pb-6 xl:gap-12 xl:pb-10' : 'lg:gap-12'
          } pb-10 border-b border-[#DDE1E7]`}
        >
          {/* Brand Col (396 x 72 px) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a href="/" onClick={(e) => handleLinkClick(e, '/')} className="group">
              <ItiLogo variant="footer" className="" />
            </a>
            <div
              className={`pl-[56px] space-y-0.5 text-[12px] ${
                compactLg ? 'lg:text-[11.5px] xl:text-[13px]' : 'lg:text-[13px]'
              } leading-[1.6] text-navy-500`}
            >
              <p>Affiliation No.: DGET- 6/24/83/2009-TC</p>
              <p>Affiliation Date: 09/2009</p>
              <p>MIS Code: PR09000272</p>
              <p>State Code: 1241</p>
            </div>
          </div>

          {/* Links Grid: 4 columns (Home, Academics, Academics, Others) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-center">
            {/* Home Column (106 px) */}
            <div>
              <h4
                className={`text-[16px] ${
                  compactLg ? 'lg:text-[15px] lg:mb-2 xl:text-[18px] xl:mb-3' : 'lg:text-[18px]'
                } font-medium text-navy-800 mb-3 font-heading`}
              >
                Home
              </h4>
              <ul
                className={`space-y-[8px] text-[14px] ${
                  compactLg ? 'lg:space-y-[5px] lg:text-[12.5px] xl:space-y-[8px] xl:text-[14px]' : ''
                } text-navy-500`}
              >
                <li><a href="/about" onClick={(e) => handleLinkClick(e, '/about')} className="hover:text-navy-900 transition-colors">About Us</a></li>
                <li><a href="/contact" onClick={(e) => handleLinkClick(e, '/contact')} className="hover:text-navy-900 transition-colors">Contact us</a></li>
                <li><a href="/careers" onClick={(e) => handleLinkClick(e, '/careers')} className="hover:text-navy-900 transition-colors">Career</a></li>
                 <li><a href="/notice" onClick={(e) => handleLinkClick(e, '/notice')} className="hover:text-navy-900 transition-colors">Notice</a></li>
              </ul>
            </div>

            {/* Academics Column 1 (121 px) */}
            <div>
              <h4
                className={`text-[16px] ${
                  compactLg ? 'lg:text-[15px] lg:mb-2 xl:text-[18px] xl:mb-3' : 'lg:text-[18px]'
                } font-medium text-navy-800 mb-3 font-heading`}
              >
                Admissions
              </h4>
              <ul
                className={`space-y-[8px] text-[14px] ${
                  compactLg ? 'lg:space-y-[5px] lg:text-[12.5px] xl:space-y-[8px] xl:text-[14px]' : ''
                } text-navy-500`}
              >
                <li><a href="/faculty" onClick={(e) => handleLinkClick(e, '/facilities')} className="hover:text-navy-900 transition-colors">Facilities</a></li>
                <li><a href="/guest-lectures" onClick={(e) => handleLinkClick(e, '/guest-lectures')} className="font-semibold text-yellow-700 hover:text-navy-900 transition-colors">Guest Lectures</a></li>
                <li><a href="/rules-and-regulations" onClick={(e) => handleLinkClick(e, '/rules-and-regulations')} className="hover:text-navy-900 transition-colors">Rules and Regulations</a></li>
                <li><a href="/rules-and-regulations" onClick={(e) => handleLinkClick(e, '/admission-policy')} className="hover:text-navy-900 transition-colors">Admission Policy</a></li>
              </ul>
            </div>

            {/* Academics Column 2 (121 px) */}
            <div>
              <h4
                className={`text-[16px] ${
                  compactLg ? 'lg:text-[15px] lg:mb-2 xl:text-[18px] xl:mb-3' : 'lg:text-[18px]'
                } font-medium text-navy-800 mb-3 font-heading`}
              >
                Academics
              </h4>
              <ul
                className={`space-y-[8px] text-[14px] ${
                  compactLg ? 'lg:space-y-[5px] lg:text-[12.5px] xl:space-y-[8px] xl:text-[14px]' : ''
                } text-navy-500`}
              >
                <li><a href="/electrician" onClick={(e) => handleLinkClick(e, '/electrician')} className="font-semibold text-yellow-700 hover:text-navy-900 transition-colors">Electrician</a></li>
                <li><a href="/fitter" onClick={(e) => handleLinkClick(e, '/fitter')} className=" hover:text-navy-900 transition-colors">Fitter</a></li>
                <li><a href="/sewing" onClick={(e) => handleLinkClick(e, '/sewing')} className=" hover:text-navy-900 transition-colors">Sewing</a></li>
                <li><a href="/diesel-mechanic" onClick={(e) => handleLinkClick(e, '/diesel-mechanic')} className=" hover:text-navy-900 transition-colors">Diesel Mechanic</a></li>
                <li><a href="/copa" onClick={(e) => handleLinkClick(e, '/copa')} className=" hover:text-navy-900 transition-colors">COPA</a></li>
                <li><a href="/rac" onClick={(e) => handleLinkClick(e, '/rac')} className=" hover:text-navy-900 transition-colors">RAC</a></li>
              </ul>
            </div>
      

            {/* Others Column (106 px) */}
            <div>
              <h4
                className={`text-[16px] ${
                  compactLg ? 'lg:text-[15px] lg:mb-2 xl:text-[18px] xl:mb-3' : 'lg:text-[18px]'
                } font-medium text-navy-800 mb-3 font-heading`}
              >
                Others
              </h4>
              <ul
                className={`space-y-[8px] text-[14px] ${
                  compactLg ? 'lg:space-y-[5px] lg:text-[12.5px] xl:space-y-[8px] xl:text-[14px]' : ''
                } text-navy-500`}
              >
                                <li><a href="/faculty" onClick={(e) => handleLinkClick(e, '/fee-structure')} className="hover:text-navy-900 transition-colors">Fee Structure</a></li>
                <li><a href="/gallery" onClick={(e) => handleLinkClick(e, '/gallery')} className="hover:text-navy-900 transition-colors">Gallery</a></li>
                <li><a href="/feedback" onClick={(e) => handleLinkClick(e, '/feedback')} className="hover:text-navy-900 transition-colors">Feedbacks</a></li>
                <li><a href="/gallery" onClick={(e) => handleLinkClick(e, '/placements')} className="hover:text-navy-900 transition-colors">Placements</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Base Row (Figma 10:775: 1392 x 46 px) */}
        <div
          className={`pt-6 ${
            compactLg ? 'lg:pt-4 lg:text-[11.5px] xl:pt-6 xl:text-[12px]' : ''
          } border-t-1 border-[#F4F5F7] flex flex-col sm:flex-row items-center justify-between text-[12px] text-navy-500 gap-2`}
        >
          <p>© {new Date().getFullYear()} Lucknow City Private ITI. All Rights Reserved.</p>
          <a href="https://inviacreations.com" target="_blank" rel="noreferrer" className="font-medium text-navy-500 block cursor-pointer">
            Made by Invia Creations
          </a>
        </div>
      </div>
    </footer>
  );
};
