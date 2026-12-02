
import { MapPin, ArrowUpRight } from 'lucide-react';
import type { Location } from '../../types/location.types';

import './LocationCard.css';

interface LocationCardProps {
  location: Location;
  selected: boolean;
  onClick: () => void;
}

function LocationCard({
  location,
  selected,
  onClick
}: LocationCardProps) {
  return (
    <button
      className={`location-card ${selected ? 'selected' : ''}`}
      onClick={onClick}
      type="button"
    >
      <div className="location-card__top">

        <div className="location-card__icon">
          <MapPin size={20} />
        </div>

        <ArrowUpRight size={17} className="location-card__arrow" />

      </div>

      <div className="location-card__content">

        <h3>{location.name}</h3>

        <p>
          {location.city}, {location.country}
        </p>

        <span>{location.address}</span>

        <div className="location-card__bottom">
          <span>
            {location.type.replace('-', ' ')}
          </span>

          <span className={
            location.isVerified
              ? 'location-verified'
              : 'location-unverified'
          }>
            {location.isVerified ? 'Verified' : 'Needs verification'}
          </span>
        </div>

      </div>
    </button>
  );
}

export default LocationCard;
