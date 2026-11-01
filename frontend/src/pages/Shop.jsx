import { useEffect, useState } from "react";
import api from "../services/api";

export const Shop = () => {
  const [product, setProduct] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLowPrice, setSelectedLowPrice] = useState();
  const [selectedHighPrice, setSelectedHighPrice] = useState();

  useEffect(() => {
    const categories = [
      ...new Set(product.map((item) => item.category?.name).filter(Boolean)),
    ];
    const getProducts = async () => {
      try {
        const response = await api.get("/products");
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };

    getProducts();
  }, []);

  return (
    <>
      {/* Shop Heading */}
      <section className="bg-gray-50 py-10">
        <h1 className="text-center text-3xl font-bold text-gray-900">Shop</h1>

        <p className="mt-2 text-center font-medium text-gray-500">
          Explore our collections
        </p>
      </section>

      {/* Products Section */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* Search Input */}
        <div className="mb-8 flex">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className=" rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-100"
          />
          <button> Filter</button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {product.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Product Image */}
              <div className="relative flex h-60 items-center justify-center bg-gray-50 p-5">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Product Details */}
              <div className="p-5">
                {/* Category */}
                <p className="text-xs font-medium uppercase tracking-wider text-cyan-600">
                  {item.category?.name || "Uncategorized"}
                </p>

                {/* Product Name */}
                <h3 className="mt-2 truncate text-base font-semibold text-gray-900">
                  {item.name}
                </h3>

                {/* Description */}
                <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
                  {item.description || "Explore this product for more details."}
                </p>

                {/* Price */}
                <div className="mt-4">
                  <p className="text-base font-bold text-gray-700">
                    Rs. {Number(item.price).toLocaleString()}
                  </p>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  className="mt-5 w-full rounded-xl border border-cyan-500 px-4 py-3 font-semibold text-cyan-500 transition-all duration-200 hover:bg-cyan-500 hover:text-white active:scale-[0.98]"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {product.length === 0 && (
          <p className="py-10 text-center text-gray-500">
            No products available.
          </p>
        )}
      </div>
    </>
  );
};
