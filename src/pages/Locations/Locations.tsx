
import { useMemo, useState } from 'react';
import { Search, MapPin, Globe2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import WorldMap from '../../features/store-locator/components/WorldMap/WorldMap';
import LocationCard from '../../features/store-locator/components/LocationCard/LocationCard';

import { getLocations } from '../../features/store-locator/services/locationService';
import type { Location } from '../../features/store-locator/types/location.types';

import './Locations.css';

function Locations() {
  const allLocations = getLocations();

  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('All');
  const [selectedLocation, setSelectedLocation] =
    useState<Location | null>(null);

  const countries = useMemo(() => {
    return [...new Set(allLocations.map(location => location.country))];
  }, [allLocations]);

  const filteredLocations = useMemo(() => {
    return allLocations.filter(location => {
      const matchesSearch = [
        location.name,
        location.city,
        location.country,
        location.address
      ]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesCountry =
        country === 'All' || location.country === country;

      return matchesSearch && matchesCountry;
    });
  }, [allLocations, search, country]);

  const handleSelectLocation = (location: Location) => {
    setSelectedLocation(location);
  };

  return (
    <div className="locations-page">

      {/* HERO */}

      <section className="locations-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">COSTA COFFEE WORLDWIDE</span>

            <h1>Find Your Costa.</h1>

            <p>
              Wherever you are, your next coffee moment
              might be closer than you think.
            </p>
          </motion.div>
        </div>
      </section>

      {/* STORE LOCATOR */}

      <section className="locations-section">
        <div className="locations-container">

          {/* SIDEBAR */}

          <aside className="locations-sidebar">

            <div className="locations-sidebar__heading">
              <div>
                <span className="eyebrow">EXPLORE</span>
                <h2>Our Locations</h2>
              </div>

              <span className="locations-count">
                {filteredLocations.length}
              </span>
            </div>

            {/* SEARCH */}

            <div className="location-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="City, country or address..."
                value={search}
                onChange={event => setSearch(event.target.value)}
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            {/* FILTER */}

            <div className="location-filter">
              <label htmlFor="country-filter">
                <Globe2 size={16} />
                Filter by country
              </label>

              <select
                id="country-filter"
                value={country}
                onChange={event => {
                  setCountry(event.target.value);
                  setSelectedLocation(null);
                }}
              >
                <option value="All">All countries</option>

                {countries.map(item => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* LOCATION LIST */}

            <div className="locations-list">

              {filteredLocations.length > 0 ? (
                <AnimatePresence mode="popLayout">
                  {filteredLocations.map(location => (
                    <motion.div
                      key={location.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                    >
                      <LocationCard
                        location={location}
                        selected={selectedLocation?.id === location.id}
                        onClick={() => handleSelectLocation(location)}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              ) : (
                <div className="locations-empty">
                  <MapPin size={30} />

                  <h3>No locations found</h3>

                  <p>
                    Try another city, country or address.
                  </p>
                </div>
              )}

            </div>

            <div className="locations-sidebar__footer">
              <span>
                Showing {filteredLocations.length} records
              </span>
            </div>

          </aside>

          {/* MAP */}

          <div className="locations-map-wrapper">

            <div className="locations-map__top">
              <span>
                <Globe2 size={17} />
                Explore the world
              </span>

              <span className="locations-map__hint">
                Scroll to zoom · Drag to move
              </span>
            </div>

            <WorldMap
              locations={filteredLocations}
              selectedLocation={selectedLocation}
              onSelectLocation={handleSelectLocation}
            />

            <div className="locations-map__bottom">
              <span>
                <span className="map-status-dot" />
                Interactive world map
              </span>

              <span>
                Map data © OpenStreetMap contributors
              </span>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

export default Locations;
