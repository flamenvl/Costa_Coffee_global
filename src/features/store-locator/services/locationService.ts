
import type { Location } from '../types/location.types';

export const locations: Location[] = [
  {
    id: 'costa-palma-airport-001',
    name: 'PMI - Palma de Mallorca Airport',
    country: 'Spain',
    city: 'Palma de Mallorca',
    address: 'Autopista de Llevant, Mallorca, Palma, Spain',

    coordinates: {
      lat: 39.5517,
      lng: 2.7388
    },

    type: 'coffee-shop',
    isActive: true,
    isVerified: false,
    source: 'Costa Spain Store Locator'
  }
];

export function getLocations(): Location[] {
  return locations.filter(location => location.isActive);
}

export function searchLocations(query: string): Location[] {
  const normalizedQuery = query.toLowerCase().trim();

  if (!normalizedQuery) {
    return getLocations();
  }

  return getLocations().filter(location => {
    return [
      location.name,
      location.country,
      location.city,
      location.address
    ]
      .join(' ')
      .toLowerCase()
      .includes(normalizedQuery);
  });
}
