// src/pages/WishlistPage.jsx

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import { fetchWishlist, removeFromWishlist } from "./wishlistSlice";

const WishlistPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { items, loading } = useSelector((state) => state.wishlist);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchWishlist(user.uid));
    }
  }, [dispatch, user]);

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
    toast.info("Removed from wishlist");
  };

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-green-800">Your Wishlist</h2>

      {loading ? (
        <p>Loading...</p>
      ) : items.length === 0 ? (
        <p className="text-gray-500">No items in your wishlist.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((item) => {
            const { id, productData } = item;
            return (
              <div
                key={id}
                className="border rounded-lg p-4 shadow hover:shadow-md transition bg-white"
              >
                <img
                  src={productData.image || "/placeholder.jpg"}
                  alt={productData.name}
                  className="w-full h-40 object-cover rounded"
                />
                <h3 className="text-lg font-semibold mt-2">
                  {productData.name}
                </h3>
                <p className="text-green-600 font-bold">₹{productData.price}</p>
                <div className="mt-2 flex justify-between">
                  <button
                    onClick={() => handleRemove(id)}
                    className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
