import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    toast.success("Thanks for subscribing to TechMart updates!");
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="border-t border-gray-800 bg-gray-900 pb-8 pt-16"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Top Grid */}
        <div className="grid grid-cols-2 gap-8 border-b border-gray-800 pb-12 md:grid-cols-4">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="mb-4 block text-xl font-bold tracking-tight text-white"
            >
              TechMart
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-gray-400">
              Premium electronics and accessories designed for simplicity and
              everyday use.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Shop</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/shop"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Laptops"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Laptops
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Smartphones"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Smartphones
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Audio"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Audio
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Gaming"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Gaming
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Info Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">Explore</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/#about"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link
                  to="/my-orders"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  My Orders
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="text-sm text-gray-400 transition-colors hover:text-white"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">
              Stay Updated
            </h4>
            <p className="mb-4 text-sm text-gray-400">
              Get notified about new drops and exclusive offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Newsletter email"
                className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 transition focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-white/10"
              />
              <button
                type="submit"
                className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-200"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 md:flex-row">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} TechMart. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/#about"
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              About
            </Link>
            <Link
              to="/shop"
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              Shop
            </Link>
            <Link
              to="/#contact"
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
