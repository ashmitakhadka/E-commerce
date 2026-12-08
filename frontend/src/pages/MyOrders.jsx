import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";

export const MyOrders = () => {
  const { loading, isAuthenticated } = useAuth();

  if (!loading && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: "/my-orders" }} replace />;
  }

  return (
    <>
      <Navbar />
      <section className="bg-gray-50 py-10">
        <h1 className="text-center text-3xl font-bold text-gray-900">
          My Orders
        </h1>
        <p className="mt-2 text-center text-gray-500">
          Track and review your recent purchases
        </p>
      </section>

      <main className="mx-auto min-h-[60vh] max-w-5xl px-6 py-12">
        <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
          <p className="text-base font-medium text-gray-700">
            You have no orders yet.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Order history will appear here once the Orders backend endpoints are
            added.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Browse Products
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
};
