import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-50 text-center">
      <h1 className="text-2xl font-bold hover:text-gray-200">Tara sa Shappy</h1>

      <div className="flex gap-6 items-center ">
        <Link to="/" className="hover:underline text-2xl">
          Home
        </Link>
        <Link to="/cart" className="relative text-2xl">
          🛒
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
