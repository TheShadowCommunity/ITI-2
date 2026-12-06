import React, { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface GalleryImageItem {
  webp: string;
  jpg: string;
  smWebp?: string;
  smJpg?: string;
  alt: string;
  width: number;
  height: number;
  variant: 'tall' | 'short';
  objectPosition?: string;
  eager?: boolean;
  highPriority?: boolean;
}

interface GalleryColumn {
  id: string;
  items: [GalleryImageItem, GalleryImageItem];
}

interface GalleryBlock {
  id: string;
  columns: [GalleryColumn, GalleryColumn, GalleryColumn, GalleryColumn];
}

const RESPONSIVE_SIZES = '(max-width: 767px) 46vw, (max-width: 1023px) 23vw, 330px';

const GALLERY_BLOCKS: GalleryBlock[] = [
  {
    id: 'block-1',
    columns: [
      {
        id: 'b1-col1',
        items: [
          {
            webp: '/images/home/gallery-8-campus-duo.webp',
            jpg: '/images/home/gallery-8-campus-duo.jpg',
            smWebp: '/images/home/gallery-8-campus-duo-sm.webp',
            smJpg: '/images/home/gallery-8-campus-duo-sm.jpg',
            alt: 'Institute faculty and distinguished guest photographed inside the New Lucknow City Private ITI office',
            width: 324,
            height: 619,
            variant: 'tall',
            objectPosition: 'object-top',
            eager: true,
            highPriority: true,
          },
          {
            webp: '/images/home/gallery-2-gate-group.webp',
            jpg: '/images/home/gallery-2-gate-group.jpg',
            smWebp: '/images/home/gallery-2-gate-group-sm.webp',
            smJpg: '/images/home/gallery-2-gate-group-sm.jpg',
            alt: 'Faculty and staff members standing outside the main gate beneath the New Lucknow City Private ITI signboard',
            width: 324,
            height: 295,
            variant: 'short',
            objectPosition: 'object-[center_35%]',
          },
        ],
      },
      {
        id: 'b1-col2',
        items: [
          {
            webp: '/images/gallery/gal-office-group.webp',
            jpg: '/images/gallery/gal-office-group.jpg',
            alt: 'Institute faculty, staff, and visitors gathered in the corridor near the Department of Fitter notice board',
            width: 320,
            height: 291,
            variant: 'short',
            objectPosition: 'object-center',
            eager: true,
            highPriority: true,
          },
          {
            webp: '/images/gallery/gal-green-bouquet.webp',
            jpg: '/images/gallery/gal-green-bouquet.jpg',
            alt: 'Faculty member presenting a welcome floral bouquet to a guest dignitary at the campus',
            width: 320,
            height: 615,
            variant: 'tall',
            objectPosition: 'object-top',
          },
        ],
      },
      {
        id: 'b1-col3',
        items: [
          {
            webp: '/images/gallery/gal-classroom-tall.webp',
            jpg: '/images/gallery/gal-classroom-tall.jpg',
            alt: 'ITI trainees seated at wooden desks writing their technical assessment inside the lecture hall',
            width: 320,
            height: 615,
            variant: 'tall',
            objectPosition: 'object-[center_65%]',
            eager: true,
          },
          {
            webp: '/images/gallery/gal-lecture-row.webp',
            jpg: '/images/gallery/gal-lecture-row.jpg',
            alt: 'Students attending an interactive workshop theory session with electrical training boards mounted along the wall',
            width: 320,
            height: 291,
            variant: 'short',
            objectPosition: 'object-center',
          },
        ],
      },
      {
        id: 'b1-col4',
        items: [
          {
            webp: '/images/about/about-principal-ceremony.webp',
            jpg: '/images/about/about-principal-ceremony.jpg',
            alt: 'Principal and dignitaries lighting the ceremonial lamp during the DigiShakti campus event',
            width: 668,
            height: 374,
            variant: 'short',
            objectPosition: 'object-[center_25%]',
            eager: true,
          },
          {
            webp: '/images/gallery/gal-fitter-sawing.webp',
            jpg: '/images/gallery/gal-fitter-sawing.jpg',
            alt: 'Fitter trade trainee practicing precision metal cutting with a hacksaw at the workshop workbench',
            width: 320,
            height: 615,
            variant: 'tall',
            objectPosition: 'object-[center_45%]',
          },
        ],
      },
    ],
  },
  {
    id: 'block-2',
    columns: [
      {
        id: 'b2-col1',
        items: [
          {
            webp: '/images/home/gallery-1-flag.webp',
            jpg: '/images/home/gallery-1-flag.jpg',
            smWebp: '/images/home/gallery-1-flag-sm.webp',
            smJpg: '/images/home/gallery-1-flag-sm.jpg',
            alt: 'Dignitary hoisting the Indian national flag during a patriotic celebration at the institute',
            width: 324,
            height: 619,
            variant: 'tall',
            objectPosition: 'object-[center_20%]',
          },
          {
            webp: '/images/gallery/gal-lathe-demo.webp',
            jpg: '/images/gallery/gal-lathe-demo.jpg',
            alt: 'Workshop instructor demonstrating metalworking lathe machine operations to ITI trainees',
            width: 320,
            height: 291,
            variant: 'short',
            objectPosition: 'object-center',
          },
        ],
      },
      {
        id: 'b2-col2',
        items: [
          {
            webp: '/images/gallery/gal-classroom-wide.webp',
            jpg: '/images/gallery/gal-classroom-wide.jpg',
            alt: 'Wide classroom view of New Lucknow City Private ITI students writing their examination',
            width: 320,
            height: 291,
            variant: 'short',
            objectPosition: 'object-[center_60%]',
          },
          {
            webp: '/images/gallery/gal-workshop-trio.webp',
            jpg: '/images/gallery/gal-workshop-trio.jpg',
            alt: 'Three ITI trainees collaborating on hands-on bench fitting practical exercises in the trade workshop',
            width: 320,
            height: 615,
            variant: 'tall',
            objectPosition: 'object-[center_55%]',
          },
        ],
      },
      {
        id: 'b2-col3',
        items: [
          {
            webp: '/images/home/gallery-5-bouquet.webp',
            jpg: '/images/home/gallery-5-bouquet.jpg',
            smWebp: '/images/home/gallery-5-bouquet-sm.webp',
            smJpg: '/images/home/gallery-5-bouquet-sm.jpg',
            alt: 'Faculty member and guest holding a red floral bouquet during an institute felicitation ceremony',
            width: 324,
            height: 619,
            variant: 'tall',
            objectPosition: 'object-top',
          },
          {
            webp: '/images/gallery/gal-office-group.webp',
            jpg: '/images/gallery/gal-office-group.jpg',
            alt: 'Institute staff and faculty group photo outside the Fitter department office',
            width: 320,
            height: 291,
            variant: 'short',
            objectPosition: 'object-center',
          },
        ],
      },
      {
        id: 'b2-col4',
        items: [
          {
            webp: '/images/gallery/gal-wiring-kit.webp',
            jpg: '/images/gallery/gal-wiring-kit.jpg',
            alt: 'Electrician trade students standing beside the practical Wiring Training Kit board in the lab',
            width: 320,
            height: 291,
            variant: 'short',
            objectPosition: 'object-top',
          },
          {
            webp: '/images/gallery/gal-digishakti-tall.webp',
            jpg: '/images/gallery/gal-digishakti-tall.jpg',
            alt: 'Dignitaries seated at the dais with floral bouquets in front of the DigiShakti tablet distribution banner',
            width: 318,
            height: 607,
            variant: 'tall',
            objectPosition: 'object-[center_35%]',
          },
        ],
      },
    ],
  },
];

const GalleryCard: React.FC<{ item: GalleryImageItem }> = ({ item }) => {
  const aspectClasses =
    item.variant === 'tall'
      ? 'aspect-[330/626] lg:aspect-auto lg:h-[340px] xl:h-auto xl:aspect-[330/626]'
      : 'aspect-[330/301] lg:aspect-auto lg:h-[164px] xl:h-auto xl:aspect-[330/301]';

  const webpSrcSet = item.smWebp
    ? `${item.smWebp} 220w, ${item.webp} ${item.width}w`
    : item.webp;
  const jpgSrcSet = item.smJpg
    ? `${item.smJpg} 220w, ${item.jpg} ${item.width}w`
    : undefined;

  return (
    <div
      className={`w-full ${aspectClasses} rounded-[12px] sm:rounded-[14px] lg:rounded-[16px] overflow-hidden bg-slate-200 border border-[#DDE1E7]/60 shadow-xs group`}
    >
      <picture className="block w-full h-full">
        <source
          type="image/webp"
          srcSet={webpSrcSet}
          sizes={item.smWebp ? RESPONSIVE_SIZES : undefined}
        />
        <img
          src={item.jpg}
          srcSet={jpgSrcSet}
          sizes={jpgSrcSet ? RESPONSIVE_SIZES : undefined}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading={item.eager ? 'eager' : 'lazy'}
          fetchPriority={item.highPriority ? 'high' : undefined}
          decoding="async"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${item.objectPosition ?? 'object-center'} transition-transform duration-500 group-hover:scale-105`}
        />
      </picture>
    </div>
  );
};

export const GalleryPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Gallery | New Lucknow City Private ITI';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-navy-900 selection:bg-[#F2B418] selection:text-[#14171C]">
      {/* 1. Global Navigation Header */}
      <Header compactLg />

      <main className="flex-grow pb-14 sm:pb-16 lg:pb-12 xl:pb-24">
        {/* 2. Page Title Band with Gold Gradient Accent Line */}
        <section className="w-full pt-6 pb-6 sm:pt-8 sm:pb-8 lg:pt-6 lg:pb-5 xl:pt-10 xl:pb-10">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-10 2xl:px-0">
            <div className="flex items-center gap-4 sm:gap-6 lg:gap-6 xl:gap-8">
              <h1 className="text-[32px] sm:text-[40px] lg:text-[34px] xl:text-[48px] 2xl:text-[52px] leading-tight font-bold text-navy-900 font-heading tracking-tight m-0 flex-shrink-0">
                Gallery
              </h1>
              {/* Active Accent Gradient Line stretching to the right */}
              <div
                className="w-full max-w-[280px] sm:max-w-[500px] lg:max-w-[850px] h-[5px] sm:h-[6px] lg:h-[5px] xl:h-[7px] rounded-full bg-gradient-to-r from-[#F2B418]/10 via-[#F2B418]/60 to-[#F2B418] flex-grow self-center"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. RESPONSIVE GALLERY MOSAIC (2 Staggered Blocks, 16 Campus Images)
            Mobile: 2 staggered columns | Tablet/Laptop/Desktop: 4 staggered columns
            ========================================================================= */}
        <section className="w-full" aria-label="Campus photo gallery">
          <div className="max-w-[1392px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-10 2xl:px-0 flex flex-col gap-3 sm:gap-4 md:gap-4 lg:gap-4 xl:gap-6">
            {GALLERY_BLOCKS.map((block) => (
              <div
                key={block.id}
                className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-4 lg:gap-4 xl:gap-6 w-full"
              >
                {block.columns.map((column) => (
                  <div
                    key={column.id}
                    className="flex flex-col gap-3 sm:gap-4 md:gap-4 lg:gap-4 xl:gap-6 w-full"
                  >
                    {column.items.map((item, idx) => (
                      <GalleryCard key={`${column.id}-${idx}`} item={item} />
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 5. Institutional Footer */}
      <Footer compactLg />
    </div>
  );
};
