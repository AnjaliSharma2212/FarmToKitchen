import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchFarmerOrders,
  updateOrderStatus,
} from "../../features/products/productSlice";
import LoadingSpinner from "../../components/LoaderSpinner";
import FarmerChatBox from "../../chat/FarmerChatBox";
import { Link } from "react-router-dom";

const FarmerOrdersPage = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchFarmerOrders());
  }, [dispatch]);

  const handleStatusChange = (orderId, currentStatus) => {
    const nextStatus = currentStatus === "Pending" ? "Reached" : "Delivered";
    dispatch(updateOrderStatus({ orderId, newStatus: nextStatus }));
  };

  return (
    <div className="px-4 py-6 max-w-7xl mx-auto">
      <h2 className="text-3xl text-center font-bold mb-6 text-green-800">
        Farmer Orders
      </h2>

      {loading ? (
        <LoadingSpinner />
      ) : orders.length === 0 ? (
        <p className="text-center text-gray-600 mt-6">No Orders received yet</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="p-5 rounded-lg bg-white border shadow-sm hover:shadow-lg transform transition-all duration-300 ease-in-out hover:scale-[1.02]"
            >
              {" "}
              <div></div>
              <p className="text-gray-700 mb-1">
                <strong>Order ID:</strong> {order.id}
              </p>
              <p className="text-gray-700 mb-1">
                <strong>Status:</strong>{" "}
                <span
                  className={`px-2 py-1 rounded text-white ${
                    order.status === "Pending"
                      ? "bg-yellow-500"
                      : order.status === "Reached"
                      ? "bg-blue-500"
                      : "bg-green-600"
                  }`}
                >
                  {order.status}
                </span>
              </p>
              <p className="text-gray-700 mb-1">
                <strong>Address:</strong> {order.address}
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Total:</strong> ₹{order.total}
              </p>
              <div>
                <h4 className="font-semibold mb-2 text-gray-800">Items:</h4>
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 bg-gray-50 rounded p-2"
                    >
                      <Link
                        to={`/chat/${consumer.uid}`}
                        className="text-green-600 underline text-sm"
                      >
                        Chat with {consumer.name}
                      </Link>

                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {order.status !== "Delivered" && (
                <button
                  onClick={() => handleStatusChange(order.id, order.status)}
                  className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded transition"
                >
                  Mark as {order.status === "Pending" ? "Reached" : "Delivered"}
                </button>
              )}
              <p className="mt-3 text-sm text-gray-700">
                <strong>Progress:</strong>{" "}
                {order.status === "Pending"
                  ? "Packed"
                  : order.status === "Reached"
                  ? "In Transit"
                  : "Delivered"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FarmerOrdersPage;
