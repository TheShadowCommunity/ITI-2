import { TradeItem } from '../types/trade';
import { siteImages } from './assets';

export const tradesData: TradeItem[] = [
  {
    id: 'electrician',
    titleHindi: 'इलेक्ट्रीशियन',
    titleEnglish: '(Electrician)',
    description: 'हस्तशिल्पी प्रशिक्षण योजना (CTS-Craftsman Training Scheme) के अंर्तगत इलेक्ट्रीशियन व्यावसाय सबसे लोकप्रिय पाठ्यक्रमों में से एक हैं, जिन्हें आई०टी०आई० के नेटवर्क के माध्यम से देश भर में वितरित किया जाता है।',
    image: siteImages.trades.electrician,
  },
  {
    id: 'fitter',
    titleHindi: 'फिटर',
    titleEnglish: '(Fitter)',
    description: 'हस्तशिल्पी प्रशिक्षण योजना (CTS-Craftsman Training Scheme) के अंर्तगत फिटर व्यावसाय सबसे लोकप्रिय पाठ्यक्रमों में से एक हैं, जिन्हें आई०टी०आई० के नेटवर्क के माध्यम से देश भर में वितरित किया जाता है।',
    image: siteImages.trades.fitter,
  },
  {
    id: 'fashion-designing',
    titleHindi: 'सिलाई / फैशन डिज़ाइनिंग',
    titleEnglish: '(Sewing / Fashion Designing)',
    description: 'सिलाई प्रौद्योगिकी एक रोज़गार उन्मुख व्यापार है जो सरकारी एवं निजी क्षेत्रों में रोज़गार के लिए उपयुक्त है।',
    image: siteImages.trades.sewingFashion,
  },
  {
    id: 'diesel-mechanics',
    titleHindi: 'इलेक्ट्रीशियन',
    titleEnglish: '(Diesel Mechanics)',
    description: 'व्यावसायिक प्रशिक्षण जो छात्रों को वायरिंग, फिटिंग और यांत्रिक रखरखाव जैसे कौशलों में दक्ष बनाता है, ताकि वे उद्योग की चुनौतियों के लिए तैयार हो सकें।',
    image: siteImages.trades.dieselMechanic,
  },
  {
    id: 'copa',
    titleHindi: 'फिटर',
    titleEnglish: '(COPA)',
    description: 'व्यावसायिक प्रशिक्षण जो छात्रों को वायरिंग, फिटिंग और यांत्रिक रखरखाव जैसे कौशलों में दक्ष बनाता है, ताकि वे उद्योग की चुनौतियों के लिए तैयार हो सकें।',
    image: siteImages.trades.copa,
  },
  {
    id: 'rac',
    titleHindi: 'सिलाई / फैशन डिज़ाइनिंग',
    titleEnglish: '(RAC)',
    description: 'सजावट और तकनीकी दक्षता का मेल, जो छात्रों को परिधान उद्योग और फैशन क्षेत्र में करियर के लिए तैयार करता है।',
    image: siteImages.trades.rac,
  },
];
