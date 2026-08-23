import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice } =
    useCart();

  // Empty cart
  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-3">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-5">
          You haven't added any products yet.
        </p>

        <Link
          to="/"
          className="bg-black text-white px-5 py-2 rounded-md hover:bg-gray-800"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      {/* Cart Items */}
      <div className="space-y-4">
        {items.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="flex items-center gap-5 border rounded-lg p-4 shadow-sm bg-white"
          >
            {/* Product Image */}
            <img
              src={product.image}
              alt={product.title}
              className="w-24 h-24 object-contain rounded-md bg-gray-100"
            />

            {/* Product Information */}
            <div className="flex-1">
              <p className="font-semibold text-lg">{product.title}</p>
              <p className="text-gray-500 mt-1">
                ${product.price.toFixed(2)}
              </p>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="w-8 h-8 border rounded-md hover:bg-gray-100"
              >
                -
              </button>

              <p className="font-medium">{quantity}</p>

              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="w-8 h-8 border rounded-md hover:bg-gray-100"
              >
                +
              </button>
            </div>

            {/* Item Total */}
            <p className="font-semibold w-24 text-right">
              ${(product.price * quantity).toFixed(2)}
            </p>

            {/* Remove */}
            <button
              onClick={() => removeFromCart(product.id)}
              className="text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="mt-8 border-t pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <button
          onClick={clearCart}
          className="border border-red-500 text-red-500 px-5 py-2 rounded-md hover:bg-red-500 hover:text-white"
        >
          Clear Cart
        </button>

        <div className="text-right">
          <p className="text-gray-500">Total</p>
          <p className="text-2xl font-bold">
            ${totalPrice.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cart;