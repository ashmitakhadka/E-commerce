import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";

export const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await api.get(`/products/${id}`);
        if (active) {
          setProduct(response.data);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.status === 404
              ? "Product not found."
              : "Failed to load product details.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchProduct();
    return () => {
      active = false;
    };
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-[75vh] max-w-6xl px-6 py-12">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          <span>&larr;</span>
          <span>Back to Shop</span>
        </Link>

        {loading && (
          <p className="py-20 text-center text-gray-500">Loading product...</p>
        )}

        {!loading && error && (
          <div className="py-20 text-center">
            <p className="text-lg font-medium text-gray-700">{error}</p>
            <Link
              to="/shop"
              className="mt-4 inline-block rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
            >
              Browse Shop
            </Link>
          </div>
        )}

        {!loading && !error && product && (
          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2">
            <div className="flex aspect-square items-center justify-center rounded-3xl border border-gray-200 bg-gray-50 p-8">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-center">
              {product.category?.name && (
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-600">
                  {product.category.name}
                </span>
              )}

              <h1 className="mt-2 text-3xl font-bold text-gray-900">
                {product.name}
              </h1>

              <p className="mt-4 text-2xl font-bold text-gray-900">
                Rs. {Number(product.price).toLocaleString()}
              </p>

              <p className="mt-4 leading-relaxed text-gray-600">
                {product.description || "No description available."}
              </p>

              <p className="mt-6 text-sm font-medium">
                Availability:{" "}
                <span
                  className={
                    product.stock > 0 ? "text-emerald-600" : "text-red-500"
                  }
                >
                  {product.stock > 0
                    ? `In stock (${product.stock} available)`
                    : "Out of stock"}
                </span>
              </p>

              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={handleAddToCart}
                className="mt-8 w-full rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};
