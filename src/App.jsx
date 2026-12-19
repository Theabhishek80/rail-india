import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { ArrowUpRight, Bookmark, ChevronRight, Compass, Film, Globe2, MapPin, Play, Search, Sparkles, X } from 'lucide-react';
import { places } from './places.js';

const markerIcon = L.divIcon({
  className: 'place-marker-wrap',
  html: '<div class="place-marker"><span></span></div>',
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

function FlyToPlace({ place }) {
  const map = useMap();
  useEffect(() => {
    if (place) map.flyTo([place.lat, place.lng], 8, { duration: 1.15 });
  }, [map, place]);
  return null;
}

function VideoModal({ place, onClose }) {
  const [playing, setPlaying] = useState(Boolean(place.videoId));
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="video-modal" role="dialog" aria-modal="true" aria-label={`${place.name} video`}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X size={19} /></button>
        <div className="video-frame">
          {place.videoId && playing ? (
            <iframe src={`https://www.youtube-nocookie.com/embed/${place.videoId}?autoplay=1&rel=0`} title={place.videoTitle || place.name} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          ) : (
            <div className="video-fallback" style={{ backgroundImage: `linear-gradient(0deg,rgba(5,13,22,.82),rgba(5,13,22,.2)),url(${place.image})` }}>
              <div className="fallback-copy"><span className="eyebrow">DISCOVER {place.city.toUpperCase()}</span><h2>{place.name}</h2><p>Find a travel film and explore this destination.</p><a className="youtube-button" href={`https://www.youtube.com/results?search_query=${encodeURIComponent(place.videoSearch)}`} target="_blank" rel="noreferrer"><Play size={16} fill="currentColor" /> Find videos on YouTube <ArrowUpRight size={15} /></a></div>
            </div>
          )}
        </div>
        <div className="modal-details">
          <div><span className="eyebrow">{place.category}</span><h2>{place.name}</h2><p><MapPin size={14} /> {place.city}, {place.state}</p></div>
          <span className="place-tag">{place.tag}</span>
        </div>
        <p className="modal-description">{place.description}</p>
        {place.videoId && <a className="source-link" href={`https://www.youtube.com/watch?v=${place.videoId}`} target="_blank" rel="noreferrer">Watch on YouTube <ArrowUpRight size={13} /></a>}
      </section>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All places');
  const [saved, setSaved] = useState([]);
  const filters = ['All places', 'Heritage', 'Spiritual', 'Cities'];

  const visiblePlaces = useMemo(() => places.filter((place) => {
    const normalizedQuery = query.toLowerCase();
    const matchesQuery = `${place.name} ${place.city} ${place.state}`.toLowerCase().includes(normalizedQuery);
    const matchesFilter = activeFilter === 'All places' ||
      (activeFilter === 'Heritage' && /heritage|historic|architecture|palace|monument/i.test(place.category)) ||
      (activeFilter === 'Spiritual' && /spiritual|riverfront/i.test(place.category)) ||
      (activeFilter === 'Cities' && ['Delhi', 'Jaipur', 'Mumbai', 'Varanasi', 'Amritsar', 'Mysuru', 'Hyderabad'].includes(place.city));
    return matchesQuery && matchesFilter;
  }), [query, activeFilter]);

  const toggleSaved = (id) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark"><Compass size={20} /></span><span>railpulse<span className="brand-dot">.</span><small>INDIA, IN EVERY FRAME</small></span></a>
        <nav className="top-nav"><a className="nav-active" href="#explore">Explore</a><a href="#places">Destinations</a><a href="#about">About</a></nav>
        <button className="saved-button" onClick={() => { setActiveFilter('All places'); setQuery(''); }}><Bookmark size={15} /> Saved <span>{saved.length}</span></button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><span className="live-dot" /> A MAP OF STORIES</span>
          <h1>India is not just<br />a place. It's a <em>journey.</em></h1>
          <p>Tap a destination. Discover its stories, colours and places through moving pictures.</p>
          <a className="explore-cta" href="#explore">Explore the map <ChevronRight size={17} /></a>
        </div>
        <div className="hero-aside"><span className="hero-index">01 <i>/ 08</i></span><div className="hero-line" /><span className="hero-aside-text">A LITTLE CLOSER<br />TO EVERYWHERE</span></div>
        <div className="hero-image" />
      </section>

      <section className="explore-section" id="explore">
        <div className="section-heading"><div><span className="eyebrow">THE INTERACTIVE ATLAS</span><h2>Find your <em>somewhere.</em></h2></div><div className="map-hint"><span className="hint-pulse" /> SELECT A PIN TO PLAY A STORY</div></div>
        <div className="explore-grid">
          <div className="map-card">
            <div className="map-topline"><span><Globe2 size={15} /> INDIA · DESTINATION MAP</span><span className="map-count">{visiblePlaces.length.toString().padStart(2, '0')} PLACES</span></div>
            <MapContainer center={[22.8, 79.1]} zoom={4.65} minZoom={4} maxZoom={12} scrollWheelZoom zoomControl className="india-map">
              <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; CARTO' url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
              <FlyToPlace place={selected} />
              {visiblePlaces.map((place) => <Marker key={place.id} position={[place.lat, place.lng]} icon={markerIcon} eventHandlers={{ click: () => setSelected(place) }}><Popup><strong>{place.name}</strong><br />{place.city}<br /><button className="popup-action" onClick={() => setSelected(place)}>Watch story →</button></Popup></Marker>)}
            </MapContainer>
            <div className="map-legend"><span><i className="legend-pin" /> FEATURED PLACE</span><span><i className="legend-line" /> EXPLORE BY CLICKING</span></div>
          </div>
          <aside className="places-panel" id="places">
            <div className="places-panel-head"><div><span className="eyebrow">CURATED FOR YOU</span><h3>Popular places</h3></div><span className="places-total">{String(places.length).padStart(2, '0')}</span></div>
            <label className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a place or city" /><kbd>/</kbd></label>
            <div className="filter-row">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? 'filter active' : 'filter'} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
            <div className="place-list">
              {visiblePlaces.map((place, index) => <article className={selected?.id === place.id ? 'place-row selected' : 'place-row'} key={place.id} onClick={() => setSelected(place)}>
                <div className="place-thumb" style={{ backgroundImage: `url(${place.image})` }}><span>{String(index + 1).padStart(2, '0')}</span></div>
                <div className="place-row-copy"><h4>{place.name}</h4><p>{place.city}, {place.state}</p><span className="place-category">{place.category}</span></div>
                <button className={saved.includes(place.id) ? 'save-icon is-saved' : 'save-icon'} aria-label="Save place" onClick={(event) => { event.stopPropagation(); toggleSaved(place.id); }}><Bookmark size={15} fill={saved.includes(place.id) ? 'currentColor' : 'none'} /></button>
                <ChevronRight className="row-arrow" size={16} />
              </article>)}
              {visiblePlaces.length === 0 && <div className="empty-state">No places found. Try another search.</div>}
            </div>
            <div className="panel-foot"><Sparkles size={14} /> MORE OF INDIA, ONE STORY AT A TIME</div>
          </aside>
        </div>
      </section>

      <section className="featured-strip" id="about">
        <div><span className="eyebrow">A DIFFERENT WAY TO EXPLORE</span><h2>Every pin has a <em>story.</em></h2><p>From timeless monuments to living riverfronts, discover India through short films and destination notes.</p></div>
        <div className="strip-stat"><Film size={22} /><strong>08</strong><span>PLACES TO EXPLORE</span></div>
        <div className="strip-stat"><MapPin size={22} /><strong>01</strong><span>INTERACTIVE INDIA MAP</span></div>
      </section>
      <footer><span className="footer-brand">railpulse<span className="brand-dot">.</span></span><span>MADE FOR THE JOY OF DISCOVERY</span><span>Map data © OpenStreetMap contributors · Video content belongs to its respective creators</span></footer>
      {selected && <VideoModal place={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
