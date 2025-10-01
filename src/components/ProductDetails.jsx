import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Error");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading product details...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4">{product.title}</h2>
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={product.thumbnail ?? product.images?.[0]}
          alt={product.title}
          className="w-full md:w-1/2 h-80 object-cover rounded"
        />
        <div className="flex-1">
          <p className="text-gray-600 mb-2">{product.description}</p>
          <p className="text-lg">
            <span className="font-bold">Brand:</span> {product.brand}
          </p>
          <p className="text-lg">
            <span className="font-bold">Category:</span> {product.category}
          </p>
          <p className="text-lg">
            <span className="font-bold">Stock:</span> {product.stock}
          </p>
          <p className="text-lg">
            <span className="font-bold">Discount:</span>{" "}
            {product.discountPercentage}%
          </p>
          <p className="text-lg">
            <span className="font-bold">Rating:</span> ⭐ {product.rating}
          </p>

          {/* Price */}
          <p className="text-2xl font-bold mt-4 text-green-600">
            ${Number(product.price).toFixed(2)}
          </p>

          {/* Add to Cart */}
          <button
            onClick={() => addToCart(product)}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Extra Images */}
      {Array.isArray(product.images) && product.images.length > 0 && (
        <div className="mt-6">
          <h3 className="text-xl font-bold mb-2">More Images</h3>
          <div className="flex gap-4 overflow-x-auto">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Extra ${index}`}
                className="w-32 h-32 object-cover rounded"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetails;
