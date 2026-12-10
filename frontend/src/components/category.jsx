import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export const Category = () => {
  const [category, setCategory] = useState([]);

  useEffect(() => {
    const getCategory = async () => {
      try {
        const response = await api.get("/categories");
        setCategory(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    getCategory();
  }, []);

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl tracking-wide text-gray-900">
            Shop by Category
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-pink-300"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:grid-cols-4">
          {category.map((item) => (
            <Link
              key={item.id}
              to={`/shop?category=${encodeURIComponent(item.name)}`}
              className="group flex cursor-pointer flex-col items-center text-center"
            >
              {/* Image Container with Rounded Corners */}
              <div className="mb-4 flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-pink-50 transition-transform duration-300 group-hover:scale-[1.02]">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-2xl font-bold uppercase tracking-widest text-pink-400">
                    {item.name?.slice(0, 2)}
                  </span>
                )}
              </div>

              {/* Category Title */}
              <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-gray-800">
                {item.name}
              </h3>

              {/* Shop Now CTA */}
              <div className="flex items-center gap-1 text-xs font-medium text-gray-600 transition-colors group-hover:text-pink-600">
                <span>SHOP NOW</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
