import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { recruitersData, RecruiterItem } from '../data/recruiters';

interface RecruiterCardProps {
  item: RecruiterItem;
  isClone?: boolean;
  isMobile?: boolean;
}

const RecruiterLogoRenderer: React.FC<{ item: RecruiterItem }> = ({ item }) => {
  if (item.logo) {
    return (
      <img
        src={item.logo}
        alt={`${item.name} logo`}
        className="max-w-full max-h-[76px] sm:max-h-[90px] lg:max-h-[68px] xl:max-h-[90px] w-auto h-auto object-contain mx-auto block"
        decoding="async"
      />
    );
  }


};

const RecruiterCard: React.FC<RecruiterCardProps> = ({ item, isClone = false, isMobile = false }) => {
  return (
    <div
      aria-hidden={isClone ? 'true' : undefined}
      title={`${item.name}${item.category ? ` • ${item.category}` : ''}`}
      tabIndex={isClone ? -1 : 0}
      className={`w-full ${
        isMobile ? 'h-[105px] sm:h-[115px]' : 'h-[110px] sm:h-[125px] lg:h-[94px] xl:h-[125px]'
      } flex items-center justify-center p-4 lg:p-3 xl:p-4 bg-white rounded-[12px] border border-[#DDE1E7] shadow-2xs hover:shadow-xs hover:border-[#F2B418] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B418] select-none group/card cursor-default`}
    >
      <div className="w-full flex items-center justify-center transform transition-transform duration-200 group-hover/card:scale-105">
        <RecruiterLogoRenderer item={item} />
      </div>
    </div>
  );
};

export const RecruitersSection: React.FC = () => {
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Detect mobile width (< 520px) to switch from 2 cols × 2 rows (4 logos) to 1 col × 2 rows (2 logos)
  useEffect(() => {
    const checkResponsive = () => {
      if (typeof window === 'undefined') return;
      const containerWidth = containerRef.current?.offsetWidth || window.innerWidth;
      // Below 500px, 2 columns cannot fit comfortably with proper padding and font size
      const mobileActive = containerWidth < 300 || window.innerWidth < 320;
      setIsMobile((prev) => {
        if (prev !== mobileActive) {
          // Reset index safely on breakpoint change
          setCurrentIndex(0);
          setIsTransitioning(false);
        }
        return mobileActive;
      });
    };

    // Check prefers-reduced-motion
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
      const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener('change', handleMotionChange);

      checkResponsive();
      window.addEventListener('resize', checkResponsive);
      return () => {
        window.removeEventListener('resize', checkResponsive);
        mediaQuery.removeEventListener('change', handleMotionChange);
      };
    }
  }, []);

  // Responsive grouping:
  // Desktop: 4 logos per group (2 columns × 2 rows)
  // Mobile: 2 logos per group (1 column × 2 rows)
  // Always exactly two visible rows!
  const groups: RecruiterItem[][] = useMemo(() => {
    const groupSize = isMobile ? 2 : 4;
    const result: RecruiterItem[][] = [];
    for (let i = 0; i < recruitersData.length; i += groupSize) {
      result.push(recruitersData.slice(i, i + groupSize));
    }
    return result;
  }, [isMobile]);

  const totalGroups = groups.length;

  // Extended array with Clone of Group 1 at the end for seamless infinite loop
  const displayGroups = useMemo(() => {
    if (groups.length === 0) return [];
    return [...groups, groups[0]];
  }, [groups]);

  // Transition handlers
  const handleNext = useCallback(() => {
    if (totalGroups <= 1) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, [totalGroups]);

  const handlePrev = useCallback(() => {
    if (totalGroups <= 1) return;
    if (currentIndex === 0) {
      // Instantly jump to clone position, then slide back to last real group
      setIsTransitioning(false);
      setCurrentIndex(totalGroups);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setCurrentIndex(totalGroups - 1);
        });
      });
    } else {
      setIsTransitioning(true);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex, totalGroups]);

  // When transition ends on the clone (index === totalGroups), snap back to index 0 with no animation
  const handleTransitionEnd = useCallback(() => {
    if (currentIndex >= totalGroups) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    }
  }, [currentIndex, totalGroups]);

  // Automatic progression timer (4000ms pause per group)
  useEffect(() => {
    if (isPaused || isHovered || isFocused || prefersReducedMotion || totalGroups <= 1) {
      return;
    }

    const interval = setInterval(() => {
      handleNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, isHovered, isFocused, prefersReducedMotion, totalGroups, handleNext]);

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartXRef.current - touchEndX;

    if (Math.abs(diffX) > 40) {
      if (diffX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const activeIndicatorIndex = currentIndex % totalGroups;

  return (
    <div
      id="recruiters"
      ref={containerRef}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className="w-full max-w-[551px] flex flex-col justify-start select-none"
    >
      {/* Header with active indicator (200px wide, #F2B418) and controls */}
      <div className="mb-[48px] lg:mb-6 xl:mb-[48px]">
        <div className="flex items-center justify-between">
          <h2 className="text-[36px] lg:text-[24px] xl:text-[32px] font-semibold text-navy-900 tracking-tight font-hindi leading-tight">
            हमारे भर्ती कर्ता
          </h2>

          {/* Navigation and Play/Pause controls */}
          <div className="flex  items-center gap-1.5" aria-label="Recruiter carousel controls">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous recruiter group"
              className="p-1 text-navy-500 hover:text-navy-900 hover:bg-slate-100 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B418] cursor-pointer"
              title="पिछला ग्रुप (Previous)"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next recruiter group"
              className="p-1 text-navy-500 hover:text-navy-900 hover:bg-slate-100 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B418] cursor-pointer"
              title="अगला ग्रुप (Next)"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume automatic recruiter carousel' : 'Pause automatic recruiter carousel'}
              aria-pressed={isPaused}
              className="p-1 text-navy-500 hover:text-navy-900 hover:bg-slate-100 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B418] cursor-pointer ml-0.5"
              title={isPaused ? 'चलाएं (Play)' : 'रोकें (Pause)'}
            >
              {isPaused ? (
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Active Indicator 200px wide */}
        <div className="w-[150px] lg:w-[140px] xl:w-[200px] h-[8px] lg:h-[7px] xl:h-[12px] bg-yellow-600 mt-[12px] lg:mt-[8px] xl:mt-[12px] rounded-full" />
        <p className="text-[16px] lg:text-[13px] xl:text-[16px] text-navy-500 font-hindi leading-relaxed mt-[12px] lg:mt-[10px] xl:mt-[12px] max-w-[551px]">
          हमारे संस्थान में उद्योग-केंद्रित, प्रमाणित और व्यावहारिक व्यवसायिक ट्रेड्स संचालित किए जाते हैं, जो छात्रों को कुशल और रोजगारोन्मुखी बनाते हैं।
        </p>
      </div>

      {/* Outer Carousel Viewport: clips overflow so only the active 2-row grid group is visible */}
      <div
        className="relative w-full overflow-hidden"
        role="region"
        aria-roledescription="carousel"
        aria-label="हमारे भर्ती कर्ता - Our Recruiters"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Animated Track: slides complete groups as single units */}
        <div
          onTransitionEnd={handleTransitionEnd}
          className="flex flex-nowrap items-stretch w-full"
          style={{
            transform: `translate3d(-${currentIndex * 100}%, 0, 0)`,
            transition: isTransitioning
              ? 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1)'
              : 'none',
            willChange: 'transform',
          }}
          aria-live="polite"
        >
          {displayGroups.map((group, groupIdx) => {
            const isClone = groupIdx === totalGroups;
            const groupKey = isClone ? `clone-group-${groupIdx}` : `group-${groupIdx}`;

            return (
              <div
                key={groupKey}
                className="w-full flex-shrink-0"
                style={{ width: '100%', maxWidth: '100%' }}
                aria-hidden={isClone ? 'true' : undefined}
                aria-label={`Group ${groupIdx % totalGroups + 1} of ${totalGroups}`}
              >
                {/* 
                  EXACT TWO ROWS AT ALL TIMES:
                  - Desktop: 2 columns × 2 rows = exactly 4 visible logo tiles.
                  - Mobile: 1 column × 2 rows = exactly 2 visible logo tiles.
                  - Both rows belong to the same group and animate together.
                  - No fifth logo partially visible.
                */}
                <div
                  className={`grid ${
                    isMobile ? 'grid-cols-1 gap-3.5 sm:gap-4' : 'grid-cols-2 gap-4 sm:gap-5 lg:gap-3.5 xl:gap-5'
                  } w-full`}
                >
                  {group.map((item) => (
                    <RecruiterCard
                      key={item.id}
                      item={item}
                      isClone={isClone}
                      isMobile={isMobile}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination Dot Indicators (shows active group & allows direct jumping) */}
      {totalGroups > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-5 lg:mt-3.5 xl:mt-5" aria-label="Recruiter groups pagination">
          {groups.map((_, idx) => (
            <button
              key={`dot-${idx}`}
              type="button"
              onClick={() => {
                setIsTransitioning(true);
                setCurrentIndex(idx);
              }}
              aria-label={`Go to group ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B418] ${
                activeIndicatorIndex === idx
                  ? 'w-6 bg-[#F2B418]'
                  : 'w-2 bg-[#DDE1E7] hover:bg-[#CBD5E1]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
