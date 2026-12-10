import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { useCart } from "../context/CartContext";

export const Shop = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [priceSort, setPriceSort] = useState("all");
  const productsPerPage = 8;
  const { addToCart } = useCart();

  const selectedCategory = searchParams.get("category") || "all";
  const requestedPage = Math.max(1, Number(searchParams.get("page")) || 1);

  // Get unique categories from products
  const categories = [
    ...new Set(product.map((item) => item.category?.name).filter(Boolean)),
  ];

  const updateParams = (categoryValue, pageValue = 1) => {
    const next = {};
    if (categoryValue && categoryValue !== "all") {
      next.category = categoryValue;
    }
    if (pageValue > 1) {
      next.page = String(pageValue);
    }
    setSearchParams(next);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    if (requestedPage !== 1) {
      updateParams(selectedCategory, 1);
    }
  };

  const handleCategoryChange = (value) => {
    updateParams(value, 1);
  };

  const handlePriceSortChange = (value) => {
    setPriceSort(value);
    if (requestedPage !== 1) {
      updateParams(selectedCategory, 1);
    }
  };

  const handleAddToCart = (item) => {
    const added = addToCart(item);
    if (added) {
      toast.success(`${item.name} added to cart`);
    } else {
      toast.warning(`Maximum available stock reached for ${item.name}`);
    }
  };

  // Filter products by category and search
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
  const currentPage =
    totalPages > 0 ? Math.min(requestedPage, totalPages) : 1;

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(startIndex, endIndex);

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const response = await api.get("/products");
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  return (
    <>
      <Navbar />
      {/* Shop Heading */}
      <section className="bg-gray-50 py-10">
        <h1 className="text-center text-3xl font-bold text-gray-900">Shop</h1>

        <p className="mt-2 text-center font-medium text-gray-500">
          Explore our collections
        </p>
      </section>

      {/* Products Section */}
      <div className="mx-auto min-h-[60vh] max-w-7xl px-6 py-10">
        {/* Search and Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Search products"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="rounded-xl border border-gray-300 px-3 py-3 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-100"
          />

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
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
            onChange={(e) => handlePriceSortChange(e.target.value)}
            className="rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-cyan-400"
          >
            <option value="all">Sort by Price</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <p className="py-12 text-center text-gray-500">Loading products...</p>
        ) : (
          <>
            {/* Product Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {currentProducts.map((item) => (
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
                    <p className="text-xs font-medium uppercase tracking-wider text-cyan-600">
                      {item.category?.name || "Uncategorized"}
                    </p>

                    <Link to={`/products/${item.id}`}>
                      <h3 className="mt-2 truncate text-base font-semibold text-gray-900 hover:text-cyan-600">
                        {item.name}
                      </h3>
                    </Link>

                    <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">
                      {item.description ||
                        "Explore this product for more details."}
                    </p>

                    <div className="mt-4">
                      <p className="text-base font-bold text-gray-700">
                        Rs. {Number(item.price).toLocaleString()}
                      </p>
                    </div>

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

            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    updateParams(selectedCategory, currentPage - 1)
                  }
                  disabled={currentPage === 1}
                  className="rounded-lg border border-gray-200 px-2 py-2 disabled:opacity-40"
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() => updateParams(selectedCategory, index + 1)}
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
                  type="button"
                  onClick={() =>
                    updateParams(selectedCategory, currentPage + 1)
                  }
                  disabled={currentPage === totalPages}
                  className="rounded-lg border border-gray-200 px-2 py-2 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}

            {/* Empty State */}
            {sortedProducts.length === 0 && (
              <p className="py-10 text-center text-gray-500">
                No products found.
              </p>
            )}
          </>
        )}
      </div>
      <Footer />
    </>
  );
};
