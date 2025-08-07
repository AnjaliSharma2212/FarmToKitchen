import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { update } from "firebase/database";
import { ref } from "firebase/database";
import { database } from "../../services/firebase";
import { toast } from "react-toastify";
import FarmerOrders from "./FarmerOrderPage";

const FarmerNotifications = () => {
  const dispatch = useDispatch();
  const { notifications } = useSelector((state) => state.product);

  const handleStatusChange = (orderId, newStatus) => {
    const orderRef = ref(database, `orders/${orderId}`);
    update(orderRef, { status: newStatus })
      .then(() => toast.success("Order status updated!"))
      .catch(() => toast.error("Failed to update order"));
  };

  if (notifications.length === 0) {
    return (
      <div className="p-4 text-sm text-gray-500">
        No new order notifications.
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      {notifications.map((order) => (
        <div key={order.id} className="bg-white shadow rounded p-3">
          <h4 className="font-semibold text-green-700">
            New Order from: {order.consumerId}
          </h4>
          <p>
            <strong>Address:</strong> {order.address}
          </p>
          <p>
            <strong>Status:</strong> {order.status}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <label className="text-sm">Update Status:</label>
            <select
              value={order.status}
              onChange={(e) => handleStatusChange(order.id, e.target.value)}
              className="border px-2 py-1 rounded"
            >
              <option value="Pending">Pending</option>
              <option value="Dispatched">Dispatched</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        </div>
      ))}

      <FarmerOrders />
    </div>
  );
};

export default FarmerNotifications;
