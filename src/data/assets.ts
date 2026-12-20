/**
 * @file Centralized Image Assets Registry
 *
 * Provides both flat `siteImages` string paths (for backward-compatible consumers)
 * and `homeResponsiveImages` metadata (WebP + JPEG fallback, responsive srcSet/sizes,
 * intrinsic dimensions, descriptive alt text, and focal positions) for homepage sections.
 */

export const DEFAULT_PLACEHOLDER = '/images/placeholder.svg';

export interface ResponsiveImageAsset {
  src: string;
  webp: string;
  srcSet?: string;
  webpSrcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
  objectPosition?: string;
}

export const homeResponsiveImages = {
  heroCampus: {
    src: '/images/home/hero-campus.jpg',
    webp: '/images/home/hero-campus.webp',
    srcSet: '/images/home/hero-campus-sm.jpg 640w, /images/home/hero-campus.jpg 1280w',
    webpSrcSet: '/images/home/hero-campus-sm.webp 640w, /images/home/hero-campus.webp 1280w',
    sizes: '(max-width: 639px) 100vw, 1280px',
    width: 1280,
    height: 721,
    alt: 'Lucknow City Private ITI main entrance and signboard at Para Road, Rajajipuram, Lucknow',
    objectPosition: 'object-center',
  } as ResponsiveImageAsset,

  aboutCampus: {
    src: '/images/home/about-campus.jpg',
    webp: '/images/home/about-campus.webp',
    width: 352,
    height: 388,
    alt: 'New Lucknow City Private ITI Institute Main Entrance and Signboard',
    objectPosition: 'object-[center_20%]',
  } as ResponsiveImageAsset,

  trades: {
    electrician: {
      src: '/images/home/trade-electrician.jpg',
      webp: '/images/home/trade-electrician.webp',
      srcSet: '/images/home/trade-electrician-sm.jpg 320w, /images/home/trade-electrician.jpg 636w',
      webpSrcSet: '/images/home/trade-electrician-sm.webp 320w, /images/home/trade-electrician.webp 636w',
      sizes: '(max-width: 1023px) 161px, (min-width: 1520px) 438px, 31vw',
      width: 636,
      height: 290,
      alt: 'इलेक्ट्रीशियन (Electrician) — Electrical distribution panels and wiring conduits',
      objectPosition: 'object-center',
    },
    fitter: {
      src: '/images/home/trade-fitter.jpg',
      webp: '/images/home/trade-fitter.webp',
      srcSet: '/images/home/trade-fitter-sm.jpg 260w, /images/home/trade-fitter.jpg 432w',
      webpSrcSet: '/images/home/trade-fitter-sm.webp 260w, /images/home/trade-fitter.webp 432w',
      sizes: '(max-width: 1023px) 161px, (min-width: 1520px) 438px, 31vw',
      width: 432,
      height: 261,
      alt: 'फिटर (Fitter) — Technician performing precision fitting and electrical panel work',
      objectPosition: 'object-center',
    },
    'fashion-designing': {
      src: '/images/home/trade-sewing-fashion.jpg',
      webp: '/images/home/trade-sewing-fashion.webp',
      srcSet: '/images/home/trade-sewing-fashion-sm.jpg 260w, /images/home/trade-sewing-fashion.jpg 432w',
      webpSrcSet: '/images/home/trade-sewing-fashion-sm.webp 260w, /images/home/trade-sewing-fashion.webp 432w',
      sizes: '(max-width: 1023px) 161px, (min-width: 1520px) 438px, 31vw',
      width: 432,
      height: 261,
      alt: 'सिलाई / फैशन डिज़ाइनिंग (Sewing / Fashion Designing) — Hands operating a sewing machine',
      objectPosition: 'object-center',
    },
    'diesel-mechanics': {
      src: '/images/home/trade-diesel-mechanic.jpg',
      webp: '/images/home/trade-diesel-mechanic.webp',
      srcSet: '/images/home/trade-diesel-mechanic-sm.jpg 260w, /images/home/trade-diesel-mechanic.jpg 432w',
      webpSrcSet: '/images/home/trade-diesel-mechanic-sm.webp 260w, /images/home/trade-diesel-mechanic.webp 432w',
      sizes: '(max-width: 1023px) 161px, (min-width: 1520px) 438px, 31vw',
      width: 432,
      height: 261,
      alt: 'डीजल मैकेनिक (Diesel Mechanics) — Close-up of industrial diesel engine assembly',
      objectPosition: 'object-center',
    },
    copa: {
      src: '/images/home/trade-copa.jpg',
      webp: '/images/home/trade-copa.webp',
      srcSet: '/images/home/trade-copa-sm.jpg 260w, /images/home/trade-copa.jpg 432w',
      webpSrcSet: '/images/home/trade-copa-sm.webp 260w, /images/home/trade-copa.webp 432w',
      sizes: '(max-width: 1023px) 161px, (min-width: 1520px) 438px, 31vw',
      width: 432,
      height: 261,
      alt: 'कोपा (COPA) — Computer Operator and Programming Assistant training lab',
      objectPosition: 'object-center',
    },
    rac: {
      src: '/images/home/trade-rac.jpg',
      webp: '/images/home/trade-rac.webp',
      srcSet: '/images/home/trade-rac-sm.jpg 260w, /images/home/trade-rac.jpg 432w',
      webpSrcSet: '/images/home/trade-rac-sm.webp 260w, /images/home/trade-rac.webp 432w',
      sizes: '(max-width: 1023px) 161px, (min-width: 1520px) 438px, 31vw',
      width: 432,
      height: 261,
      alt: 'आरएसी (RAC) — Refrigeration and Air Conditioning industrial condenser units',
      objectPosition: 'object-center',
    },
  } as Record<string, ResponsiveImageAsset>,

  mapLocation: {
    src: '/images/home/contact-map.jpg',
    webp: '/images/home/contact-map.webp',
    srcSet: '/images/home/contact-map-sm.jpg 360w, /images/home/contact-map.jpg 515w',
    webpSrcSet: '/images/home/contact-map-sm.webp 360w, /images/home/contact-map.webp 515w',
    sizes: '(max-width: 1023px) 398px, 519px',
    width: 515,
    height: 641,
    alt: 'New Lucknow City Private ITI Campus Location Map',
    objectPosition: 'object-center',
  } as ResponsiveImageAsset,

  gallery: [
    {
      src: '/images/home/gallery-1-flag.jpg',
      webp: '/images/home/gallery-1-flag.webp',
      srcSet: '/images/home/gallery-1-flag-sm.jpg 220w, /images/home/gallery-1-flag.jpg 324w',
      webpSrcSet: '/images/home/gallery-1-flag-sm.webp 220w, /images/home/gallery-1-flag.webp 324w',
      sizes: '(max-width: 1023px) 190px, (min-width: 1520px) 330px, 24vw',
      width: 324,
      height: 619,
      alt: 'National flag hoisting ceremony at New Lucknow City Private ITI',
      objectPosition: 'object-[center_35%] lg:object-center',
    },
    {
      src: '/images/home/gallery-2-gate-group.jpg',
      webp: '/images/home/gallery-2-gate-group.webp',
      srcSet: '/images/home/gallery-2-gate-group-sm.jpg 220w, /images/home/gallery-2-gate-group.jpg 324w',
      webpSrcSet: '/images/home/gallery-2-gate-group-sm.webp 220w, /images/home/gallery-2-gate-group.webp 324w',
      sizes: '(max-width: 1023px) 190px, (min-width: 1520px) 330px, 24vw',
      width: 324,
      height: 295,
      alt: 'Faculty and dignitaries outside Lucknow City Private ITI entrance gate',
      objectPosition: 'object-[center_25%]',
    },
    {
      src: '/images/home/gallery-3-classroom.jpg',
      webp: '/images/home/gallery-3-classroom.webp',
      srcSet: '/images/home/gallery-3-classroom-sm.jpg 220w, /images/home/gallery-3-classroom.jpg 324w',
      webpSrcSet: '/images/home/gallery-3-classroom-sm.webp 220w, /images/home/gallery-3-classroom.webp 324w',
      sizes: '(max-width: 1023px) 190px, (min-width: 1520px) 330px, 24vw',
      width: 324,
      height: 295,
      alt: 'Students attending theory session in ITI classroom',
      objectPosition: 'object-center',
    },
    {
      src: '/images/home/gallery-4-lecture.jpg',
      webp: '/images/home/gallery-4-lecture.webp',
      srcSet: '/images/home/gallery-4-lecture-sm.jpg 220w, /images/home/gallery-4-lecture.jpg 324w',
      webpSrcSet: '/images/home/gallery-4-lecture-sm.webp 220w, /images/home/gallery-4-lecture.webp 324w',
      sizes: '(max-width: 1023px) 190px, (min-width: 1520px) 330px, 24vw',
      width: 324,
      height: 619,
      alt: 'Students seated in the Fitter Workshop classroom',
      objectPosition: 'object-[center_35%] lg:object-center',
    },
    {
      src: '/images/home/gallery-5-bouquet.jpg',
      webp: '/images/home/gallery-5-bouquet.webp',
      srcSet: '/images/home/gallery-5-bouquet-sm.jpg 220w, /images/home/gallery-5-bouquet.jpg 324w',
      webpSrcSet: '/images/home/gallery-5-bouquet-sm.webp 220w, /images/home/gallery-5-bouquet.webp 324w',
      sizes: '(max-width: 1023px) 190px, (min-width: 1520px) 330px, 24vw',
      width: 324,
      height: 619,
      alt: 'Institute representatives welcoming guest with floral bouquet',
      objectPosition: 'object-[center_22%] lg:object-center',
    },
    {
      src: '/images/home/gallery-6-workshop.jpg',
      webp: '/images/home/gallery-6-workshop.webp',
      srcSet: '/images/home/gallery-6-workshop-sm.jpg 220w, /images/home/gallery-6-workshop.jpg 324w',
      webpSrcSet: '/images/home/gallery-6-workshop-sm.webp 220w, /images/home/gallery-6-workshop.webp 324w',
      sizes: '(max-width: 1023px) 190px, (min-width: 1520px) 330px, 24vw',
      width: 324,
      height: 295,
      alt: 'Instructor demonstrating practical machinery to ITI students',
      objectPosition: 'object-[center_25%]',
    },
    {
      src: '/images/home/gallery-7-digishakti.jpg',
      webp: '/images/home/gallery-7-digishakti.webp',
      srcSet: '/images/home/gallery-7-digishakti-sm.jpg 220w, /images/home/gallery-7-digishakti.jpg 324w',
      webpSrcSet: '/images/home/gallery-7-digishakti-sm.webp 220w, /images/home/gallery-7-digishakti.webp 324w',
      sizes: '(max-width: 1023px) 190px, (min-width: 1520px) 330px, 24vw',
      width: 324,
      height: 295,
      alt: 'DigiShakti free tablet distribution ceremony at Lucknow City Private ITI',
      objectPosition: 'object-[center_20%]',
    },
    {
      src: '/images/home/gallery-8-campus-duo.jpg',
      webp: '/images/home/gallery-8-campus-duo.webp',
      srcSet: '/images/home/gallery-8-campus-duo-sm.jpg 220w, /images/home/gallery-8-campus-duo.jpg 324w',
      webpSrcSet: '/images/home/gallery-8-campus-duo-sm.webp 220w, /images/home/gallery-8-campus-duo.webp 324w',
      sizes: '(max-width: 1023px) 190px, (min-width: 1520px) 330px, 24vw',
      width: 324,
      height: 619,
      alt: 'Institute administration and dignitaries at campus event',
      objectPosition: 'object-[center_20%] lg:object-center',
    },
  ] as ResponsiveImageAsset[],
};

export const siteImages = {
  // Hero section college building
  heroCampus: homeResponsiveImages.heroCampus.webp,

  // About College campus architecture photo
  aboutCampus: homeResponsiveImages.aboutCampus.webp,

  // Trade / Course cards photos
  trades: {
    electrician: homeResponsiveImages.trades.electrician.webp,
    fitter: homeResponsiveImages.trades.fitter.webp,
    sewingFashion: homeResponsiveImages.trades['fashion-designing'].webp,
    dieselMechanic: homeResponsiveImages.trades['diesel-mechanics'].webp,
    copa: homeResponsiveImages.trades.copa.webp,
    rac: homeResponsiveImages.trades.rac.webp,
  },

  // Student testimonials avatars (reusing existing project assets)
  testimonials: {
    kirtiSharma: '/images/avatar-kirti.png',
    johnAnderson: '/images/avatar-john.png',
  },

  // Location / Map region visual
  mapLocation: homeResponsiveImages.mapLocation.webp,

  // College Life photo mosaic gallery (8 tiles for 4-column desktop masonry & mobile grid)
  gallery: homeResponsiveImages.gallery.map((item) => item.webp),

  // Notice page 3 feature cards below the table
  noticeFeatures: {
    achievements: '/images/notice-achievements.svg',
    fees: '/images/notice-fees.svg',
    contact: '/images/notice-contact.svg',
  },

  // Fee Structure page 3 feature cards below the policy section
  feeFeatures: {
    electrician: '/images/fee-electrician.svg',
    sewing: '/images/fee-sewing.svg',
    contact: '/images/notice-contact.svg',
  },
};
