// pages/ProductDetail.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { addToCart } from "../addToCart/cartSlice";
import { useDispatch } from "react-redux";
import ChatBox from "../../chat/ChatBot";

const ProductDetail = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const product = location.state?.product;
  if (!state?.product) {
    return (
      <div className="text-center mt-10 text-red-600">
        Product not found.{" "}
        <button onClick={() => navigate("/dashboard")} className="underline">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img
        src={product.image || product.imageUrl}
        alt={product.name}
        className="w-full h-64 object-cover rounded-md mb-6"
      />
      <h2 className="text-3xl font-bold text-green-800 mb-2">{product.name}</h2>
      <p className="text-gray-700 text-lg mb-2">{product.description}</p>
      <p className="text-green-600 text-xl font-semibold mb-2">
        ₹ {product.price}
      </p>

      <p className="text-gray-600 mb-1">
        Location:{" "}
        <span className="font-medium">
          {product.farmLocation || product.location || "N/A"}
        </span>
      </p>
      <button
        onClick={() =>
          dispatch(
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              imageUrl: product.image,
              farmerUid: product.farmerUid,
            })
          )
        }
        className="bg-green-600 text-white px-4 p-2 m-2 rounded mt-2"
      >
        Add to Cart
      </button>
      <button
        className="p-2 bg-green-600 text-white px-4 m-auto rounded mt-2"
        onClick={() => navigate("/dashboard")}
      >
        Close
      </button>
      <ChatBox farmerId={product.farmerId} />
    </div>
  );
};

export default ProductDetail;
