import React, { useEffect, useState } from "react";
import { NoticeItem } from "../types/notice";
import { fetchNotices } from "../services/noticeService";
import { navigateTo } from "../utils/navigation";

export const NoticeSection: React.FC = () => {
  const [notices, setNotices] = useState<NoticeItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setError(null);

    fetchNotices()
      .then((data) => {
        if (isMounted) {
          setNotices(data.slice(0, 4));
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError("सूचनाएं लोड करने में असमर्थ। कृपया पुनः प्रयास करें।");
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  return (
    <section id="notices" className=" bg-white">
      <div className="w-full">
        {/* Dark Navy Header Banner with Megaphone Icon (Figma 57:1101) */}
        <div className="bg-navy-900 py-[80px] px-[16px] lg:py-[64px] lg:px-[58px] xl:py-[72px] xl:px-[64px]  flex items-center text-white justify-center">
          <div className="w-full max-w-[1892px] flex ">
            <div className="w-[60px] lg:w-[38px] xl:w-[60px] flex-shrink-0">
              <img
                src="/assets/icons/notice.svg"
                alt=""
                className="w-full h-full"
              />
            </div>
            <div>
              <h2 className="font-medium ml-[16px] text-[36px] lg:text-[28px] xl:text-[44px] lg:font-semibold tracking-tight text-neutral-200 font-serat flex gap-2">
                Notices 
                <span className="hidden md:block">& Announcements</span>
              </h2>

            </div>
          </div>
        </div>

        {/* Notices Container */}
        <div className="py-[80px] px-[16px] lg:py-[44px] lg:px-[40px] xl:py-[100px] xl:px-[64px]">
          {isLoading ? (
            <div className="py-12 lg:py-8 xl:py-12 text-center text-navy-500 text-sm font-hindi">
              सूचनाएं लोड हो रही हैं... (Loading notices...)
            </div>
          ) : error ? (
            <div className="py-8 text-center">
              <p className="text-red-600 text-sm font-hindi">{error}</p>
              <button
                type="button"
                onClick={() => setRetryCount((c) => c + 1)}
                className="mt-3 inline-flex items-center justify-center px-4 py-2 bg-[#F2B418] hover:bg-[#D99A00] text-[#14171C] text-xs sm:text-sm font-semibold rounded-[8px] transition-colors cursor-pointer"
              >
                पुनः प्रयास करें (Retry)
              </button>
            </div>
          ) : notices.length === 0 ? (
            <div className="py-8 text-center text-navy-500 text-sm font-hindi">
              फिलहाल कोई नई सूचना उपलब्ध नहीं है। (No new notices available.)
            </div>
          ) : (
            <div className="">
              {notices.map((notice) => {
                const rawUrl =
                  notice.attachmentUrl || notice.downloadUrl || notice.href;
                const fileUrl = rawUrl && rawUrl !== "#" ? rawUrl : undefined;

                return (
                  <div
                    key={notice.id}
                    className="py-5 sm:py-6 lg:py-3.5 xl:py-6 flex items-start justify-between gap-4 sm:gap-6 group hover:bg-white/60 -mx-3 sm:-mx-4 px-3 sm:px-4 rounded-lg transition-colors"
                  >
                    {/* Left: Date & Time in 2 lines */}
                    <div className="flex-shrink-0 text-left max-md:pl-0 px-[12px] py-[8px] lg:px-[18px] lg:py-[4px] xl:px-[28px] xl:py-[8px] border-r-1 border-navy-200 h-full">
                      <span className="block text-[12px] sm:text-[14px] lg:text-[12.5px] xl:text-[14px] font-semibold text-navy-500">
                        {notice.date || "—"}
                      </span>
                      {notice.time && (
                        <span className="block text-[12px] sm:text-[14px] lg:text-[12px] xl:text-[14px] text-navy-500 font-medium">
                          {notice.time}
                        </span>
                      )}
                    </div>

                    {/* Center: Notice text */}
                    <div className="flex-grow">
                      <p className="text-xs sm:text-[14px] lg:text-[14.5px] xl:text-[18px] text-navy-800 font-hindi leading-relaxed">
                        {notice.title || notice.content || "—"}
                      </p>
                    </div>

                    {/* Right: Download Icon Link (only rendered when attachment exists) */}
                    {fileUrl && (
                      <div className="flex-shrink-0 pt-0.5">
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download={notice.attachmentLabel || true}
                          aria-label={`Download attachment${notice.attachmentLabel ? `: ${notice.attachmentLabel}` : ""}`}
                          title={
                            notice.attachmentLabel || "Download attachment"
                          }
                          className="text-navy-500 hover:text-navy-900 transition-colors inline-flex items-center justify-center"
                        >
                          <svg
                            className="w-6 h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                            />
                          </svg>
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* View More Button */}
          <div className="mt-8 lg:mt-5 xl:mt-8 text-center">
            <a
              href="/notice"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/notice");
              }}
              className="inline-flex items-center text-[13px] font-semibold text-yellow-700 hover:text-navy-900 transition-colors gap-1.5"
            >
              View More
              <div className="">
                <img
                  src="/assets/icons/btn-arrow-right.svg"
                  alt=""
                  className="w-full h-full"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
