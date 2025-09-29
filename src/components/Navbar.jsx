import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-md">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold">
        MyShop
      </Link>

      {/* Links */}
      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/cart" className="relative">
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
