import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export const Navbar = () => {
  const { totalItems } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 w-full">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-gray-900 tracking-tight">
          TechMart
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="text-sm font-medium text-gray-900 hover:text-gray-600 text-[20px]"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 text-[20px]"
          >
            Shop
          </Link>

          <a
            href="#about"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 text-[20px]"
          >
            About
          </a>

          <a
            href="#contact"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 text-[20px]"
          >
            Contact
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <Link
            to="/cart"
            className="text-sm font-semibold text-gray-700 hover:text-cyan-500 transition-colors px-3 py-2"
          >
            Cart ({totalItems})
          </Link>

          <button className="hidden sm:block text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-3 py-2">
            Sign In
          </button>

          <button className="bg-gray-900 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-gray-800 transition-colors shadow-sm">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};
