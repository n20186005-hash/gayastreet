import type { NearbyLocale } from './labels';

type Facts = { hours?: string; fees?: string };
export const visitorFacts: Partial<Record<string, Record<NearbyLocale, Facts>>> = {
  'kota-kinabalu-wetlands': {
    en: { hours: 'Tuesday–Sunday 08:00–18:00. Closed Monday.' },
    ms: { hours: 'Selasa–Ahad 08:00–18:00. Tutup pada Isnin.' },
    zh: { hours: '周二至周日 08:00–18:00，周一关闭。' },
  },
  'aquascape-center-kk': {
    en: { hours: 'Tuesday–Sunday 09:00–17:00. Closed Monday.' },
    ms: { hours: 'Selasa–Ahad 09:00–17:00. Tutup pada Isnin.' },
    zh: { hours: '周二至周日 09:00–17:00，周一关闭。' },
  },
  'lok-kawi-wildlife-park': {
    en: { fees: 'Malaysian adults RM10 and children RM5. International adults RM20 and children RM10.' },
    ms: { fees: 'Dewasa warganegara RM10 dan kanak-kanak RM5. Dewasa antarabangsa RM20 dan kanak-kanak RM10.' },
    zh: { fees: '马来西亚公民成人 RM10、儿童 RM5。国际游客成人 RM20、儿童 RM10。' },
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
    en: { hours: 'Tuesday–Sunday 09:00–13:00 and 14:00–16:00, with the Friday morning session ending at 11:30. Closed Mondays and public holidays.' },
    ms: { hours: 'Selasa–Ahad 09:00–13:00 dan 14:00–16:00, dengan sesi pagi Jumaat tamat pada 11:30. Tutup pada Isnin dan cuti umum.' },
    zh: { hours: '周二至周日 09:00–13:00、14:00–16:00，周五上午场至 11:30。周一及公共假日关闭。' },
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
