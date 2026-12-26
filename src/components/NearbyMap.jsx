import { useState, useEffect, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './NearbyMap.css';

// Fix Leaflet default icon paths broken by bundlers
import markerIconUrl from 'leaflet/dist/images/marker-icon.png';
import markerIconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadowUrl from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIconUrl,
  iconRetinaUrl: markerIconRetinaUrl,
  shadowUrl: markerShadowUrl,
});

// ─── Overpass API mirrors (try each in order) ─────────────────────────────────
const OVERPASS_MIRRORS = [
  'https://overpass-api.de/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

// ─── Category config — LEAN queries only (no slow regex on Overpass) ─────────
const CATEGORIES = [
  {
    id: 'bank',
    label: 'Banks & ATMs',
    icon: '🏦',
    color: '#DE3163',
    radius: 3000,
    filters: [
      'node["amenity"="bank"]',
      'way["amenity"="bank"]',
      'node["amenity"="atm"]',
    ],
  },
  {
    id: 'post',
    label: 'Post Offices',
    icon: '📮',
    color: '#D97706',
    radius: 5000,
    filters: [
      'node["amenity"="post_office"]',
      'way["amenity"="post_office"]',
    ],
  },
  {
    id: 'govt',
    label: 'Govt Offices',
    icon: '🏛️',
    color: '#2563EB',
    radius: 5000,
    filters: [
      'node["office"="government"]',
      'way["office"="government"]',
      'node["amenity"="townhall"]',
      'way["amenity"="townhall"]',
      'node["office"="administrative"]',
    ],
  },
  {
    id: 'hospital',
    label: 'Health',
    icon: '🏥',
    color: '#DC2626',
    radius: 5000,
    filters: [
      'node["amenity"="hospital"]',
      'way["amenity"="hospital"]',
      'node["amenity"="clinic"]',
      'way["amenity"="clinic"]',
      'node["amenity"="pharmacy"]',
    ],
  },
  {
    id: 'school',
    label: 'Schools',
    icon: '🏫',
    color: '#0891B2',
    radius: 3000,
    filters: [
      'node["amenity"="school"]',
      'way["amenity"="school"]',
      'node["amenity"="college"]',
      'way["amenity"="college"]',
    ],
  },
  {
    id: 'police',
    label: 'Police',
    icon: '👮',
    color: '#374151',
    radius: 5000,
    filters: [
      'node["amenity"="police"]',
      'way["amenity"="police"]',
    ],
  },
];

// ─── Build Overpass QL query ──────────────────────────────────────────────────
function buildOverpassQuery(filters, lat, lon, radius) {
  const bbox = `(around:${radius},${lat},${lon})`;
  const parts = filters.map((f) => `  ${f}${bbox};`).join('\n');
  return `[out:json][timeout:20];\n(\n${parts}\n);\nout body center 40;`;
}

// ─── Haversine distance (metres) ─────────────────────────────────────────────
function distanceMetre(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function fmtDist(m) {
  if (m < 1000) return `${Math.round(m)} m`;
  return `${(m / 1000).toFixed(1)} km`;
}

// ─── Parse Overpass element → place object ────────────────────────────────────
function parseElement(el, userLat, userLon) {
  const lat = el.lat ?? el.center?.lat;
  const lon = el.lon ?? el.center?.lon;
  if (!lat || !lon) return null;

  const tags = el.tags || {};
  const name =
    tags.name ||
    tags['name:en'] ||
    tags.brand ||
    tags.operator ||
    (tags.amenity ? `${tags.amenity.replace(/_/g, ' ')}` : 'Unnamed');

  const addrParts = [
    tags['addr:housenumber'],
    tags['addr:street'],
    tags['addr:suburb'],
    tags['addr:city'] || tags['addr:town'] || tags['addr:village'],
  ].filter(Boolean);

  const dist = distanceMetre(userLat, userLon, lat, lon);

  return {
    id: `${el.type}_${el.id}`,
    name,
    address: addrParts.join(', ') || tags['addr:full'] || '',
    lat,
    lon,
    dist,
    distLabel: fmtDist(dist),
    amenity: tags.amenity || tags.office || '',
    phone: tags.phone || tags['contact:phone'] || '',
    website: tags.website || tags['contact:website'] || '',
    openingHours: tags['opening_hours'] || '',
  };
}

// ─── Fetch from Overpass with mirror fallback ─────────────────────────────────
async function fetchFromOverpass(query) {
  for (const mirror of OVERPASS_MIRRORS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000); // 20s per mirror
    try {
      const res = await fetch(mirror, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `data=${encodeURIComponent(query)}`,
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      clearTimeout(timer);
      console.warn(`Mirror failed (${mirror}):`, err.message);
      // try next mirror
    }
  }
  throw new Error('All Overpass mirrors failed');
}

// ─── Custom coloured markers ──────────────────────────────────────────────────
const buildIcon = (color) =>
  L.divIcon({
    className: '',
    html: `<div class="nm-marker" style="background:${color}"><div class="nm-marker-inner"></div></div>`,
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -36],
  });

const userIcon = L.divIcon({
  className: '',
  html: `<div class="nm-user-marker">📍</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

// ─── Map re-centrer ───────────────────────────────────────────────────────────
function MapCentrer({ centre, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (centre) map.setView(centre, zoom ?? map.getZoom(), { animate: true });
  }, [centre]); // eslint-disable-line
  return null;
}

// ═══════════════════════════════════════════════════════════════════════════════
// Main Component
// ═══════════════════════════════════════════════════════════════════════════════
export default function NearbyMap({ onTaraMessage }) {
  const [userLocation, setUserLocation]     = useState(null);
  const [locationError, setLocationError]   = useState('');
  const [places, setPlaces]                 = useState([]);
  const [activeCategory, setActiveCategory] = useState('bank');
  const [loading, setLoading]               = useState(false);
  const [error, setError]                   = useState('');
  const [mapCentre, setMapCentre]           = useState(null);
  const [mapZoom, setMapZoom]               = useState(15);
  const [selectedPlace, setSelectedPlace]   = useState(null);
  const cache      = useRef({});
  const debRef     = useRef(null);
  const markerRefs = useRef({});

  // ── 1. Get user location ───────────────────────────────────────────────────
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation not supported — showing Hyderabad.');
      const fb = { lat: 17.385, lon: 78.4867 };
      setUserLocation(fb);
      setMapCentre([fb.lat, fb.lon]);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        setUserLocation(loc);
        setMapCentre([loc.lat, loc.lon]);
      },
      () => {
        setLocationError('Location denied — showing Hyderabad as default.');
        const fb = { lat: 17.385, lon: 78.4867 };
        setUserLocation(fb);
        setMapCentre([fb.lat, fb.lon]);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, []);

  // ── 2. Fetch places via Overpass ───────────────────────────────────────────
  const fetchPlaces = useCallback(async (categoryId, loc) => {
    if (!loc) return;
    const cat = CATEGORIES.find((c) => c.id === categoryId);
    if (!cat) return;

    const key = `${categoryId}_${loc.lat.toFixed(3)}_${loc.lon.toFixed(3)}`;
    if (cache.current[key]) {
      setPlaces(cache.current[key]);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    setPlaces([]);

    try {
      const query  = buildOverpassQuery(cat.filters, loc.lat, loc.lon, cat.radius);
      const json   = await fetchFromOverpass(query);

      const parsed = (json.elements || [])
        .map((el) => parseElement(el, loc.lat, loc.lon))
        .filter(Boolean)
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 30);

      setPlaces(parsed);
      cache.current[key] = parsed;
      setMapZoom(parsed.length > 0 && parsed[0].dist > 1500 ? 13 : 15);
    } catch (err) {
      console.error('Overpass error:', err);
      setError(`Could not load places: ${err.message}. Please try again.`);
    } finally {
      setLoading(false);
    }
  }, []);

  // ── 3. Fire fetch on category / location change ────────────────────────────
  useEffect(() => {
    if (!userLocation) return;
    clearTimeout(debRef.current);
    debRef.current = setTimeout(() => fetchPlaces(activeCategory, userLocation), 300);
    return () => clearTimeout(debRef.current);
  }, [activeCategory, userLocation, fetchPlaces]);

  // ── 4. Place selection ─────────────────────────────────────────────────────
  const handleSelectPlace = useCallback((place) => {
    setSelectedPlace(place);
    setMapCentre([place.lat, place.lon]);
    setTimeout(() => {
      const m = markerRefs.current[place.id];
      if (m) m.openPopup();
    }, 350);
  }, []);

  const handleAskTara = useCallback((place) => {
    if (!onTaraMessage) return;
    const catLabel = CATEGORIES.find((c) => c.id === activeCategory)?.label || 'service';
    onTaraMessage(
      `I'm near "${place.name}" (a ${catLabel}, ${place.distLabel} away). ` +
      `What services can I access here, and how can it help me as a rural woman entrepreneur in India?`
    );
  }, [activeCategory, onTaraMessage]);

  const activeCat = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="nm-wrapper">

      {/* Header */}
      <div className="nm-header">
        <div className="nm-header-left">
          <span className="nm-header-icon">📍</span>
          <div>
            <h2 className="nm-title">Nearby Support Centers</h2>
            <p className="nm-subtitle">Real places near you — banks, hospitals, govt offices & more</p>
          </div>
        </div>
        {locationError && <div className="nm-location-warning">⚠️ {locationError}</div>}
      </div>

      {/* Category pills */}
      <div className="nm-filter-bar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            className={`nm-filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
            style={activeCategory === cat.id ? { '--cat-color': cat.color } : {}}
            onClick={() => { setActiveCategory(cat.id); setSelectedPlace(null); setError(''); }}
          >
            <span className="nm-filter-icon">{cat.icon}</span>
            <span className="nm-filter-label">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Map */}
      <div className="nm-map-wrapper">
        {loading && (
          <div className="nm-map-overlay">
            <div className="nm-spinner" />
            <span>Loading {activeCat.label}…</span>
          </div>
        )}

        {mapCentre ? (
          <MapContainer center={mapCentre} zoom={15} className="nm-map" scrollWheelZoom>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            <MapCentrer centre={mapCentre} zoom={mapZoom} />

            {userLocation && (
              <Marker position={[userLocation.lat, userLocation.lon]} icon={userIcon}>
                <Popup><strong>📍 You are here</strong></Popup>
              </Marker>
            )}

            {places.map((place) => (
              <Marker
                key={place.id}
                position={[place.lat, place.lon]}
                icon={buildIcon(activeCat.color)}
                ref={(ref) => { if (ref) markerRefs.current[place.id] = ref; }}
                eventHandlers={{ click: () => handleSelectPlace(place) }}
              >
                <Popup>
                  <div className="nm-popup">
                    <strong>{activeCat.icon} {place.name}</strong>
                    {place.address && <p className="nm-popup-addr">📌 {place.address}</p>}
                    <div className="nm-popup-meta">
                      <span className="nm-dist-badge">📏 {place.distLabel}</span>
                      {place.phone && <span>📞 {place.phone}</span>}
                      {place.openingHours && <span>🕐 {place.openingHours}</span>}
                    </div>
                    <button className="nm-popup-btn" onClick={() => handleAskTara(place)}>
                      🤖 Ask Tara about this place
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        ) : (
          <div className="nm-map nm-map-loading">
            <div className="nm-spinner" />
            <p>Detecting your location…</p>
          </div>
        )}
      </div>

      {/* Status bar */}
      <div className="nm-results-bar">
        <span className="nm-results-count">
          {loading
            ? `⏳ Searching ${activeCat.label} within ${activeCat.radius / 1000} km…`
            : error
            ? '⚠️ Could not load'
            : `${places.length} place${places.length !== 1 ? 's' : ''} found within ${activeCat.radius / 1000} km`}
        </span>
        <span className="nm-results-cat" style={{ background: `${activeCat.color}18`, color: activeCat.color }}>
          {activeCat.icon} {activeCat.label}
        </span>
      </div>

      {/* Error with retry */}
      {error && !loading && (
        <div className="nm-error-bar">
          <span>{error}</span>
          <button onClick={() => { cache.current = {}; fetchPlaces(activeCategory, userLocation); }}>
            🔄 Retry
          </button>
        </div>
      )}

      {/* Loading skeletons */}
      {loading && (
        <div className="nm-list">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="nm-list-item nm-skeleton">
              <div className="nm-list-index" style={{ background: activeCat.color, opacity: 0.3 }}>{i}</div>
              <div className="nm-list-info">
                <div className="nm-skeleton-line nm-skeleton-title" />
                <div className="nm-skeleton-line nm-skeleton-sub" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Results list */}
      {!loading && (
        <div className="nm-list">
          {places.length === 0 && !error && (
            <div className="nm-empty">
              <span>🔍</span>
              <p>No {activeCat.label} found within {activeCat.radius / 1000} km.</p>
              <small>Try allowing location access or switch to a different category.</small>
            </div>
          )}

          {places.map((place, i) => (
            <div
              key={place.id}
              className={`nm-list-item ${selectedPlace?.id === place.id ? 'selected' : ''}`}
              onClick={() => handleSelectPlace(place)}
            >
              <div className="nm-list-index" style={{ background: activeCat.color }}>{i + 1}</div>
              <div className="nm-list-info">
                <div className="nm-list-name">{activeCat.icon} {place.name}</div>
                <div className="nm-list-meta">
                  <span className="nm-dist-pill">📏 {place.distLabel}</span>
                  {place.address && <span className="nm-list-address">{place.address}</span>}
                  {place.phone && <span className="nm-list-phone">📞 {place.phone}</span>}
                </div>
              </div>
              <div className="nm-list-actions">
                <button
                  className="nm-list-ask-btn"
                  title="Ask Tara"
                  onClick={(e) => { e.stopPropagation(); handleSelectPlace(place); handleAskTara(place); }}
                >
                  🤖 Ask Tara
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tara banner when a place is selected */}
      {selectedPlace && !loading && (
        <div className="nm-tara-banner">
          <div className="nm-tara-avatar">⭐</div>
          <div className="nm-tara-text">
            <strong>TARA says:</strong>{' '}
            I've noted <em>{selectedPlace.name}</em> ({selectedPlace.distLabel} away).
            Click <strong>Ask Tara</strong> for personalised guidance on how this place can help you!
          </div>
        </div>
      )}
    </div>
  );
}
