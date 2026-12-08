interface ReviewSnapshot {
  score: string;
  count: number;
  source: string;
  url: string;
  readOn: string;
}

export const reviewSnapshots: Partial<Record<string, ReviewSnapshot>> = {
  'atkinson-clock-tower': {
    score: '4.3', count: 1659, source: 'Google Maps · Do Try Visit',
    url: 'https://dotryvisit.com/kota-kinabalu/p/atkinson-clock-tower-jj7f', readOn: '2026-12-08',
  },
  'sabah-art-gallery': {
    score: '4.4', count: 802, source: 'Google · Wanderlog',
    url: 'https://wanderlog.com/place/details/146270/sabah-art-gallery', readOn: '2026-12-08',
  },
  'tanjung-aru-beach': {
    score: '4.0', count: 505, source: 'Tripadvisor',
    url: 'https://www.tripadvisor.com/Attractions-g2301905-Activities-c61-t52-Kota_Kinabalu_District_West_Coast_Division_Sabah.html',
    readOn: '2026-12-08',
  },
};
