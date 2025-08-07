import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteOrder, fetchOrders } from "../../features/products/productSlice";
import LoadingSpinner from "../../components/LoaderSpinner";
import { useNavigate } from "react-router-dom";

const MyOrders = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { orders, loading } = useSelector((state) => state.orders);
  const navigate = useNavigate();
  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchOrders(user.uid));
    }
  }, [dispatch, user]);

  const handleClick = (item) => {
    navigate(`/product/${item.productId}`, {
      state: {
        product: {
          ...item,
          id: item.productId, // ensure id is set for ProductDetail
          image: item.imageUrl, // normalize to expected key
          farmLocation: item.farmLocation || "N/A", // fallback if missing
        },
      },
    });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-center">My Orders</h2>
      {loading && <LoadingSpinner />}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex justify-center align-center flex-col bg-white p-4 rounded hover:bg-green-200 shadow-md"
          >
            <h3 className="font-bold">Order #{order.id.slice(-6)}</h3>

            <p>
              Total: ₹
              {order.items.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
              )}
            </p>
            <p>Status: {order.status}</p>
            <ul className="text-sm mt-2">
              {order.items.map((item, i) => (
                <li key={i} className="cursor-pointer">
                  <div className="hover:bg-gray-100 p-2 rounded transition">
                    <p className="font-semibold">
                      {item.name} x {item.quantity} - ₹{item.price}
                    </p>
                    <p className="text-sm text-gray-500">
                      Placed on:{" "}
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString()
                        : "N/A"}
                    </p>
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded mt-1"
                      onClick={() => handleClick(item)}
                    />
                  </div>
                  {order.status !== "Delivered" && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // prevent triggering parent click
                        const confirmDelete = window.confirm(
                          "Are you sure you want to delete this order?"
                        );
                        if (confirmDelete) {
                          dispatch(deleteOrder(order.id));
                        }
                      }}
                      className="mt-2 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Cancel Order
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
