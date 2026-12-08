import type { NearbyLocale } from './labels';

type Facts = { hours?: string; fees?: string };
export const visitorFacts: Partial<Record<string, Record<NearbyLocale, Facts>>> = {
  'atkinson-clock-tower': {
    en: { hours: 'Clock tower: accessible 24 hours. Signal Hill Trail: daily 07:00–19:00. The observatory tower is closed to entry.', fees: 'The tower exterior and the ticketed Signal Hill Trail are separate visits. Use the trail booking page for the square and trail admission options.' },
    ms: { hours: 'Menara jam boleh diakses 24 jam. Denai Bukit Bendera dibuka setiap hari 07:00–19:00. Menara tinjau ditutup untuk kemasukan.', fees: 'Lawatan luar menara jam berasingan daripada Denai Bukit Bendera yang bertiket. Rujuk halaman tempahan denai untuk pilihan masuk ke dataran dan denai.' },
    zh: { hours: '钟楼外观可全天参观。信号山步道每日 07:00–19:00 开放，观景塔内部暂不开放。', fees: '钟楼外观与售票的信号山步道是两项不同的游览。广场和步道的入场选项请见步道预约页。' },
  },
  'sabah-art-gallery': {
    en: { hours: 'Tuesday–Sunday 09:00–16:00. Closed Mondays and Labour Day.', fees: 'Malaysians: adult RM5, ages 7–12 RM2, students with ID RM3. International visitors: adult RM15, ages 7–12 RM10. The gallery lists free entry for seniors and visitors with disabilities.' },
    ms: { hours: 'Selasa–Ahad 09:00–16:00. Tutup pada Isnin dan Hari Pekerja.', fees: 'Warganegara: dewasa RM5, umur 7–12 RM2, pelajar dengan kad RM3. Pelawat antarabangsa: dewasa RM15, umur 7–12 RM10. Kemasukan percuma untuk warga emas dan orang kurang upaya.' },
    zh: { hours: '周二至周日 09:00–16:00，周一及劳动节闭馆。', fees: '马来西亚公民成人 RM5、7–12 岁 RM2、持证学生 RM3。国际游客成人 RM15、7–12 岁 RM10。馆方列明长者及残障访客免费。' },
  },
  'sabah-state-museum-heritage-village': {
    en: { hours: 'Museum complex: daily 09:00–17:00. Start at the Heritage Village while the main building is closed.', fees: 'Museum complex admission: Malaysian visitors RM2, international visitors RM15. Local exemptions are listed by the museum.' },
    ms: { hours: 'Kompleks muzium dibuka setiap hari 09:00–17:00. Mulakan di Kampung Warisan ketika bangunan utama ditutup.', fees: 'Tiket kompleks: warganegara RM2, pelawat antarabangsa RM15. Muzium menyenaraikan pengecualian untuk kategori tempatan tertentu.' },
    zh: { hours: '博物馆园区每日 09:00–17:00。主馆关闭期间，从文化村开始参观。', fees: '园区门票为马来西亚公民 RM2、国际游客 RM15。当地访客适用的免费类别见馆方说明。' },
  },
  'double-six-monument': {
    en: { hours: 'Daily 09:00–18:00.', fees: 'Malaysian adults RM5, children aged 7–17 or students with valid ID RM3. International adults RM10. The gallery lists free entry for children, seniors and visitors with disabilities in its tourist category.' },
    ms: { hours: 'Setiap hari 09:00–18:00.', fees: 'Dewasa warganegara RM5, kanak-kanak 7–17 tahun atau pelajar dengan kad sah RM3. Dewasa antarabangsa RM10. Dalam kategori pelancong, kemasukan percuma untuk kanak-kanak, warga emas dan orang kurang upaya.' },
    zh: { hours: '每日 09:00–18:00。', fees: '马来西亚公民成人 RM5，7–17 岁儿童或持有效证件学生 RM3。国际游客成人 RM10，展馆在游客类别中将儿童、长者及残障访客列为免费。' },
  },
  'mari-mari-cultural-village': {
    en: { hours: 'Guided sessions start at 10:00 and 14:00.', fees: 'Malaysian adults RM110 and children RM100. International adults RM130 and children RM110. Ages 4 and under enter free. Book transport separately.' },
    ms: { hours: 'Sesi berpandu bermula pada 10:00 dan 14:00.', fees: 'Dewasa warganegara RM110, kanak-kanak RM100. Dewasa antarabangsa RM130, kanak-kanak RM110. Umur 4 tahun ke bawah percuma. Tempah pengangkutan secara berasingan.' },
    zh: { hours: '导览场次于 10:00、14:00 开始。', fees: '马来西亚公民成人 RM110、儿童 RM100。国际游客成人 RM130、儿童 RM110。4 岁及以下免费，接送另订。' },
  },
  'rumah-terbalik-3d-wonders-museum': {
    en: { hours: 'Daily 08:00–17:30.', fees: 'Choose tickets by attraction. The house, 3D museum and train ride have distinct ticket options.' },
    ms: { hours: 'Setiap hari 08:00–17:30.', fees: 'Pilih tiket mengikut tarikan. Rumah, muzium 3D dan kereta api mempunyai pilihan tiket tersendiri.' },
    zh: { hours: '每日 08:00–17:30。', fees: '按体验选择票种。倒立屋、3D 展馆和小火车各有票务选项。' },
  },
  'pogunon-community-museum': {
    en: { fees: 'Free admission.' },
    ms: { fees: 'Kemasukan percuma.' },
    zh: { fees: '免费参观。' },
  },
  'st-michaels-church': {
    en: { hours: 'Open Tuesday–Sunday. The gallery is by appointment. Plan the visit around parish services.' },
    ms: { hours: 'Dibuka Selasa–Ahad. Lawatan galeri dengan janji temu. Rancang lawatan di luar waktu ibadat paroki.' },
    zh: { hours: '周二至周日开放，展馆须预约。参观请安排在堂区礼拜时段之外。' },
  },
  'kota-kinabalu-wetlands': {
    en: { hours: 'Tuesday–Sunday 08:00–18:00. Closed Monday.', fees: 'Malaysian adult RM10, student or child RM5. International adult RM20, student or child RM15. Children under 6 enter free.' },
    ms: { hours: 'Selasa–Ahad 08:00–18:00. Tutup pada Isnin.', fees: 'Dewasa warganegara RM10, pelajar atau kanak-kanak RM5. Dewasa antarabangsa RM20, pelajar atau kanak-kanak RM15. Umur bawah 6 tahun percuma.' },
    zh: { hours: '周二至周日 08:00–18:00，周一关闭。', fees: '马来西亚公民成人 RM10、学生或儿童 RM5。国际游客成人 RM20、学生或儿童 RM15。6 岁以下免费。' },
  },
  'aquascape-center-kk': {
    en: { hours: 'Tuesday–Sunday 09:00–17:00. Closed Monday. Fish-feeding show at 15:00.', fees: 'Swimming with fish is a separate RM120 activity for ages 12 and up. Book at least two days ahead.' },
    ms: { hours: 'Selasa–Ahad 09:00–17:00. Tutup pada Isnin. Pertunjukan memberi makan ikan pada 15:00.', fees: 'Berenang dengan ikan dikenakan RM120 untuk umur 12 tahun ke atas. Tempah sekurang-kurangnya dua hari lebih awal.' },
    zh: { hours: '周二至周日 09:00–17:00，周一关闭。15:00 有喂鱼展示。', fees: '与鱼同游单独收费，每人 RM120，限 12 岁及以上，并须至少提前两天预约。' },
  },
  'lok-kawi-wildlife-park': {
    en: { fees: 'Malaysian adults RM10 and children RM5. International adults RM20 and children RM10. Buy at the gate and bring cash.' },
    ms: { fees: 'Dewasa warganegara RM10 dan kanak-kanak RM5. Dewasa antarabangsa RM20 dan kanak-kanak RM10. Beli di pintu masuk dan bawa wang tunai.' },
    zh: { fees: '马来西亚公民成人 RM10、儿童 RM5。国际游客成人 RM20、儿童 RM10。到入口现场购票，请携带现金。' },
  },
  'city-mosque': {
    en: { hours: 'Saturday–Thursday 08:00–12:00, 14:00–15:30 and 16:00–17:00. Closed to sightseeing on Friday.', fees: 'RM5 per visitor, according to Sabah Tourism Board.' },
    ms: { hours: 'Sabtu–Khamis 08:00–12:00, 14:00–15:30 dan 16:00–17:00. Lawatan pelancong ditutup pada Jumaat.', fees: 'RM5 seorang, menurut Lembaga Pelancongan Sabah.' },
    zh: { hours: '周六至周四 08:00–12:00、14:00–15:30、16:00–17:00。周五暂停观光。', fees: '沙巴旅游局列出的参观费为每人 RM5。' },
  },
  'sabah-state-mosque': {
    en: { hours: 'Saturday–Thursday 08:00–12:00 and 14:00–17:00. Friday 14:00–17:00. Confirm around prayer times.' },
    ms: { hours: 'Sabtu–Khamis 08:00–12:00 dan 14:00–17:00. Jumaat 14:00–17:00. Semak waktu sekitar solat.' },
    zh: { hours: '周六至周四 08:00–12:00、14:00–17:00，周五 14:00–17:00。请避开祈祷时段并确认开放。' },
  },
  'aquarium-marine-museum': {
    en: { hours: 'Tuesday–Sunday 09:00–13:00 and 14:00–16:00, with the Friday morning session ending at 11:30. Closed Mondays and public holidays.', fees: 'Malaysian adult RM10, child, student or senior RM5. International adult RM20, child, student or senior RM10.' },
    ms: { hours: 'Selasa–Ahad 09:00–13:00 dan 14:00–16:00, dengan sesi pagi Jumaat tamat pada 11:30. Tutup pada Isnin dan cuti umum.', fees: 'Warganegara dewasa RM10, kanak-kanak, pelajar atau warga emas RM5. Pelawat antarabangsa dewasa RM20, kanak-kanak, pelajar atau warga emas RM10.' },
    zh: { hours: '周二至周日 09:00–13:00、14:00–16:00，周五上午场至 11:30。周一及公共假日关闭。', fees: '马来西亚公民成人 RM10，儿童、学生及长者 RM5。国际游客成人 RM20，儿童、学生及长者 RM10。' },
  },
  'petrosains-playsmart-kota-kinabalu': {
    en: { hours: 'Monday–Friday 09:00–17:00. Saturday–Sunday 09:00–14:00. Closed on public holidays.', fees: 'Free admission.' },
    ms: { hours: 'Isnin–Jumaat 09:00–17:00. Sabtu–Ahad 09:00–14:00. Tutup pada cuti umum.', fees: 'Kemasukan percuma.' },
    zh: { hours: '周一至周五 09:00–17:00，周六及周日 09:00–14:00，公共假日关闭。', fees: '免费入场。' },
  },
  'tamparuli-bridge': {
    en: { fees: 'Free to cross on foot.' },
    ms: { fees: 'Percuma untuk melintas dengan berjalan kaki.' },
    zh: { fees: '步行过桥免费。' },
  },
  'kamagi-riverside-retreat-recreation': {
    en: { hours: 'The tourism board lists 08:00–17:00. Contact the retreat for shelter reservations.' },
    ms: { hours: 'Lembaga Pelancongan Sabah menyenaraikan 08:00–17:00. Hubungi pengelola untuk tempahan pondok.' },
    zh: { hours: '沙巴旅游局列出的时段为 08:00–17:00。预订凉亭请联系园方。' },
  },
};

export const visitorFactSources: Partial<Record<string, string>> = {
  'atkinson-clock-tower': 'https://signalhill.my/visitor-information',
  'sabah-art-gallery': 'https://sabahartgallery.sabah.gov.my/contact-details',
  'sabah-state-museum-heritage-village': 'https://museum.sabah.gov.my/node/68',
  'mari-mari-cultural-village': 'https://marimariculturalvillage.my/',
  'rumah-terbalik-3d-wonders-museum': 'https://rumahterbalik.com/contact-us/',
  'rasa-ria-reserve': 'https://www.rasariareserve.com/activities.aspx',
  'pogunon-community-museum': 'https://museum.sabah.gov.my/exhibition/71',
};

export const visitorFeeSources: Partial<Record<string, string>> = {
  'kota-kinabalu-wetlands': 'https://www.kklovesyou.com/en/things-to-do/weekly/kk-wetland-free-guided-tour',
};
