const CartSummary = ({ subtotal, discount = 0, shipping = "Free" }) => {
  const total = subtotal - discount;

  return (
    <div className="bg-yellow-100 rounded-xl p-6 w-full max-w-md mx-auto shadow-md">
      <h2 className="text-lg font-bold mb-4">Cart Total</h2>
      <div className="flex justify-between mb-2">
        <span>Cart Subtotal</span>
        <span className="font-bold">${subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-between mb-2">
        <span>Delivery Fee</span>
        <span>{shipping}</span>
      </div>
      <div className="flex justify-between mb-4">
        <span>Discount</span>
        <span className="text-red-600">-${discount.toFixed(2)}</span>
      </div>
      <div className="flex justify-between mb-4 text-lg font-bold">
        <span>Cart Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
      <button
        type="button"
        className="w-full bg-white text-black py-2 rounded-full hover:bg-gray-200 transition"
      >
        Proceed To Checkout
      </button>
    </div>
  );
};

export default CartSummary;
