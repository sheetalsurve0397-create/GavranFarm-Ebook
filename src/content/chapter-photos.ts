import ch1GavranHens from "../assets/images/ch1_gavran_hens_1796806302544.jpg";
import ch2DesiBreeds from "../assets/images/ch2_desi_breeds_1796806302424.jpg";
import ch3Shed from "../assets/farm-shed.jpg";
import ch4Brooding from "../assets/farm-chicks.jpg";
import ch5Feeding from "../assets/farm-feeding.jpg";
import ch6FreeRange from "../assets/images/ch6_free_range_1796806303251.jpg";
import ch7Vaccination from "../assets/images/ch7_vaccination_1796806304316.jpg";
import ch8Biosecurity from "../assets/images/ch8_biosecurity_check_1796807122576.jpg";
import ch9Weather from "../assets/images/ch9_weather_protection_1796807124308.jpg";
import ch10Eggs from "../assets/farm-eggs.jpg";
import ch11Herbal from "../assets/images/ch11_herbal_care_1796806303705.jpg";
import ch12Packaging from "../assets/images/ch12_egg_packaging_1796807124291.jpg";
import ch13Accounting from "../assets/images/ch13_farm_accounting_1796807124146.jpg";
import ch14Incubator from "../assets/images/ch14_incubator_eggs_1796806304135.jpg";
import ch15DigitalApp from "../assets/images/ch15_digital_farm_app_1796807124852.jpg";

export type ChapterPhoto = {
  src: string;
  alt: string;
  videoSrc?: string;
  videoThumbSrc?: string;
};

// Maps each of the 15 chapters (0-indexed) to a unique topic-matched photo backup (poster)
// and verified direct MP4 loop videos for key live-action farm chapters (no repeats).
export const CHAPTER_PHOTOS: Record<number, ChapterPhoto> = {
  0: {
    src: ch1GavranHens,
    alt: "धडा 1: गावरान कोंबड्या आणि कोंबडा एकत्र — ग्रामीण फार्म परिचय",
    videoSrc: "https://assets.mixkit.co/videos/45542/45542-720.mp4",
    videoThumbSrc: "https://assets.mixkit.co/videos/45542/45542-360.mp4",
  },
  1: {
    src: ch2DesiBreeds,
    alt: "धडा 2: वेगवेगळ्या देशी जाती — काळी कडकनाथ, सोनाली आणि असील कोंबडी",
    videoSrc: "https://assets.mixkit.co/videos/11180/11180-720.mp4",
    videoThumbSrc: "https://assets.mixkit.co/videos/11180/11180-360.mp4",
  },
  2: {
    src: ch3Shed,
    alt: "धडा 3: ग्रामीण भागातील स्वच्छ आणि हवेशीर पोल्ट्री शेड",
    videoSrc: "https://assets.mixkit.co/videos/14384/14384-720.mp4",
    videoThumbSrc: "https://assets.mixkit.co/videos/14384/14384-360.mp4",
  },
  3: {
    src: ch4Brooding,
    alt: "धडा 4: उबदार ब्रूडर दिव्याखालील लहान पिवळी पिल्ले",
    videoSrc: "https://assets.mixkit.co/videos/45317/45317-720.mp4",
    videoThumbSrc: "https://assets.mixkit.co/videos/45317/45317-360.mp4",
  },
  4: {
    src: ch5Feeding,
    alt: "धडा 5: कोंबड्यांचे संतुलित खाद्य, हिरवा चारा आणि पाण्याची भांडी",
    videoSrc: "https://assets.mixkit.co/videos/45327/45327-720.mp4",
    videoThumbSrc: "https://assets.mixkit.co/videos/45327/45327-360.mp4",
  },
  5: {
    src: ch6FreeRange,
    alt: "धडा 6: मोकळ्या हिरव्या रानात मुक्त संचार करणाऱ्या गावरान कोंबड्या",
    videoSrc: "https://assets.mixkit.co/videos/47368/47368-720.mp4",
    videoThumbSrc: "https://assets.mixkit.co/videos/47368/47368-360.mp4",
  },
  6: {
    src: ch7Vaccination,
    alt: "धडा 7: कोंबडीच्या पिल्लाला लसीकरण व थंड साखळी व्यवस्थापन",
  },
  7: {
    src: ch8Biosecurity,
    alt: "धडा 8: स्वच्छ फार्म आणि निरोगी कोंबडीची जैवसुरक्षा तपासणी",
    videoSrc: "https://assets.mixkit.co/videos/11225/11225-720.mp4",
    videoThumbSrc: "https://assets.mixkit.co/videos/11225/11225-360.mp4",
  },
  8: {
    src: ch9Weather,
    alt: "धडा 9: उन्हाळा व पावसाळ्यापासून शेडचे संरक्षण करणारे पोती व जाळीचे पडदे",
  },
  9: {
    src: ch10Eggs,
    alt: "धडा 10: टोपलीत ठेवलेली ताजी तपकिरी गावरान अंडी",
    videoSrc: "https://assets.mixkit.co/videos/46933/46933-720.mp4",
    videoThumbSrc: "https://assets.mixkit.co/videos/46933/46933-360.mp4",
  },
  10: {
    src: ch11Herbal,
    alt: "धडा 11: हळद, लसूण, कडुलिंब, तुळस, शेवगा आणि कोरफड नैसर्गिक हर्बल उपचार",
  },
  11: {
    src: ch12Packaging,
    alt: "धडा 12: बॉक्समध्ये पॅक केलेली गावरान अंडी आणि थेट विक्री",
    videoSrc: "https://assets.mixkit.co/videos/46932/46932-720.mp4",
    videoThumbSrc: "https://assets.mixkit.co/videos/46932/46932-360.mp4",
  },
  12: {
    src: ch13Accounting,
    alt: "धडा 13: फार्म हिशोबाची वही, कॅल्क्युलेटर आणि भारतीय चलन नफा गणित",
  },
  13: {
    src: ch14Incubator,
    alt: "धडा 14: इनक्युबेटर मशीनमधील अंडी उबवणी आणि नवजात पिल्ले",
    videoSrc: "https://assets.mixkit.co/videos/48003/48003-720.mp4",
    videoThumbSrc: "https://assets.mixkit.co/videos/48003/48003-360.mp4",
  },
  14: {
    src: ch15DigitalApp,
    alt: "धडा 15: डिजिटल टॅबलेटवर फार्मचा स्मार्ट हिशोब व नोंदी पाहणारा शेतकरी",
  },
};
