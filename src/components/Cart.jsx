function Cart({ cart, removeFromCart, checkout }) {
  // Calculate total price
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="border p-4 mb-2 flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <img src={item.thumbnail} alt={item.title} className="w-20 h-20 object-cover" />
                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p>${item.price}</p>
                </div>
              </div>

              {/* Remove button */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))}

          {/* Total Section */}
          <div className="mt-4 p-4 border-t flex justify-between items-center">
            <h3 className="text-lg font-bold">Total:</h3>
            <p className="text-lg font-semibold">${totalPrice.toFixed(2)}</p>
          </div>

          {/* Checkout Button */}
          <button
            onClick={checkout}
            className="bg-green-500 text-white px-4 py-2 mt-4 rounded"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
