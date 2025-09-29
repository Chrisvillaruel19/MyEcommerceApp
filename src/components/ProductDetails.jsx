import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails({ addToCart }) {
  const { id } = useParams(); // Get product ID from URL
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading product details...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Product Title */}
      <h2 className="text-3xl font-bold mb-4">{product.title}</h2>

      {/* Flex Layout: Image + Details */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Image */}
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full md:w-1/2 h-80 object-cover rounded"
        />

        {/* Product Info */}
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
            <span className="font-bold">Discount:</span> {product.discountPercentage}%
          </p>
          <p className="text-lg">
            <span className="font-bold">Rating:</span> ⭐ {product.rating}
          </p>

          {/* Price */}
          <p className="text-2xl font-bold mt-4 text-green-600">
            ${product.price}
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
    </div>
  );
}

export default ProductDetails;
