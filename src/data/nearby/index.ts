import places from './places.json';
import type { NearbyGroup, NearbyLocale } from './labels';

interface PlaceCopy {
  name: string;
  route: string;
  tips: string;
}

export interface NearbyPlace {
  slug: string;
  group: NearbyGroup;
  address: string;
  operator?: string;
  source: string;
  visitorSource?: string;
  image?: string;
  photoCredit?: string;
  photoSource?: string;
  copy: Record<NearbyLocale, PlaceCopy>;
}

export const nearbyPlaces: NearbyPlace[] = places as NearbyPlace[];

export function nearbyMap(name: string, address: string) {
  const location = address.toLowerCase().startsWith(name.toLowerCase()) ? address : `${name}, ${address}`;
  return 'https://www.google.com/maps/search/?' + new URLSearchParams({
    api: '1',
    query: `${location}, Sabah, Malaysia`,
  });
}
