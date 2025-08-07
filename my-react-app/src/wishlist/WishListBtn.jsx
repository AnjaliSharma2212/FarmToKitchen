import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToWishlist,
  removeFromWishlist,
} from "../../features/wishlist/wishlistSlice";

const WishlistButton = ({ product }) => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.wishlist);
  const { user } = useSelector((state) => state.auth);

  const isWished = items.some((item) => item.productId === product.id);

  const handleClick = () => {
    if (!user) return alert("Login required");
    if (isWished) {
      const wishItem = items.find((item) => item.productId === product.id);
      dispatch(removeFromWishlist(wishItem.id));
    } else {
      dispatch(addToWishlist({ userId: user.uid, product }));
    }
  };

  return (
    <button
      className={`px-2 py-1 border rounded ${
        isWished
          ? "bg-red-500 text-white"
          : "bg-white border-red-500 text-red-500"
      }`}
      onClick={handleClick}
    >
      {isWished ? "Remove from Wishlist ❤️" : "Add to Wishlist 🤍"}
    </button>
  );
};

export default WishlistButton;
