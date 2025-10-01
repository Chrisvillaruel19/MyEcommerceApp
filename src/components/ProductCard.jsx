import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  const imageSrc = product.thumbnail ?? product.images?.[0] ?? "";

  return (
    <div className="border rounded-lg p-4 shadow-md hover:shadow-lg transition bg-white flex flex-col">
      <img
        src={imageSrc}
        alt={product.title}
        className="w-full h-40 object-cover rounded mb-3"
      />
      <h3 className="text-lg font-semibold mb-1">{product.title}</h3>
      <p className="text-gray-600 mb-4">${Number(product.price).toFixed(2)}</p>

      <div className="mt-auto flex gap-2">
        <Link
          to={`/product/${product.id}`}
          className="flex-1 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition"
        >
          View Details
        </Link>
        <button
          onClick={() => addToCart(product)}
          className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          Addto Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
