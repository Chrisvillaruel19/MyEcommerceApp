import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

function SearchPage() {
  const { query } = useParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSearch = async () => {
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${query}`
        );
        const data = await res.json();
        setResults(data.products);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching search results:", err);
      }
    };

    fetchSearch();
  }, [query]);

  if (loading) return <p>Loading search results...</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Search Results for "{query}"</h2>
      {results.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchPage;
