import React, { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { tradesData } from '../data/trades';
import { homeResponsiveImages } from '../data/assets';
import { TradeItem } from '../types/trade';
import { navigateTo } from '../utils/navigation';

const ENGINEERING_TRADE_IDS = ['electrician', 'fitter', 'rac', 'diesel-mechanics'] as const;
const NON_ENGINEERING_TRADE_IDS = ['fashion-designing', 'copa'] as const;

const tradesById = new Map<string, TradeItem>(tradesData.map((trade) => [trade.id, trade]));

function pickTrades(ids: readonly string[]): TradeItem[] {
  return ids
    .map((id) => tradesById.get(id))
    .filter((trade): trade is TradeItem => Boolean(trade));
}

const engineeringTrades = pickTrades(ENGINEERING_TRADE_IDS);
const nonEngineeringTrades = pickTrades(NON_ENGINEERING_TRADE_IDS);

export const TradesPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Trades | New Lucknow City Private ITI';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>, href?: string) => {
    if (!href) return;
    e.preventDefault();
    navigateTo(href);
  };

  const renderTradeCard = (trade: TradeItem, eager = false) => {
    const media = homeResponsiveImages.trades[trade.id];
    const href = trade.link || '/trades';

    return (
      <a
        key={trade.id}
        href={href}
        onClick={(e) => handleCardClick(e, href)}
        className="bg-white text-navy-800 rounded-[16px] overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.05)] flex flex-col justify-between border border-[#DDE1E7] group hover:shadow-xl hover:border-[#F2B418]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B418] focus-visible:ring-offset-2 transition-all duration-200"
      >
        {/* Content Panel */}
        <div className="px-[18px] py-[20px] xl:px-[24px] xl:py-[22px] flex flex-col justify-between flex-grow">
          <div>
            <h3 className="text-[17px] lg:text-[16px] xl:text-[20px] font-medium text-navy-800 font-hindi leading-snug">
              {trade.titleHindi}
            </h3>
            <span className="block text-[12px] lg:text-[12px] xl:text-[13px] text-navy-500 mt-0.5 mb-2 xl:mb-3 font-sans">
              {trade.titleEnglish}
            </span>
            <p className="text-[13.5px] lg:text-[13px] xl:text-[15px] leading-[20px] xl:leading-[22px] text-navy-500 font-hindi line-clamp-3">
              {trade.description}
            </p>
          </div>
          <div className="mt-3.5 xl:mt-5 pt-1">
            <span className="inline-flex items-center text-[12.5px] xl:text-[13px] font-bold text-yellow-700 group-hover:text-navy-900 transition-colors gap-1.5">
              Learn More
              <img
                src="/assets/icons/btn-arrow-right.svg"
                alt=""
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>

        {/* Edge-attached Trade Image */}
        <div className="w-full h-[170px] sm:h-[180px] lg:h-[165px] xl:h-[180px] bg-slate-200 overflow-hidden relative">
          <picture className="block w-full h-full">
            {media?.webpSrcSet && (
              <source
                type="image/webp"
                srcSet={media.webpSrcSet}
                sizes="(max-width: 767px) 100vw, (max-width: 1359px) 45vw, 24vw"
              />
            )}
            <img
              src={media?.src || trade.image}
              srcSet={media?.srcSet}
              sizes="(max-width: 767px) 100vw, (max-width: 1359px) 45vw, 24vw"
              alt={media?.alt || `${trade.titleHindi} ${trade.titleEnglish}`}
              className={`w-full h-full object-cover ${media?.objectPosition || 'object-center'} group-hover:scale-105 transition-transform duration-300`}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              width={media?.width || 432}
              height={media?.height || 261}
            />
          </picture>
        </div>
      </a>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-navy-900 selection:bg-[#F2B418] selection:text-[#14171C]">
      {/* 1. Shared Site Header */}
      <Header compactLg />

      <main className="flex-grow bg-[#F4F5F7]">
        {/* 2. Page Heading Band with Gold Gradient Accent Line + Subtle Introduction */}
        <section className="w-full bg-white py-[48px] px-[16px] lg:bg-[#F4F5F7] lg:px-[58px] lg:py-[40px] xl:px-[64px] xl:py-[70px]">
          <div className="max-w-[1568px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 lg:gap-6 xl:gap-8">
              <h1 className="text-[28px] md:text-[38px] lg:text-[34px] xl:text-[48px] leading-[1.2] font-semibold text-navy-900 font-heading font-serat tracking-tight flex-shrink-0 m-0">
                Trades
              </h1>

              <div
                className="w-full max-w-[850px] h-[5px] sm:h-[6px] lg:h-[5px] xl:h-[7px] 2xl:h-[8px] rounded-full bg-gradient-to-r from-[#DDE1E7]/40 via-[#F2B418]/60 to-[#F2B418] flex-grow self-center"
                aria-hidden="true"
              />
            </div>

            <p className="mt-3 sm:mt-4 text-[14px] sm:text-[15px] lg:text-[15px] xl:text-[16px] text-navy-500 font-sans leading-relaxed max-w-[720px] m-0">
              Explore the engineering and non-engineering trades offered at New Lucknow City Private ITI.
            </p>
          </div>
        </section>

        {/* 3. Engineering Trade & Non-Engineering Trade Sections */}
        <div className="w-full px-[16px] lg:px-[58px] xl:px-[64px] pt-[36px] pb-[72px] lg:pt-[20px] lg:pb-[84px] xl:pt-[28px] xl:pb-[104px]">
          <div className="max-w-[1568px] mx-auto space-y-[56px] lg:space-y-[64px] xl:space-y-[80px]">
            {/* Category 1: Engineering Trade */}
            <section aria-labelledby="engineering-trade-heading">
              <div className="mb-6 sm:mb-7 xl:mb-9">
                <h2
                  id="engineering-trade-heading"
                  className="text-[22px] sm:text-[26px] lg:text-[26px] xl:text-[32px] font-semibold text-navy-900 font-serat tracking-tight m-0"
                >
                  Engineering Trade
                </h2>
                <div className="w-[72px] sm:w-[88px] h-[5px] bg-yellow-600 mt-2.5 rounded-full" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7 xl:gap-7">
                {engineeringTrades.map((trade, index) => renderTradeCard(trade, index < 4))}
              </div>
            </section>

            {/* Category 2: Non-Engineering Trade */}
            <section aria-labelledby="non-engineering-trade-heading">
              <div className="mb-6 sm:mb-7 xl:mb-9">
                <h2
                  id="non-engineering-trade-heading"
                  className="text-[22px] sm:text-[26px] lg:text-[26px] xl:text-[32px] font-semibold text-navy-900 font-serat tracking-tight m-0"
                >
                  Non-Engineering Trade
                </h2>
                <div className="w-[72px] sm:w-[88px] h-[5px] bg-yellow-600 mt-2.5 rounded-full" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-7 xl:gap-7">
                {nonEngineeringTrades.map((trade) => renderTradeCard(trade, false))}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* 4. Shared Institutional Footer */}
      <Footer compactLg />
    </div>
  );
};
