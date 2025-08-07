import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateQuantity, clearCart } from "./cartSlice";
import { placeOrder } from "../products/productSlice";

const CartDrawer = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [address, setAddress] = useState(user.address || "");
  const totalAmount = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    // Loop through items and place individual orders
    cartItems.forEach((item) => {
      dispatch(
        placeOrder({
          productId: item.id,
          consumerId: user.uid,
          farmerId: item.farmerUid,
          quantity: item.quantity,
          address: address || "Default Address",
        })
      );
    });
    dispatch(clearCart());
  };

  return (
    <div className="p-4">
      <h2 className="text-xl mb-4">Your Cart</h2>
      {cartItems.map((item) => (
        <div key={item.id} className="flex items-center gap-4 mb-2">
          <img src={item.imageUrl} className="w-16 h-16 object-cover rounded" />
          <div>
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <input
              type="number"
              value={item.quantity}
              onChange={(e) =>
                dispatch(
                  updateQuantity({ id: item.id, quantity: +e.target.value })
                )
              }
              className="w-16"
            />
            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="text-red-600 bg-yellow-800"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <div className="mt-4 font-bold">Total: ₹{totalAmount}</div>
      <input
        className="w-full mt-4 border px-2 py-1"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Enter delivery address"
      />
      <button
        onClick={handlePlaceOrder}
        className="mt-2 bg-green-600 text-white px-4 py-2 rounded"
      >
        Place Order
      </button>
    </div>
  );
};

export default CartDrawer;
