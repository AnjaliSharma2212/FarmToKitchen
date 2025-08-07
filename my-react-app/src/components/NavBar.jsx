import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import { useEffect, useState } from "react";
import {
  Heart,
  ListOrdered,
  LogOut,
  ShoppingCart,
  Bell,
  Menu,
  X,
  Leaf,
  Users,
} from "lucide-react";
import { fetchWishlist } from "../wishlist/wishlistSlice";

const Navbar = () => {
  const { user, role, name, photoURL } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const newOrders = useSelector(
    (state) => state.notifications?.newOrders || []
  );
  const { notifications } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const count = wishlistItems.length;
  useEffect(() => {
    if (user) {
      dispatch(fetchWishlist(user.uid));
    }
  }, [user]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const NavLink = ({ to, children }) => (
    <Link
      to={to}
      className="text-white hover:text-green-200 transition duration-200 flex items-center justify-center gap-8"
      onClick={() => setMenuOpen(false)}
    >
      {children}
    </Link>
  );

  return (
    <nav className="bg-green-700 text-white px-6 py-4 shadow-md sticky z-50">
      <div className="max-w-7xl mx-auto flex justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3">
          <Leaf size={32} className="text-white fill-green-900" />
          <div>
            <h1 className="text-2xl font-serif italic underline underline-offset-4 decoration-green-300">
              FreshRoots
            </h1>
            <p className="text-sm text-green-200 italic">
              From farm to your kitchen
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}

        <div className="hidden md:flex text-xl hover:underline-pink-800 transition-300 items-center gap-6">
          <NavLink to="/dashboard">Products</NavLink>
          {!user && <NavLink to="/auth">Sign-Up</NavLink>}
          <button> </button>
          {role === "farmer" && (
            <>
              <NavLink to="/farmer">Farmer Panel</NavLink>
              <NavLink to="/farmer/users">
                <Users />
              </NavLink>
              <NavLink to="/farmer/orders">📦All Orders</NavLink>
            </>
          )}
          {role === "consumer" && (
            <>
              <NavLink to="/consumer">Consumer Panel</NavLink>

              <NavLink to="/orders">📦Orders</NavLink>
              <div className="relative">
                <NavLink to="/wishlist">
                  <Heart size={30} className="text-pink-600 fill-pink-900" />
                  {count > 0 && (
                    <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                      {count}
                    </span>
                  )}
                </NavLink>
              </div>

              <div className="relative">
                <NavLink to="/cart">
                  <ShoppingCart size={30} className="fill-white" />
                </NavLink>
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-600 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
            </>
          )}
        </div>

        {/* Profile Section */}
        {user && (
          <div className="relative ml-4 hidden md:block">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2"
            >
              {photoURL ? (
                <img
                  src={photoURL}
                  alt={user.name}
                  className="w-10 h-10 rounded-full border object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-white text-green-700 flex items-center justify-center font-bold">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
              )}
              <span>{user.name}</span>
            </button>
            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center m-2 gap-2 bg-red-600 px-3 py-1.5 hover:bg-red-700 rounded "
              >
                <LogOut size={18} /> Logout
              </button>
            ) : (
              <NavLink to="/auth" className="font-bold">
                Sign-Up
              </NavLink>
            )}
            {profileOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white text-black shadow-lg rounded-md overflow-hidden">
                <button
                  onClick={() => {
                    navigate(
                      role === "farmer" ? "/farmer/profile" : "/profile"
                    );
                    setProfileOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-green-100"
                >
                  View Profile
                </button>
                <button
                  onClick={() => setProfileOpen(false)}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 space-y-3 px-4 pb-4 border-t border-green-500">
          {user && <NavLink to="/dashboard">Products</NavLink>}
          {role === "farmer" && (
            <>
              <NavLink to="/farmer">Farmer Panel</NavLink>
              <NavLink to="/farmer/users">
                <Users />
              </NavLink>
              <NavLink to="/farmer/orders">📦All Orders</NavLink>
            </>
          )}

          {role === "consumer" && (
            <>
              <NavLink to="/">Consumer Panel</NavLink>
              <NavLink to="/wishlist">
                <Heart size={18} className="fill-pink-600" /> Wishlist
              </NavLink>
              <NavLink to="/cart">
                <ShoppingCart size={18} className="fill-white" /> Cart
                {cartItems.length > 0 && (
                  <span className="ml-2 bg-red-600 text-white rounded-full px-2 py-0.5 text-xs">
                    {cartItems.length}
                  </span>
                )}
              </NavLink>
              <NavLink to="/orders">
                <ListOrdered size={18} /> Orders
              </NavLink>
            </>
          )}
          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 bg-red-600 px-3 py-2 rounded-full"
            >
              <LogOut size={18} /> Logout
            </button>
          ) : (
            <button>
              {" "}
              <NavLink to="/auth">Sign-Up</NavLink>
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
