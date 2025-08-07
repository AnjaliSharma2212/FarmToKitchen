import { useDispatch, useSelector } from "react-redux";
import { addToCart, updateCart } from "../../pages/Orders/cartSlice";
import { toast } from "react-toastify";

const AddToCartButton = ({ product }) => {
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.auth.user.uid);
  const cartItems = useSelector((state) => state.cart.items);

  const handleAdd = () => {
    dispatch(addToCart(product));
    dispatch(
      updateCart({
        userId,
        cartItems: [...cartItems, { ...product, quantity: 1 }],
      })
    );
    toast.success("Added To cart");
  };

  return (
    <button
      onClick={handleAdd}
      className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700"
    >
      Add to Cart
    </button>
  );
};
export default AddToCartButton;
