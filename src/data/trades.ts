import { TradeItem } from '../types/trade';
import { siteImages } from './assets';

export const tradesData: TradeItem[] = [
  {
    id: 'electrician',
    titleHindi: 'इलेक्ट्रीशियन',
    titleEnglish: '(Electrician)',
    description: 'हस्तशिल्पी प्रशिक्षण योजना (CTS-Craftsman Training Scheme) के अंर्तगत इलेक्ट्रीशियन व्यावसाय सबसे लोकप्रिय पाठ्यक्रमों में से एक हैं, जिन्हें आई०टी०आई० के नेटवर्क के माध्यम से देश भर में वितरित किया जाता है।',
    image: siteImages.trades.electrician,
    link: "/electrician"
  },
  {
    id: 'fitter',
    titleHindi: 'फिटर',
    titleEnglish: '(Fitter)',
    description: 'हस्तशिल्पी प्रशिक्षण योजना (CTS-Craftsman Training Scheme) के अंर्तगत फिटर व्यावसाय सबसे लोकप्रिय पाठ्यक्रमों में से एक हैं, जिन्हें आई०टी०आई० के नेटवर्क के माध्यम से देश भर में वितरित किया जाता है।',
    image: siteImages.trades.fitter,
    link: "/fitter"
  },
  {
    id: 'fashion-designing',
    titleHindi: 'सिलाई / फैशन डिज़ाइनिंग',
    titleEnglish: '(Sewing / Fashion Designing)',
    description: 'सिलाई प्रौद्योगिकी एक रोज़गार उन्मुख व्यापार है जो सरकारी एवं निजी क्षेत्रों में रोज़गार के लिए उपयुक्त है।',
    image: siteImages.trades.sewingFashion,
    link: "/sewing"
  },
  {
    id: 'diesel-mechanics',
    titleHindi: 'डीजल मैकेनिक',
    titleEnglish: '(Diesel Mechanics)',
    description: 'डीजल मैकेनिक एक रोजगारपरक तकनीकी व्यवसाय है, जिसमें डीजल इंजनों की कार्यप्रणाली, सर्विसिंग, रखरखाव एवं मरम्मत का प्रशिक्षण दिया जाता है। यह पाठ्यक्रम ऑटोमोबाइल, परिवहन, औद्योगिक प्रतिष्ठानों और सर्विस सेंटरों में रोजगार के अवसरों के लिए उपयोगी है।',
    image: siteImages.trades.dieselMechanic,
    link: "/electrician"
  },
  {
    id: 'copa',
    titleHindi: 'कंप्यूटर ऑपरेटर एवं प्रोग्रामिंग असिस्टेंट',
    titleEnglish: '(COPA)',
    description: 'कंप्यूटर ऑपरेटर एवं प्रोग्रामिंग असिस्टेंट (COPA) एक महत्वपूर्ण कंप्यूटर आधारित व्यावसायिक पाठ्यक्रम है। यह पाठ्यक्रम सरकारी एवं निजी कार्यालयों तथा डिजिटल सेवाओं से जुड़े क्षेत्रों में रोजगार और स्वरोजगार के अवसरों के लिए उपयोगी है।',
    image: siteImages.trades.copa,
    link: "/electrician"
  },
  {
    id: 'rac',
    titleHindi: 'रेफ्रिजरेशन एवं एयर कंडीशनिंग',
    titleEnglish: '(RAC)',
    description: 'रेफ्रिजरेशन एवं एयर कंडीशनिंग (RAC) एक तकनीकी एवं रोजगारोन्मुख व्यवसाय है, जिसमें रेफ्रिजरेटर, एयर कंडीशनर और अन्य शीतलन प्रणालियों की स्थापना, सर्विसिंग एवं रखरखाव का प्रशिक्षण दिया जाता है।',
    image: siteImages.trades.rac,
    link: "/electrician"
  },
];
