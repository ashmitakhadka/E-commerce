import { useEffect, useState } from "react";
import api from "../services/api";
import { Footer } from "../components/footer";
import { useCart } from "../context/CartContext";

export const Shop = () => {
  const [product, setProduct] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceSort, setPriceSort] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;
  const { addToCart } = useCart();
  // Get unique categories from products
  const categories = [
    ...new Set(product.map((item) => item.category?.name).filter(Boolean)),
  ];

  // Filter products by category
  const filteredProducts = product.filter((item) => {
    const searchMatch = item.name.toLowerCase().includes(search.toLowerCase());
    const categoryMatch =
      selectedCategory === "all" || item.category?.name === selectedCategory;

    return categoryMatch && searchMatch;
  });

  // Sort products by price
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (priceSort === "low") {
      return Number(a.price) - Number(b.price);
    }

    if (priceSort === "high") {
      return Number(b.price) - Number(a.price);
    }

    return 0;
  });

  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(startIndex, endIndex);

  useEffect(() => {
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
        {/* Search and Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border border-gray-300 px-3 py-3 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-100"
          />

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-cyan-400"
          >
            <option value="all">All Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {/* Price Sorting */}
          <select
            value={priceSort}
            onChange={(e) => setPriceSort(e.target.value)}
            className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-cyan-400"
          >
            <option value="all">Filter</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {currentProducts.map((item) => (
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
                <p className="text-xs font-medium uppercase tracking-wider text-cyan-600">
                  {item.category?.name || "Uncategorized"}
                </p>

                <h3 className="mt-2 truncate text-base font-semibold text-gray-900">
                  {item.name}
                </h3>

                <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
                  {item.description || "Explore this product for more details."}
                </p>

                <div className="mt-4">
                  <p className="text-base font-bold text-gray-700">
                    Rs. {Number(item.price).toLocaleString()}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="mt-5 w-full rounded-xl border border-cyan-500 px-4 py-3 font-semibold text-cyan-500 transition-all duration-200 hover:bg-cyan-500 hover:text-white active:scale-[0.98]"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
        {totalPages > 1 && (
          <div className="mt-10 flex justify-center items-center gap-3">
            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              className="rounded-lg border border-gray-200 px-2 py-2 disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`rounded-lg px-3 py-2 ${
                  currentPage === index + 1
                    ? "bg-cyan-500 text-white"
                    : "border border-gray-200 hover:bg-gray-100"
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
              className="rounded-lg border border-gray-200 px-2 py-2 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}

        {/* Empty State */}
        {sortedProducts.length === 0 && (
          <p className="py-10 text-center text-gray-500">No products found.</p>
        )}
      </div>
      <Footer />
    </>
  );
};
