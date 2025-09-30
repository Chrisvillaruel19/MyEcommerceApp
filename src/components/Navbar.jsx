import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar({ cartCount }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (searchQuery.trim() !== "") {
      navigate(`/search/${searchQuery.trim()}`);
      setSearchQuery("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex flex-wrap justify-between items-center sticky top-0 z-50 shadow-md">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold">
        MyShop
      </Link>

      {/* Links + Search */}
      <div className="flex gap-4 items-center flex-wrap">
        <Link to="/" className="hover:underline">
          Home
        </Link>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            className="px-2 py-1 rounded text-black"
          />
          <button
            onClick={handleSearch}
            className="bg-white text-blue-600 px-3 py-1 rounded font-semibold"
          >
            Search
          </button>
        </div>

        <Link to="/cart" className="relative hover:underline">
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
