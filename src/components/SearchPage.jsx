import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function SearchPage({ addToCart }) {
  const { query } = useParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(Boolean(query));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(
      `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch search results");
        return res.json();
      })
      .then((data) => {
        setResults(data.products || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Error fetching search results");
        setLoading(false);
      });
  }, [query]);

  if (!query)
    return <p>Type a search in the product list to look for products.</p>;
  if (loading) return <p>Loading search results...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Search Results for "{query}"</h2>
      {results.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {results.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchPage;
