
import { useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from 'react-leaflet';

import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';

import type { Location } from '../../types/location.types';

import 'leaflet/dist/leaflet.css';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.css';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.Default.css';

import './WorldMap.css';

interface WorldMapProps {
  locations: Location[];
  selectedLocation: Location | null;
  onSelectLocation: (location: Location) => void;
}

// Custom Costa marker
const costaIcon = L.divIcon({
  className: 'costa-marker-wrapper',
  html: '<div class="costa-marker"><span>C</span></div>',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -18]
});

// Move map to selected location
function MapFocus({
  location
}: {
  location: Location | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (location) {
      map.flyTo(
        [location.coordinates.lat, location.coordinates.lng],
        15,
        { duration: 1.2 }
      );
    }
  }, [location, map]);

  return null;
}

function WorldMap({
  locations,
  selectedLocation,
  onSelectLocation
}: WorldMapProps) {
  return (
    <div className="world-map">

      <MapContainer
        center={[20, 0]}
        zoom={2}
        minZoom={2}
        maxZoom={18}
        scrollWheelZoom={true}
        worldCopyJump={true}
        className="world-map__container"
      >

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapFocus location={selectedLocation} />

        <MarkerClusterGroup
          chunkedLoading
          maxClusterRadius={55}
        >
          {locations.map(location => (
            <Marker
              key={location.id}
              position={[
                location.coordinates.lat,
                location.coordinates.lng
              ]}
              icon={costaIcon}
              eventHandlers={{
                click: () => onSelectLocation(location)
              }}
            >
              <Popup>
                <div className="map-popup">
                  <strong>{location.name}</strong>

                  <p>{location.city}, {location.country}</p>

                  <span>{location.address}</span>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>

      </MapContainer>

    </div>
  );
}

export default WorldMap;
