import React from 'react';
import { GuestLectureItem } from '../types/guest-lecture';

interface GuestLectureCardProps {
  lecture: GuestLectureItem;
  type?: string;
  eager?: boolean;
}

const OBJECT_POSITION_CLASS: Record<string, string> = {
  'object-center': 'object-center',
  'object-top': 'object-top',
  'object-[center_35%]': 'object-[center_35%]',
  'object-[center_40%]': 'object-[center_40%]',
};

export const GuestLectureCard: React.FC<GuestLectureCardProps> = ({ lecture, type, eager }) => {
  const objectPositionClass =
    (lecture.imageObjectPosition && OBJECT_POSITION_CLASS[lecture.imageObjectPosition]) ||
    'object-center';

  return (
    <article className=" w-full flex flex-col md:flex-row items-stretch gap-4 sm:gap-5 lg:gap-3.5 xl:gap-[20px] bg-transparent">
      {/* 1. Visual / Media Panel: responsive width & content-driven height, expanding to 270x550 on wide desktop */}
      <div className="w-full md:w-[220px] lg:w-[170px] xl:w-[230px] 2xl:w-[270px] aspect-[16/9] md:aspect-auto md:self-stretch 2xl:min-h-[550px] rounded-[16px] overflow-hidden relative flex-shrink-0 bg-[#F4F5F7] border border-[#DDE1E7] shadow-2xs">
        <picture className="block w-full h-full">
          {lecture.imageWebp && <source type="image/webp" srcSet={lecture.imageWebp} />}
          <img
            src={lecture.image}
            alt={lecture.imageAlt || lecture.title}
            className={`w-full h-full object-cover ${objectPositionClass}`}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            decoding="async"
            referrerPolicy="no-referrer"
            width={lecture.imageWidth ?? 270}
            height={lecture.imageHeight ?? 550}
          />
        </picture>
        {/* Exact bottom dark gradient overlay per Figma spec (~80% opacity near bottom) */}
        {!lecture.hasBakedOverlay && (
          <div 
            className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 pointer-events-none rounded-[16px]"
            aria-hidden="true" 
          />
        )}
      </div>

      {/* 2. Information Panel */}
      <div className="flex-1 flex flex-col justify-start min-w-0">
        {/* Lecture Meta / Duration */}
       {type!=="facilities" && ( <p className="text-[12px] sm:text-[14px] lg:text-[12px] xl:text-[14px] leading-[18px] sm:leading-[20px] lg:leading-[17px] xl:leading-[22px] tracking-[0.21px] text-[#708E91] font-normal mb-1 font-heading">
          {lecture.duration}
        </p>)}

        {/* Lecture Title: scales cleanly to prevent oversized text on 1265px laptops */}
        <h2 className="text-[20px] sm:text-[22px] md:text-[24px] lg:text-[21px] xl:text-[32px] leading-[26px] sm:leading-[28px] md:leading-[40px] lg:leading-[27px] xl:leading-[40px] font-semibold text-navy-900 font-heading tracking-tight mb-3 lg:mb-2 xl:mb-3">
          {lecture.title}
        </h2>

        {/* Speaker Row (38x38 px circular icon, 12px gap) */}
        {(type !== "event" && type!="facilities") && (
          <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-2 xl:gap-3 mb-2.5 sm:mb-3 lg:mb-2 xl:mb-3">
            <div className="w-[34px] h-[34px] lg:w-[30px] lg:h-[30px] xl:w-[38px] xl:h-[38px] rounded-full overflow-hidden bg-[#DDE1E7] border border-[#AEB8C6] flex-shrink-0 flex items-center justify-center">
              {lecture.speaker.avatar ? (
                <img
                  src={lecture.speaker.avatar}
                  alt={lecture.speaker.name}
                className="w-full h-full object-cover"
                loading="lazy"
                width={38}
                height={38}
              />
            ) : (
              <svg className="w-5 h-5 text-navy-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          <div className="flex flex-col justify-center leading-tight min-w-0">
            <span className="text-[14px] sm:text-[15px] lg:text-[13px] xl:text-[16px] leading-[20px] lg:leading-[18px] xl:leading-[22px] font-medium tracking-[0.2px] text-navy-500 font-heading truncate">
              {lecture.speaker.name}
            </span>
            <span className="text-[11px] sm:text-[12px] lg:text-[11px] xl:text-[12px] leading-[16px] sm:leading-[18px] lg:leading-[15px] xl:leading-[20px] font-normal tracking-[0.21px] text-navy-500 font-heading truncate">
              {lecture.speaker.designation}
            </span>
          </div>
        </div>)}

        {/* Small Active Indicator Rule (120px wide, #F2B418) */}
        <div 
          className="w-[90px] lg:w-[75px] xl:w-[120px] h-[3px] xl:h-[4px] bg-[#F2B418] rounded-full mb-3 lg:mb-2 xl:mb-4" 
          aria-hidden="true" 
        />

        {/* Data-mapped Topic Points List */}
        <ul className="space-y-1 lg:space-y-0.5 xl:space-y-1.5 list-none p-0 m-0" aria-label="Lecture key topics">
          {lecture.topics.map((topic, index) => (
            <li 
              key={index} 
              className="flex items-start gap-2.5 sm:gap-3 lg:gap-2 xl:gap-3 py-1 sm:py-1.5 lg:py-0.5 xl:py-1.5 pr-1 xl:pr-4"
            >
              {/* 20x20 double chevron icon inside 24px column */}
              <div className="w-5 h-5 xl:w-6 xl:h-5 flex-shrink-0 flex items-center justify-center text-[#F2B418] pt-0.5">
                <svg
                  className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-[#F2B418]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="13 17 18 12 13 7" />
                  <polyline points="6 17 11 12 6 7" />
                </svg>
              </div>

              {/* Topic Copy */}
              <p className="text-[13px] sm:text-[14px] lg:text-[13px] xl:text-[16px] leading-[19px] sm:leading-[21px] lg:leading-[18.5px] xl:leading-[21px] 2xl:leading-[22px] tracking-[0.1px] text-navy-500 font-normal font-heading m-0 flex-1">
                {topic}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};
