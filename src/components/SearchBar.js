const SearchBar = ({ searchTerm, onSearchChange }) => (
  // container of search bar
  <div style={{ position: "relative", maxWidth: 500, margin: "0 auto 1rem" }}>
    {/* search icon inside input */}
    <img src="/assets/searchicon.jpg" alt="search"
      style={{ 
        position: "absolute", 
        top: "50%", 
        left: 12, 
        transform: "translateY(-50%)", 
        width: 32, 
        height: 32, 
        opacity: .7 
      }} 
    />
    {/* input field for searching */}
    <input
      type="text"
      placeholder="Search spaces..."
      value={searchTerm}
      onChange={e => onSearchChange(e.target.value)}
      style={{
        width: "100%",
        padding: "10px 15px 10px 50px", // padding with left space for icon
        borderRadius: 25, // rounded input
        border: "none",
        boxShadow: "0 2px 6px rgba(0,0,0,.1)" // subtle shadow
      }}
    />
  </div>
);

export default SearchBar;
