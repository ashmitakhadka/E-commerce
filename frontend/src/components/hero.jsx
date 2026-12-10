import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-20">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <span className="mb-6 inline-block rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-600">
              New Arrivals
            </span>

            {/* Heading */}
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Technology that
              <br />
              <span className="text-cyan-500">fits your life.</span>
            </h1>

            {/* Description */}
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-gray-500">
              Curated electronics and accessories designed for simplicity,
              performance, and everyday use. No clutter, just great tech.
            </p>

            {/* Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/shop"
                className="rounded-lg bg-gray-900 px-8 py-3.5 text-center text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-800"
              >
                Shop our Collection
              </Link>

              <a
                href="#about"
                className="rounded-lg border border-gray-200 bg-white px-8 py-3.5 text-center text-sm font-medium text-gray-900 transition-colors hover:bg-gray-50"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Image Area */}
          <div className="flex items-center justify-center">
            <div className="flex aspect-square w-full max-w-lg items-center justify-center rounded-3xl border border-gray-100 bg-gray-50">
              <img
                src="/medias/lap.jpg"
                alt="MacBook Pro on desk"
                className="h-auto w-full object-contain drop-shadow-[0_35px_60px_-15px_rgba(0,0,0,0.25)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
