import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import SearchPage from "./components/SearchPage";

function App() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState(null);

  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showMessage(`${product.title} added to cart!`, "success");
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showMessage("Item removed from cart.", "danger");
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const checkout = () => {
    setCart([]);
    showMessage("Checkout successfully!", "success");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />

      {/* Success/Error Message */}
      {message && (
        <div
          className={`text-center py-3 ${
            message.type === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        <Routes>
          <Route path="/" element={<ProductList addToCart={addToCart} />} />
          <Route
            path="/product/:id"
            element={<ProductDetails addToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
                checkout={checkout}
              />
            }
          />
          <Route
            path="/search"
            element={<SearchPage addToCart={addToCart} />}
          />
          <Route
            path="/search/:query"
            element={<SearchPage addToCart={addToCart} />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
