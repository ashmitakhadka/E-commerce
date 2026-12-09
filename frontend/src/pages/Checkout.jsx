import { Link, Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  address: z.string().min(5, "Shipping address is required"),
  city: z.string().min(2, "City is required"),
  notes: z.string().optional(),
});

export const Checkout = () => {
  const { user, loading, isAuthenticated } = useAuth();
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    values: {
      fullName: user?.name || "",
      phone: "",
      address: "",
      city: "",
      notes: "",
    },
  });

  if (!loading && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: "/checkout" }} replace />;
  }

  const onSubmit = async (values) => {
    try {
      await api.post("/orders", {
        full_name: values.fullName,
        phone: values.phone,
        address: values.address,
        city: values.city,
        notes: values.notes || null,
        items: cart.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
        })),
      });

      clearCart();
      toast.success("Order placed successfully!");
      navigate("/my-orders", { replace: true });
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const firstError = validationErrors
        ? Object.values(validationErrors).flat()[0]
        : null;
      toast.error(
        firstError ||
          error.response?.data?.message ||
          "Failed to place order. Please try again.",
      );
    }
  };

  return (
    <>
      <Navbar />
      <section className="bg-gray-50 py-10">
        <h1 className="text-center text-3xl font-bold text-gray-900">
          Checkout
        </h1>
        <p className="mt-2 text-center text-gray-500">
          Enter your shipping details to place your order
        </p>
      </section>

      <main className="mx-auto min-h-[65vh] max-w-6xl px-6 py-10">
        {cart.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-gray-500">Your cart is empty.</p>
            <Link
              to="/shop"
              className="mt-4 inline-block rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-white hover:bg-cyan-600"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5 rounded-2xl border border-gray-200 bg-white p-6 md:col-span-2"
            >
              <h2 className="text-xl font-bold text-gray-900">
                Shipping Details
              </h2>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  {...register("fullName")}
                  className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-cyan-500"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    {...register("phone")}
                    placeholder="+977 98..."
                    className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-cyan-500"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    City
                  </label>
                  <input
                    type="text"
                    {...register("city")}
                    placeholder="Kathmandu"
                    className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-cyan-500"
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.city.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Street Address
                </label>
                <input
                  type="text"
                  {...register("address")}
                  placeholder="House / Street / Area"
                  className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-cyan-500"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.address.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Order Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  {...register("notes")}
                  placeholder="Delivery instructions..."
                  className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none focus:border-cyan-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-cyan-500 py-3.5 text-sm font-semibold text-white transition hover:bg-cyan-600 disabled:opacity-60"
              >
                {isSubmitting ? "Placing Order..." : "Place Order"}
              </button>
            </form>

            <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>
              <ul className="mt-4 divide-y divide-gray-100">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between py-3 text-sm"
                  >
                    <span className="truncate pr-3 text-gray-700">
                      {item.name} &times; {item.quantity}
                    </span>
                    <span className="font-medium text-gray-900">
                      Rs. {(Number(item.price) * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex justify-between border-t border-gray-200 pt-4 text-base font-bold text-gray-900">
                <span>Total</span>
                <span>Rs. {totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};
