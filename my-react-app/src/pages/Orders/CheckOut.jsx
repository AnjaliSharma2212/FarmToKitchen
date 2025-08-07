// // components/Checkout.jsx
// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import { toast } from "react-toastify";
// import { placeOrder } from "../../features/products/productSlice";

// const Checkout = ({ product, onClose }) => {
//   const dispatch = useDispatch();
//   const { user } = useSelector((state) => state.auth);
//   const [quantity, setQuantity] = useState(1);
//   const [address, setAddress] = useState(user?.address || "");

//   const handleQuantityChange = (amount) => {
//     setQuantity((prev) => Math.max(1, prev + amount));
//   };

//   const handlePlaceOrder = () => {
//     if (!address.trim()) {
//       toast.error("Please enter a valid address.");
//       return;
//     }

//     dispatch(
//       placeOrder({
//         productId: product.id,
//         consumerId: user.uid,
//         farmerId: product.farmerUid,
//         quantity,
//         address, // ✅ include address in order
//       })
//     );
//     toast.success("Order placed!");
//     onClose();
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
//       <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
//         <h2 className="text-xl font-semibold mb-4">Checkout</h2>
//         {/* 🖼️ Product Image */}
//         <img
//           src={product.image || product.imageUrl}
//           alt={product.name}
//           className="w-full h-48 object-cover rounded mb-4"
//         />
//         <div className="mb-2">
//           <p className="text-gray-700 font-medium">{product.name}</p>
//           <p className="text-sm text-gray-500">{product.description}</p>
//           <p className="text-green-700 font-bold">₹{product.price}</p>
//         </div>

//         <div className="flex items-center mb-4 gap-2">
//           <button
//             onClick={() => handleQuantityChange(-1)}
//             className="px-3 py-1 bg-gray-200 rounded"
//           >
//             -
//           </button>
//           <span>{quantity}</span>
//           <button
//             onClick={() => handleQuantityChange(1)}
//             className="px-3 py-1 bg-gray-200 rounded"
//           >
//             +
//           </button>
//         </div>

//         <div className="mb-4">
//           <label className="block mb-1 font-semibold text-sm">
//             Delivery Address
//           </label>
//           <textarea
//             value={address}
//             onChange={(e) => setAddress(e.target.value)}
//             className="w-full border border-gray-300 rounded p-2 text-sm"
//             placeholder="Enter delivery address"
//             rows={3}
//           />
//         </div>

//         <div className="mb-4 font-semibold">
//           Total: ₹{product.price * quantity}
//         </div>

//         <div className="flex justify-end gap-2">
//           <button
//             onClick={onClose}
//             className="bg-gray-300 text-black px-4 py-1 rounded"
//           >
//             Cancel
//           </button>

//           <button
//             onClick={handlePlaceOrder}
//             className="bg-green-600 text-white px-4 py-1 rounded"
//           >
//             Place Order
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Checkout;

import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { database } from "../../services/firebase";
import { ref, push } from "firebase/database";
import { toast } from "react-toastify";
import { handleRazorpayPayment } from "../../utils/razorpayUtils"; // Razorpay handler
import { clearCart } from "../../features/addToCart/cartSlice";

const Checkout = ({ onClose }) => {
  const { user } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.items);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [address, setAddress] = useState(user?.address || "");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [pincode, setPincode] = useState();
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = (paymentId = null) => {
    const orderRef = ref(database, "orders");
    const order = {
      consumerId: user.uid,
      farmerId: cartItems[0]?.farmerId || "unknown",
      items: cartItems,
      address,
      pincode,
      total: totalAmount,
      status: "pending",
      paymentMethod,
      isPaid: paymentMethod === "online",
      paymentId: paymentId || null,
      createdAt: new Date().toISOString(),
    };

    push(orderRef, order);
    dispatch(clearCart());
    toast.success("Order placed successfully!");
    navigate("/orders");
  };

  const handlePlaceOrder = () => {
    if (!address || !pincode)
      return toast.error("Please enter a valid address");

    if (paymentMethod === "cod") {
      placeOrder();
    } else {
      handleRazorpayPayment({
        amount: totalAmount,
        user,
        cartItems,
        onSuccess: (res) => {
          placeOrder(res.razorpay_payment_id);
        },
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow max-w-xl w-full">
        <h2 className="text-2xl font-bold mb-4 text-green-700">Checkout</h2>

        {/* Address */}
        <label className="block mb-2 font-medium">Delivery Address:</label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows="3"
          className="w-full p-3 border border-gray-300 rounded mb-6"
          placeholder="Enter delivery address..."
        />
        <label>Pincode:</label>
        <input
          type="number"
          value={pincode}
          placeholder="Enter pincode"
          className="w-full p-3 border border-gray-300 rounded mb-6"
          onChange={(e) => setPincode(e.target.value)}
        />

        {/* Payment Method */}
        <label className="block mb-2 font-medium">Payment Method:</label>
        <div className="flex items-center gap-6 mb-6">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="online"
              checked={paymentMethod === "online"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Online Wallet (Razorpay)
          </label>
        </div>

        {/* Order Summary */}
        <div className="mb-6 border-t pt-4">
          <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
          {cartItems.map((item, i) => (
            <div key={i} className="flex justify-between mb-1">
              <span>
                {item.name} X {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <div className="font-bold mt-2 text-green-800">
            Total: ₹{totalAmount}
          </div>
        </div>

        <button
          onClick={handlePlaceOrder}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded w-full font-bold"
        >
          {paymentMethod === "cod" ? "Place Order" : "Pay & Place Order"}
        </button>
        <button
          onClick={onClose}
          className="bg-gray-300 hover:bg-gray-400 text-black px-6 py-2 rounded mr-4"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default Checkout;
