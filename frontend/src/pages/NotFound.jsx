import { Link } from "react-router-dom";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";

export const NotFound = () => {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-cyan-600">
          404 Error
        </span>
        <h1 className="mt-2 text-4xl font-bold text-gray-900 sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-gray-500">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            to="/"
            className="rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Go Home
          </Link>
          <Link
            to="/shop"
            className="rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Visit Shop
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
};
