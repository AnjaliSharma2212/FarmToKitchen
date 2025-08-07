import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import {
  deleteOrder,
  fetchOrders,
  updateOrder,
  updateProduct,
} from "../../features/products/productSlice";
import { motion } from "framer-motion";
import { Truck, Home, Package } from "lucide-react";
import ChatBox from "../../chat/ChatBot";

const ConsumerDashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { orders } = useSelector((state) => state.orders);
  const dispatch = useDispatch();
  const [showChat, setShowChat] = useState(false);
  const [selectedFarmerId, setSelectedFarmerId] = useState(null);

  const getStatusStep = (status) => {
    switch (status) {
      case "Pending":
        return 1;
      case "Reached":
        return 2;
      case "Delivered":
        return 3;
      default:
        return 0;
    }
  };

  console.log("showChat:", showChat);
  console.log("selectedFarmerId:", selectedFarmerId);

  const handleCancelOrder = (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );
    if (confirmCancel) {
      dispatch(deleteOrder(orderId));
    }
  };

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchOrders(user.uid));
    }
  }, [user?.uid, dispatch]);

  return (
    <>
      <div className="p-4 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-center text-green-700">
          Welcome, {user.name || "Consumer"} 😊😊!!
        </h1>

        <div className="p-4">
          <h2 className="text-xl font-bold text-center mb-6">
            My Orders Status
          </h2>

          {orders.map((order) => {
            const currentStep = getStatusStep(order.status);

            return (
              <div
                key={order.id}
                className="border border-gray-300 p-4 rounded-lg mb-6 shadow-md"
              >
                <p className="mb-2">
                  <strong>Status:</strong> {order.status}
                </p>
                <p className="mb-2">
                  <strong>Address:</strong> {order.address}
                </p>
                <p className="mb-4">
                  <strong>Total:</strong> ₹{order.total}
                </p>
                {order.status === "Delivered" && !order.rating && (
                  <div className="mt-4">
                    <label className="block mb-1 font-semibold">
                      Rate your order:
                    </label>
                    <select
                      onChange={(e) => {
                        const value = parseInt(e.target.value);

                        dispatch(
                          updateOrder({
                            id: order.id,
                            updatedData: { rating: value },
                          })
                        );
                      }}
                      className="border px-2 py-1 rounded"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Choose Rating
                      </option>
                      {[1, 2, 3, 4, 5].map((val) => (
                        <option key={val} value={val}>
                          {"⭐".repeat(val)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* 🚚 Truck-Style Progress Bar with lucide-react */}
                <div className="flex justify-between items-center mb-4 relative">
                  {/* Step 1: Box */}
                  <div className="flex flex-col items-center z-10">
                    <Package
                      className={`w-6 h-6 ${
                        currentStep >= 1 ? "text-green-600" : "text-gray-400"
                      }`}
                    />
                    <span className="text-sm mt-1">Packed</span>
                  </div>

                  {/* Line 1 */}
                  <div
                    className={`h-1 w-1/3 ${
                      currentStep >= 2 ? "bg-green-600" : "bg-gray-300"
                    }`}
                  ></div>

                  {/* Step 2: Truck */}
                  <div className="flex flex-col items-center z-10">
                    <Truck
                      className={`w-6 h-6 ${
                        currentStep >= 2 ? "text-green-600" : "text-gray-400"
                      }`}
                    />
                    <span className="text-sm mt-1">In Transit</span>
                  </div>

                  {/* Line 2 */}
                  <div
                    className={`h-1 w-1/3 ${
                      currentStep === 3 ? "bg-green-600" : "bg-gray-300"
                    }`}
                  ></div>

                  {/* Step 3: Home */}
                  <div className="flex flex-col items-center z-10">
                    <Home
                      className={`w-6 h-6 ${
                        currentStep === 3 ? "text-green-600" : "text-gray-400"
                      }`}
                    />
                    <span className="text-sm mt-1">Delivered</span>
                  </div>
                </div>

                {/* Items List */}
                <div>
                  <h4 className="font-semibold mb-1">Items:</h4>
                  {order.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 mb-2 border-b pb-2"
                    >
                      {" "}
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded"
                      />
                      <div>
                        <p>{item.name}</p>
                        <p className="text-sm text-gray-600">
                          Qty: {item.quantity}
                        </p>

                        <button
                          onClick={() => {
                            setSelectedFarmerId(item.farmerUid);
                            setShowChat(true);
                          }}
                          className="text-md text-blue-600 p-2 bg-green-300"
                        >
                          Chat with Farmer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                {order.rating && (
                  <p className="mt-2 text-yellow-500">
                    You rated: {"⭐".repeat(order.rating)}
                  </p>
                )}
                {/* Cancel Button */}
                {order.status !== "Delivered" && (
                  <button
                    onClick={() => handleCancelOrder(order.id)}
                    className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Cancel Order
                  </button>
                )}
                {/* ❌ Cancel Button - Hide if Delivered */}
              </div>
            );
          })}
          {showChat && selectedFarmerId && (
            <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
              <div className="relative bg-white rounded-lg p-4 w-full max-w-md shadow-lg">
                <button
                  onClick={() => {
                    setShowChat(false);
                    setSelectedFarmerId(null);
                  }}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                >
                  ✖
                </button>
                <ChatBox farmerId={selectedFarmerId} />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ConsumerDashboard;
