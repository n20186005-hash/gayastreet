import editorial from './editorial.json';
import type { NearbyLocale } from './labels';

interface PlaceEditorial {
  background: string;
  observe: string;
  walk: string;
  photo: string;
  question: string;
  answer: string;
}

export const placeEditorial: Record<string, Record<NearbyLocale, PlaceEditorial>> = editorial;

export const extraLabels = {
  en: {
    about: 'About',
    observe: 'Architecture and what to look for',
    walk: 'Suggested walking route',
    photo: 'Where to take photos',
    arrivals: 'Transport and entrances',
    operatorSource: 'Management information',
    ferry: 'South Jetty ferry departure',
    photos: 'On location',
  },
  ms: {
    about: 'Tentang',
    observe: 'Seni bina dan perkara untuk diperhatikan',
    walk: 'Cadangan laluan berjalan kaki',
    photo: 'Sudut mengambil gambar',
    arrivals: 'Pengangkutan dan pintu masuk',
    operatorSource: 'Maklumat pengurusan',
    ferry: 'Pelepasan feri dari Jeti Selatan',
    photos: 'Foto lokasi',
  },
  zh: {
    about: '关于',
    observe: '建筑、景观与观察重点',
    walk: '建议步行路线',
    photo: '拍摄机位',
    arrivals: '交通与入口',
    operatorSource: '管理信息来源',
    ferry: '前往 South Jetty 临时客运码头',
    photos: '景点实景',
  },
} as const;

export const managementContext: Partial<Record<string, Record<NearbyLocale, string>>> = {
  'tanjung-aru-beach': {
    en: 'Kota Kinabalu City Hall coordinates cleaning on the public stretch between the yacht club and the resort boundary. Access beside individual properties can vary.',
    ms: 'Dewan Bandaraya Kota Kinabalu menyelaras pembersihan bahagian awam antara kelab kapal layar dan sempadan resort. Akses di hadapan premis masing-masing boleh berbeza.',
    zh: '亚庇市政厅负责协调游艇俱乐部至度假村边界之间公共海滩的清洁工作。相邻场地的临海区域按各自安排通行。',
  },
  'sabah-state-mosque': {
    en: 'The mosque falls under Sabah’s mosque administration framework overseen by JHEAINS. Follow the mosque staff’s directions for visitor access between prayers.',
    ms: 'Masjid ini tertakluk kepada tadbir urus masjid Sabah di bawah seliaan JHEAINS. Ikut arahan petugas mengenai akses pelawat antara waktu solat.',
    zh: '州立清真寺的宗教事务属沙巴州伊斯兰事务局（JHEAINS）监督范围，礼拜间隙是否接待访客由现场人员指引。',
  },
  'the-waterfront': {
    en: 'Individual restaurants manage their dining terraces, reservations and service. Check with the venue you intend to visit.',
    ms: 'Setiap restoran mengurus teres, tempahan dan perkhidmatan masing-masing. Semak dengan premis yang ingin anda kunjungi.',
    zh: '沿岸各家餐厅分别负责自家露台、订位和餐饮服务。用餐安排可直接向选定的餐厅查询。',
  },
  'tamparuli-bridge': {
    en: 'This is a public pedestrian crossing. Follow the signs at either bridgehead for access, especially after rain or when the river is high.',
    ms: 'Ini ialah lintasan awam untuk pejalan kaki. Patuhi tanda di kedua-dua kepala jambatan, terutama selepas hujan atau ketika air tinggi.',
    zh: '这是公共人行过河通道。桥头告示标明现场通行安排，雨后或河水上涨时尤其要留意。',
  },
};
