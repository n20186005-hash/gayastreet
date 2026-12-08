interface ReviewSnapshot {
  score: string;
  count: number;
  source: string;
  url: string;
  readOn: string;
  snapshotMonth?: string;
  listing?: string;
}

function googleSnapshot(score: string, count: number, url: string, snapshotMonth?: string): ReviewSnapshot {
  const publisher = url.startsWith('https://dotryvisit.com/') ? 'Do Try Visit' : 'Wanderlog';
  return { score, count, source: `Google Maps · ${publisher}`, url, readOn: '2026-12-08', snapshotMonth };
}

export const reviewSnapshots: Partial<Record<string, ReviewSnapshot>> = {
  'sabah-state-mosque': googleSnapshot('4.7', 3345, 'https://wanderlog.com/place/details/5849'),
  'mari-mari-sepanggar-island': {
    ...googleSnapshot('4.3', 451, 'https://wanderlog.com/place/details/4549251/mari-mari-dive--lodge'),
    listing: 'Mari Mari Dive & Lodge',
  },
  'kdca-cultural-village': googleSnapshot('4.5', 1419, 'https://wanderlog.com/place/details/3810730/koisaan-cultural-village-kcv'),
  'tolungan-riverside': {
    score: '4.7', count: 49, source: 'Google Maps · MyEnvironment',
    url: 'https://myenvironment.my/penampang/tolungan-riverside/', readOn: '2026-12-08',
  },
  'murug-turug-waterfalls': {
    score: '4.7', count: 520, source: 'Google Maps · Google Travel',
    url: 'https://www.google.com/travel/hotels/entity/ChkIlMO-6rb0msALGg0vZy8xMXZwcGJ6YzB0EAE?gsas=1',
    listing: 'Murug-Turug Eco Tourism (MTET)', readOn: '2026-12-08',
  },
  'mara-kara-hill': {
    score: '5.0', count: 7, source: 'Google Maps · MyEnvironment',
    url: 'https://myenvironment.my/tuaran/mara-kara-hill-and-eco-tourism/', readOn: '2026-12-08',
  },
  'kota-kinabalu-central-market': googleSnapshot('4.2', 7321, 'https://dotryvisit.com/kota-kinabalu/p/kota-kinabalu-central-market-1rf3', '2026-11'),
  'handicraft-market': googleSnapshot('4.0', 13983, 'https://dotryvisit.com/kota-kinabalu/p/handicraft-market-14vi', '2026-11'),
  'kota-kinabalu-wetlands': googleSnapshot('4.0', 531, 'https://wanderlog.com/place/details/21730'),
  'city-mosque': googleSnapshot('4.5', 9045, 'https://wanderlog.com/place/details/4349719/kota-kinabalu-floating-mosque'),
  'sabah-state-museum-heritage-village': googleSnapshot('4.2', 4938, 'https://dotryvisit.com/kota-kinabalu/p/sabah-state-museum-phio', '2026-11'),
  'double-six-monument': googleSnapshot('4.3', 567, 'https://wanderlog.com/place/details/21729/double-six-memorial-park'),
  'aquarium-marine-museum': googleSnapshot('4.2', 1322, 'https://dotryvisit.com/kota-kinabalu/p/aquarium-marine-museum-universiti-malaysia-sabah-kota-kinabalu-km7t', '2026-11'),
  'petrosains-playsmart-kota-kinabalu': googleSnapshot('4.6', 294, 'https://dotryvisit.com/kota-kinabalu/p/petrosains-playsmart-kota-kinabalu-tamo', '2026-11'),
  'mari-mari-cultural-village': googleSnapshot('4.7', 3980, 'https://wanderlog.com/place/details/418981/mari-mari-cultural-village'),
  'aquascape-center-kk': googleSnapshot('3.9', 357, 'https://dotryvisit.com/kota-kinabalu/p/aquascape-center-166w', '2026-11'),
  'monsopiad-heritage-village': googleSnapshot('4.8', 342, 'https://dotryvisit.com/kota-kinabalu/p/monsopiad-heritage-village-6f4u', '2026-11'),
  'lok-kawi-wildlife-park': googleSnapshot('4.1', 4494, 'https://dotryvisit.com/kota-kinabalu/p/lok-kawi-wildlife-park-hix4', '2026-11'),
  'tagal-tinopikon-park': googleSnapshot('4.6', 49, 'https://wanderlog.com/place/details/4549853/tagal-tinopikon-park-kgnotoruss-penampang'),
  'kamagi-riverside-retreat-recreation': googleSnapshot('4.7', 172, 'https://dotryvisit.com/kota-kinabalu/p/kamagi-riverside-retreat-1mj1', '2026-11'),
  'rumah-terbalik-3d-wonders-museum': googleSnapshot('3.8', 3631, 'https://wanderlog.com/place/details/662249/upside-down-house-sabah'),
  'tamparuli-bridge': googleSnapshot('4.4', 4441, 'https://wanderlog.com/place/details/662248'),
  'rasa-ria-reserve': googleSnapshot('4.7', 491, 'https://wanderlog.com/place/details/627648/rasa-ria-reserve-by-shangri-la'),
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
