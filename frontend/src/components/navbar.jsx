import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export const Navbar = () => {
  const { totalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold tracking-tight text-gray-900">
          TechMart
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className="text-sm font-medium text-gray-900 hover:text-gray-600"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            Shop
          </Link>

          <Link
            to="/#about"
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            About Us
          </Link>

          <Link
            to="/#contact"
            className="text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            Contact
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <Link
            to="/cart"
            className="px-3 py-2 text-sm font-semibold text-gray-700 transition-colors hover:text-cyan-500"
          >
            Cart ({totalItems})
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/my-orders"
                className="hidden px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 sm:block"
              >
                My Orders
              </Link>
              <Link
                to="/profile"
                className="px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:text-cyan-600"
              >
                {user?.name || "Profile"}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 sm:block"
              >
                Sign In
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-gray-900 px-5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-800"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
