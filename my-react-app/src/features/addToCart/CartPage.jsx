import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { placeOrder } from "../products/productSlice";
import { removeFromCart, clearCart, updateQuantity } from "./cartSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Checkout from "../../pages/Orders/CheckOut";

const CartPage = () => {
  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [address, setAddress] = useState(user.address || "");

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">🛒 Your Cart</h2>
      {items.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 items-center border-b py-3"
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <h4 className="font-bold">{item.name}</h4>
                <p>₹{item.price}</p>
                <input
                  type="number"
                  value={item.quantity}
                  min={1}
                  className="w-16 border px-2"
                  onChange={(e) =>
                    dispatch(
                      updateQuantity({
                        id: item.id,
                        quantity: Number(e.target.value),
                      })
                    )
                  }
                />
              </div>
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-red-600"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-6">
            <label className="block font-medium mb-1">Delivery Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border p-2 rounded"
              rows={3}
              required
            />
          </div>

          <div className="mt-4 text-lg font-semibold">Total: ₹{total}</div>
          <button
            onClick={() => {
              setShowCheckout(true);
            }}
            className="w-full bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 rounded"
          >
            Order Now
          </button>
        </>
      )}
      {showCheckout && <Checkout onClose={() => setShowCheckout(false)} />}
    </div>
  );
};

export default CartPage;
