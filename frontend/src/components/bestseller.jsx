import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { useCart } from "../context/CartContext";

export const BestSeller = () => {
  const [product, setProduct] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await api.get("/best-sellers");
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching best sellers:", error);
      }
    };

    getProducts();
  }, []);

  const handleAddToCart = (item) => {
    const added = addToCart(item);
    if (added) {
      toast.success(`${item.name} added to cart`);
    } else {
      toast.warning(`Maximum available stock reached for ${item.name}`);
    }
  };

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Our Best Sellers
          </h2>

          <p className="mt-2 text-gray-500">
            Discover our most popular products
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {product.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Product Image */}
              <Link
                to={`/products/${item.id}`}
                className="relative flex h-60 items-center justify-center bg-gray-50 p-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              {/* Product Details */}
              <div className="p-5">
                <Link to={`/products/${item.id}`}>
                  <h3 className="truncate text-base font-semibold text-gray-900 hover:text-cyan-600">
                    {item.name}
                  </h3>
                </Link>

                <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
                  {item.description || "Explore this product for more details."}
                </p>

                {/* Price */}
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-[16px] font-bold text-gray-700">
                    Rs. {Number(item.price).toLocaleString()}
                  </p>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  disabled={item.stock !== undefined && item.stock <= 0}
                  onClick={() => handleAddToCart(item)}
                  className="mt-5 w-full rounded-xl border border-cyan-500 px-4 py-3 font-semibold text-cyan-500 transition-all duration-200 hover:bg-cyan-500 hover:text-white active:scale-[0.98] disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400 disabled:hover:bg-transparent"
                >
                  {item.stock !== undefined && item.stock <= 0
                    ? "Out of Stock"
                    : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {product.length === 0 && (
          <p className="py-10 text-center text-gray-500">
            No best-selling products available right now.
          </p>
        )}
      </div>
    </section>
  );
};
