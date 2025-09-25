import { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import SpaceCard from './SpaceCard';
import FeaturedSpaces from './FeaturedSpaces';   
import spacesData from '../data/spaces';

const HomePage = () => {
  // search term input
  const [searchTerm, setSearchTerm] = useState('');
  // filter type (all, budget, top rated, etc.)
  const [filter, setFilter] = useState('all');
  // background index for slideshow
  const [currentBg, setCurrentBg] = useState(0);
  // check if hovered (used in featured spaces)
  const [isHovered, setIsHovered] = useState(false);

  // backgrounds for hero section slideshow
  const backgrounds = ['/assets/cafe1.jpg', '/assets/cafe2.jpg', '/assets/cafe3.jpg'];

  // change background every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => setCurrentBg(i => (i + 1) % backgrounds.length), 5000);
    return () => clearInterval(timer);
  }, [backgrounds.length]);

  // check if user is searching
  const isSearching = searchTerm.trim().length > 0;

  // filter and sort spaces
  const filteredSpaces = spacesData
    .filter(s =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.location.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(s =>
      filter === 'budget' ? s.price <= 200 :
      filter === 'cafe' ? /cafe|restaurant/i.test(s.name) :
      filter === 'top' ? s.rating >= 4.5 :
      filter === 'near' ? s.location.toLowerCase().includes("lipa") : true
    )
    .sort((a, b) =>
      filter === 'top' ? b.rating - a.rating :
      filter === 'budget' ? a.price - b.price : 0
    );

  // filter options
  const filters = [
    { key: 'all', label: 'All' },
    { key: 'budget', label: 'Budget Friendly' },
    { key: 'cafe', label: 'Cafe/Restaurants' },
    { key: 'top', label: 'Top Rated' },
    { key: 'near', label: 'Near' }
  ];

  return (
    <div className="min-vh-100">
      {/* hero section with slideshow background */}
      <div
        className="position-relative d-flex flex-column align-items-center justify-content-center text-white text-center"
        style={{
          height: isSearching ? '30vh' : '100vh',
          background: isSearching
            ? 'rgba(0, 0, 0, 1)'
            : `linear-gradient(rgba(0,0,0,0.4), rgba(0, 0, 0, 1)), url(${backgrounds[currentBg]}) center/cover`,
          transition: 'all 0.8s ease'
        }}
      >
        <div className="container">
          {/* title + subtitle only show when not searching */}
          {!isSearching && (
            <>
              <h1 className="display-3 fw-bold mb-4">Find Your Study Space</h1>
              <p className="fs-4 mb-5 opacity-90">Chill. Study. Repeat.</p>
            </>
          )}

          {/* search bar */}
          <div
            style={{
              paddingTop: isSearching ? '100px' : '0',
              transform: isSearching ? 'translateY(-20px)' : 'translateY(0)',
              transition: 'all 0.6s ease'
            }}
          >
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          </div>

          {/* filter buttons */}
          <div className="d-flex justify-content-center gap-2 mt-3">
            {filters.map(f => (
              <button
                key={f.key}
                className={`btn ${filter === f.key ? 'btn-primary' : 'btn-outline-light'}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* featured spaces only show when not searching */}
      {!isSearching && (
        <FeaturedSpaces spacesData={spacesData} isHovered={isHovered} setIsHovered={setIsHovered} />
      )}

      {/* search results / available spaces */}
      <div className="container py-5">
        <h2 className="text-center mb-5 fw-bold">
          {isSearching ? 'Search Results' : 'Available Spaces'}
        </h2>
        <div className="row g-4">
          {filteredSpaces.length ? (
            filteredSpaces.map(s => (
              <div key={s.id} className="col-lg-4 col-md-6">
                <SpaceCard space={s} />
              </div>
            ))
          ) : (
            <div className="text-center py-5">
              <h3 className="text-muted">No spaces found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
