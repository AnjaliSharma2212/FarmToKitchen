import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct, fetchProducts, updateProduct } from "./productSlice";
import LoadingSpinner from "../../components/LoaderSpinner";
import Checkout from "../../pages/Orders/CheckOut";
import { addToCart } from "../addToCart/cartSlice";
import { useNavigate } from "react-router-dom";
import { fetchCategories } from "../category/categorySlice";
import CategoryList from "../category/Category";

import { Heart } from "lucide-react"; // optional for heart icon
import { toast } from "react-toastify"; // if you're using toast
import {
  fetchWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../../wishlist/wishlistSlice";

const ProductList = ({ role, selectedCategory }) => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.product);
  const { user } = useSelector((state) => state.auth);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const navigate = useNavigate();
  const { categories } = useSelector((state) => state.category);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchWishlist(user.uid));
    }
  }, [dispatch, user]);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const startEdit = (product) => {
    setEditingId(product.id);
    setEditForm(product);
  };

  const saveEdit = () => {
    dispatch(updateProduct({ id: editingId, updatedData: editForm }));
    setEditingId(null);
  };

  if (loading) return <LoadingSpinner />;
  const handleClick = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  <CategoryList
    role={role}
    selectedCategory={selectedCategory}
    onCategorySelect={(id) => setSelectedCategory(id)}
  />;
  const filteredProducts = selectedCategory
    ? products.filter((product) => product.categoryId === selectedCategory)
    : products;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 ">
      {showLoginPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg text-center max-w-sm w-full">
            <h2 className="text-lg font-semibold mb-4">Please log in first</h2>
            <button
              onClick={() => navigate("/auth")}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Go to Login
            </button>
            <button
              onClick={() => setShowLoginPrompt(false)}
              className="ml-2 text-gray-600 hover:underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      {/* Category Filter  */}
      <h2 className="text-2xl font-bold mb-4 text-center">
        {selectedCategory ? "Filtered Products" : "All Products"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length == 0 ? (
          <p className="text-xl text-center text-blue-500 m-9 bg-blue-100 border border-blue-300 rounded p-4">
            Sorry! <span>No products available for now.</span>
          </p>
        ) : (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition duration-300 overflow-hidden flex flex-col"
            >
              {/* Wishlist Button - top-right */}
              {role !== "farmer" && (
                <button
                  onClick={() => {
                    if (!user) return setShowLoginPrompt(true);

                    const isWishlisted = wishlistItems?.some(
                      (item) => item.productId === product.id
                    );

                    if (isWishlisted) {
                      const wishlistItem = wishlistItems.find(
                        (item) => item.productId === product.id
                      );
                      dispatch(removeFromWishlist(wishlistItem.id));
                      toast.info("Removed from wishlist");
                    } else {
                      dispatch(addToWishlist({ userId: user.uid, product }));
                      toast.success("Added to wishlist");
                    }
                  }}
                  className="relative bg-white rounded-lg shadow hover:shadow-lg transition duration-300 overflow-hidden flex flex-col"
                >
                  <Heart
                    className={` ${
                      wishlistItems?.some(
                        (item) => item.productId === product.id
                      )
                        ? "text-pink-600 fill-pink-600"
                        : "text-gray-500"
                    }`}
                  />
                </button>
              )}

              {/* Product Image */}
              <img
                src={product.image}
                alt={product.name}
                className="h-48 w-full object-cover"
                onClick={() => {
                  if (!user) return setShowLoginPrompt(true);
                  handleClick(product);
                }}
              />

              {/* Product Content */}
              <div className="p-4 flex flex-col justify-between flex-grow">
                {editingId === product.id ? (
                  <>
                    <input
                      className="input w-full"
                      value={editForm.name}
                      placeholder="Name"
                      onChange={(e) =>
                        setEditForm({ ...editForm, name: e.target.value })
                      }
                    />
                    <textarea
                      className="input w-full"
                      value={editForm.description}
                      placeholder="Description"
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          description: e.target.value,
                        })
                      }
                    />
                    <input
                      className="input w-full"
                      value={editForm.price}
                      placeholder="Price"
                      type="number"
                      onChange={(e) =>
                        setEditForm({ ...editForm, price: e.target.value })
                      }
                    />
                    <input
                      className="input w-full"
                      value={editForm.image}
                      placeholder="Image URL"
                      onChange={(e) =>
                        setEditForm({ ...editForm, image: e.target.value })
                      }
                    />
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={saveEdit}
                        className="flex-1 bg-blue-600 text-white py-2 rounded"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="flex-1 bg-gray-400 text-white py-2 rounded"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Name + Description */}
                    <div onClick={() => handleClick(product)}>
                      <h2 className="text-lg font-bold text-gray-800 truncate">
                        {product.name}
                      </h2>
                      <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Price + Rating */}
                    <div className="mt-3">
                      <p className="text-green-700 font-semibold text-lg">
                        ₹{product.price}
                      </p>
                      <div className="flex items-center mt-1">
                        <div className="bg-yellow-400 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">
                          ★
                        </div>
                        <span className="ml-1 text-sm text-gray-600">4.0</span>
                      </div>
                    </div>

                    {/* Consumer Actions */}
                    {role !== "farmer" && (
                      <div className="mt-4 space-y-2">
                        <button
                          onClick={() => {
                            if (!user) return setShowLoginPrompt(true);
                            dispatch(
                              addToCart({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                imageUrl: product.image,
                                farmerUid: product.farmerUid,
                              })
                            );
                          }}
                          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded"
                        >
                          Add to Cart
                        </button>

                        <button
                          onClick={() => {
                            if (!user) return setShowLoginPrompt(true);
                            setSelectedProduct(product);
                            setShowCheckout(true);
                          }}
                          className="w-full bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 rounded"
                        >
                          Order Now
                        </button>
                      </div>
                    )}

                    {/* Farmer Actions */}
                    {role === "farmer" && (
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => startEdit(product)}
                          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => dispatch(deleteProduct(product.id))}
                          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
              <button
                onClick={() => {
                  if (!user) return setShowLoginPrompt(true);
                  navigate(`/chat/${product.farmerUid}`, {
                    state: {
                      farmerUid: product.farmerUid,
                      productName: product.name,
                    },
                  });
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded"
              >
                Message Farmer
              </button>
            </div>
          ))
        )}
      </div>

      {/* Checkout Drawer/Popup */}
      {showCheckout && selectedProduct && (
        <Checkout
          product={selectedProduct}
          onClose={() => {
            setShowCheckout(false);
            setSelectedProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default ProductList;
