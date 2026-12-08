import plans from './visit-plan.json';
import type { NearbyLocale } from './labels';

interface VisitPlan {
  minutes: string;
  nextStop: string;
  copy: Record<NearbyLocale, {
    steps: string[];
    prepare: string;
    question: string;
    answer: string;
    hoursAdvice?: string;
    feesAdvice?: string;
  }>;
}

export const visitPlans: Record<string, VisitPlan> = plans;

export const planningLabels = {
  en: {
    prepareQuestion: 'What should I plan before going?',
    nextStop: 'Combine this visit with',
    moreGuides: 'Nearby attraction guides',
    snapshotMonth: 'Source snapshot',
    sourceDate: 'Source read',
    explore: 'Explore',
    advice: 'Plan your visit',
    highlights: 'Highlights',
    duration: 'Suggested time on site',
    durationQuestion: 'How much time should I set aside?',
    durationText: (minutes: string) => `Allow about ${minutes} minutes on site, then add time for travel, queues and any separately booked activities.`,
    minutes: (value: string) => `${value} minutes`,
    discover: 'History, setting and experiences',
    history: 'History and setting',
    experience: 'What to do',
    photoQuestion: 'Where can I take a photo that shows the setting?',
    directions: 'Address and directions',
    hoursLink: 'Visitor hours and sessions',
    ticketLink: 'Admission and bookings',
  },
  ms: {
    prepareQuestion: 'Apakah yang perlu dirancang sebelum pergi?',
    nextStop: 'Gabungkan lawatan ini dengan',
    moreGuides: 'Panduan tarikan berdekatan',
    snapshotMonth: 'Tarikh data sumber',
    sourceDate: 'Sumber dibaca',
    explore: 'Terokai',
    advice: 'Rancang lawatan',
    highlights: 'Tarikan utama',
    duration: 'Cadangan tempoh di lokasi',
    durationQuestion: 'Berapa lama patut saya luangkan?',
    durationText: (minutes: string) => `Peruntukkan kira-kira ${minutes} minit di lokasi. Tambah masa untuk perjalanan, giliran dan aktiviti yang ditempah berasingan.`,
    minutes: (value: string) => `${value} minit`,
    discover: 'Sejarah, suasana dan pengalaman',
    history: 'Sejarah dan latar tempat',
    experience: 'Aktiviti utama',
    photoQuestion: 'Di mana saya boleh mengambil gambar yang menunjukkan suasana tempat?',
    directions: 'Alamat dan arah perjalanan',
    hoursLink: 'Waktu lawatan dan sesi',
    ticketLink: 'Kemasukan dan tempahan',
  },
  zh: {
    prepareQuestion: '到访前要怎么安排？',
    nextStop: '顺游建议',
    moreGuides: '更多周边专页',
    snapshotMonth: '数据所属月份',
    sourceDate: '来源读取日期',
    explore: '探索',
    advice: '游览建议',
    highlights: '景区特色',
    duration: '建议现场停留',
    durationQuestion: '行程中要给这里留多久？',
    durationText: (minutes: string) => `建议在现场留约 ${minutes} 分钟，往返交通、排队和另行预约的活动另计。`,
    minutes: (value: string) => `${value} 分钟`,
    discover: '发现景点的历史与文化',
    history: '历史与地点背景',
    experience: '核心体验',
    photoQuestion: '在哪里拍照能看出这里的环境特色？',
    directions: '交通指南与地图',
    hoursLink: '查看访客时段与场次',
    ticketLink: '查看门票或预约方式',
  },
} as const;
