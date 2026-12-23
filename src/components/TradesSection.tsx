import React from 'react';
import { tradesData } from '../data/trades';
import { homeResponsiveImages } from '../data/assets';

export const TradesSection: React.FC = () => {
  return (
    <section id="trades" className="py-[80px] px-[16px] lg:py-[80px] lg:px-[58px] xl:py-[100px] xl:px-[64px] bg-navy-900 2xl:flex 2xl:justify-center">
      <div className="w-full max-w-[1892px] ">
        {/* Section Heading with Active Indicator */}
             <div className="mb-[48px] lg:mb-8 xl:mb-[72px]">
          <h2 className="text-[34px] lg:text-[28px] xl:text-[48px] font-medium font-serat text-neutral-200 tracking-tight">
             व्यवसायिक पाठ्यक्रम (Trades)
          </h2>
          <div className="w-[150px] h-[8px] lg:w-[140px] lg:h-[7px] xl:w-[200px] xl:h-[12px] bg-yellow-600 mt-[12px] lg:mt-[8px] xl:mt-[12px] rounded-full" />
        </div>
       

        {/* ===================== DESKTOP 3x2 GRID (Hidden on mobile) ===================== */}
        <div className="hidden lg:grid grid-cols-3 lg:gap-[32px] xl:gap-[40px]">
          {tradesData.map((trade) => (
            <div
              key={trade.id}
              className="bg-white text-navy-800 rounded-[16px]  overflow-hidden shadow-md flex flex-col justify-between border border-white/10 group hover:shadow-xl transition-all duration-200"
            >
              {/* Content Panel */}
              <div className="px-[16px] py-[18px] xl:px-[24px] xl:py-[20px] flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-[15.5px] xl:text-[20px] font-medium text-navy-800 font-hindi leading-snug">
                    {trade.titleHindi}
                  </h3>
                  <span className="block text-[11.5px] xl:text-[13px] text-navy-500 mb-1.5 xl:mb-3 font-sans">
                    {trade.titleEnglish}
                  </span>
                  <p className="text-[12px] lg:text-[12.5px] xl:text-[16px] leading-[18px] xl:leading-[22px] text-navy-500 font-hindi line-clamp-3">
                    {trade.description}
                  </p>
                </div>
                <div className="mt-2.5 xl:mt-5 pt-1">
                  <a
                    href={trade.link}
                    className="inline-flex items-center text-[12px] xl:text-[13px] font-bold text-yellow-700 gap-1"
                  >
                    Learn More 
                    <div className="">
                      <img src="/assets/icons/btn-arrow-right.svg" alt="" className="w-full h-full" />
                    </div>
                  </a>
                </div>
              </div>

              {/* Edge-attached image at bottom */}
              <div className="w-full h-[126px] xl:h-[180px] bg-slate-200 overflow-hidden relative">
                {(() => {
                  const media = homeResponsiveImages.trades[trade.id];
                  return (
                    <picture className="block w-full h-full">
                      {media?.webpSrcSet && (
                        <source type="image/webp" srcSet={media.webpSrcSet} sizes={media.sizes} />
                      )}
                      <img
                        src={media?.src || trade.image}
                        srcSet={media?.srcSet}
                        sizes={media?.sizes}
                        alt={media?.alt || `${trade.titleHindi} ${trade.titleEnglish}`}
                        className={`w-full h-full object-cover ${media?.objectPosition || 'object-center'} group-hover:scale-105 transition-transform duration-300`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        width={400}
                        height={180}
                      />
                    </picture>
                  );
                })()}
              </div>
            </div>
          ))}
        </div>

        {/* ===================== MOBILE HORIZONTAL CARDS (398 x 176 px, 40px gap, alternating image) ===================== */}
        <div className="flex lg:hidden flex-col gap-[40px] w-full max-w-[398px] mx-auto">
          {tradesData.map((trade, idx) => {
            const isImageLeft = idx % 2 === 0;

            return (
              <div
                key={`mob-${trade.id}`}
                className="w-full h-[176px] bg-white text-navy-800 rounded-[16px] overflow-hidden shadow-sm flex items-stretch border border-white/10"
              >
                {/* When Image is on Left */}
                {isImageLeft && (
                  <div className="w-[161px] h-[176px] flex-shrink-0 bg-slate-200 overflow-hidden relative ">
                    {(() => {
                      const media = homeResponsiveImages.trades[trade.id];
                      return (
                        <picture className="block w-full h-full">
                          {media?.webpSrcSet && (
                            <source type="image/webp" srcSet={media.webpSrcSet} sizes={media.sizes} />
                          )}
                          <img
                            src={media?.src || trade.image}
                            srcSet={media?.srcSet}
                            sizes={media?.sizes}
                            alt={media?.alt || `${trade.titleHindi} ${trade.titleEnglish}`}
                            className={`w-full h-full object-cover ${media?.objectPosition || 'object-center'}`}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            width={161}
                            height={176}
                          />
                        </picture>
                      );
                    })()}
                  </div>
                )}

                {/* Content Panel: 237 x 176 px */}
                <div className="w-[237px] h-[176px] p-4 flex flex-col justify-between flex-grow overflow-auto ">
                  <div>
                    <h3 className="text-[18px] font-medium text-navy-800 font-hindi leading-snug truncate">
                      {trade.titleHindi}
                    </h3>
                    <span className="block text-[12px]  text-navy-500 mb-1 font-sans truncate">
                      {trade.titleEnglish}
                    </span>
                    <p className="text-[14px] leading-[17px] text-navy-500 font-hindi line-clamp-2">
                      {trade.description}
                    </p>
                  </div>
                  <div>
                    <a
                      href={trade.link}
                      className="inline-flex items-center text-[14px] font-medium text-yellow-700 gap-1"
                    >
                      Learn More 
                        <div className="">
                      <img src="/assets/icons/btn-arrow-right.svg" alt="" className="w-full h-full" />
                    </div>
                    </a>
                  </div>
                </div>

                {/* When Image is on Right */}
                {!isImageLeft && (
                  <div className="w-[161px] h-[176px] flex-shrink-0 bg-slate-200 overflow-hidden relative">
                    {(() => {
                      const media = homeResponsiveImages.trades[trade.id];
                      return (
                        <picture className="block w-full h-full">
                          {media?.webpSrcSet && (
                            <source type="image/webp" srcSet={media.webpSrcSet} sizes={media.sizes} />
                          )}
                          <img
                            src={media?.src || trade.image}
                            srcSet={media?.srcSet}
                            sizes={media?.sizes}
                            alt={media?.alt || `${trade.titleHindi} ${trade.titleEnglish}`}
                            className={`w-full h-full object-cover ${media?.objectPosition || 'object-center'}`}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            width={161}
                            height={176}
                          />
                        </picture>
                      );
                    })()}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
