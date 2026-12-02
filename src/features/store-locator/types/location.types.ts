
export interface Location {
  id: string;
  name: string;

  country: string;
  city: string;
  address: string;

  coordinates: {
    lat: number;
    lng: number;
  };

  openingHours?: string;
  phone?: string;

  type: 'coffee-shop' | 'drive-thru' | 'express';

  isActive: boolean;

  // Indicates whether the record is verified
  isVerified: boolean;

  // Official source for this location
  source?: string;
}
