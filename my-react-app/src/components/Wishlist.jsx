import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "../services/firebase";

const Wishlist = () => {
  const { user } = useSelector((state) => state.auth);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (!user) return;

    const wishlistRef = ref(database, `wishlists/${user.uid}`);
    onValue(wishlistRef, (snapshot) => {
      const data = snapshot.val() || {};
      const items = Object.keys(data).map((id) => ({ id, ...data[id] }));
      setWishlist(items);
    });
  }, [user]);
  const removeFromWishlist = (id) => {
    remove(ref(database, `wishlists/${user.uid}/${id}`));
  };
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">My Wishlist</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {wishlist.map((item) => (
          <div key={item.id} className="bg-white shadow p-4 rounded">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-cover rounded mb-2"
            />
            <h3 className="font-bold">{item.name}</h3>
            <p>{item.description}</p>
            <p className="text-green-600 font-semibold">₹{item.price}</p>
            <button
              onClick={() => removeFromWishlist(item.id)}
              className="text-red-500 underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
