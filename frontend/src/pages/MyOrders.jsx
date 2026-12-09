import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";

const STATUS_STYLES = {
  pending: "bg-amber-50 text-amber-700",
  processing: "bg-cyan-50 text-cyan-700",
  shipped: "bg-indigo-50 text-indigo-700",
  delivered: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-red-50 text-red-700",
};

export const MyOrders = () => {
  const { loading: authLoading, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading || !isAuthenticated) return;

    let active = true;
    const fetchOrders = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await api.get("/orders");
        if (active) {
          setOrders(response.data.orders || []);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || "Failed to load your orders.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchOrders();
    return () => {
      active = false;
    };
  }, [authLoading, isAuthenticated]);

  if (!authLoading && !isAuthenticated) {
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
        {(authLoading || loading) && (
          <p className="py-12 text-center text-gray-500">
            Loading your orders...
          </p>
        )}

        {!authLoading && !loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-600">
            {error}
          </div>
        )}

        {!authLoading && !loading && !error && orders.length === 0 && (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
            <p className="text-base font-medium text-gray-700">
              You have no orders yet.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Explore our catalog and place your first order.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
            >
              Browse Products
            </Link>
          </div>
        )}

        {!authLoading && !loading && !error && orders.length > 0 && (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4">
                  <div>
                    <h2 className="text-base font-bold text-gray-900">
                      Order #{order.id}
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      Placed on{" "}
                      {new Date(order.created_at).toLocaleDateString()} &middot;{" "}
                      {order.address}, {order.city}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                      STATUS_STYLES[order.status] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <ul className="divide-y divide-gray-100 py-2">
                  {(order.items || []).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <div className="flex items-center gap-3">
                        {item.product?.image && (
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-12 w-12 rounded-lg bg-gray-50 object-contain p-1"
                          />
                        )}
                        <div>
                          <p className="font-medium text-gray-900">
                            {item.product?.name || `Product #${item.product_id}`}
                          </p>
                          <p className="text-xs text-gray-500">
                            Qty: {item.quantity} &times; Rs.{" "}
                            {Number(item.price).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <span className="font-semibold text-gray-900">
                        Rs.{" "}
                        {(Number(item.price) * item.quantity).toLocaleString()}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4 text-sm font-bold text-gray-900">
                  <span>Total</span>
                  <span>Rs. {Number(order.total_amount).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};
