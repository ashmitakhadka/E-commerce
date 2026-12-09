import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";

export const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();

  return (
    <>
      <Navbar />
      <section className="bg-gray-50 py-10">
        <h1 className="text-center text-3xl font-bold text-gray-900">
          Shopping Cart
        </h1>
        <p className="mt-2 text-center text-gray-500">
          Review your selected products
        </p>
      </section>

      <div className="mx-auto min-h-[60vh] max-w-6xl px-6 py-10">
        {cart.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-gray-500">Your cart is empty.</p>
            <Link
              to="/shop"
              className="mt-4 inline-block rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-600"
            >
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Cart Products */}
            <div className="space-y-4 md:col-span-2">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-xl border border-gray-200 p-5 sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 object-contain"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>

                    <p className="mt-1 text-gray-600">
                      Rs. {Number(item.price).toLocaleString()}
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item.id)}
                        className="rounded border px-3 py-1 hover:bg-gray-100"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() => increaseQuantity(item.id)}
                        disabled={
                          item.stock !== undefined &&
                          item.quantity >= item.stock
                        }
                        className="rounded border px-3 py-1 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <p className="font-bold">
                      Rs.{" "}
                      {(Number(item.price) * item.quantity).toLocaleString()}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm font-medium text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="h-fit rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold">Order Summary</h2>

              <div className="mt-5 flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>Rs. {totalPrice.toLocaleString()}</span>
              </div>

              <div className="mt-4 flex justify-between border-t pt-4 font-bold">
                <span>Total</span>
                <span>Rs. {totalPrice.toLocaleString()}</span>
              </div>

              <Link
                to="/checkout"
                className="mt-6 block w-full rounded-xl bg-cyan-500 py-3 text-center font-semibold text-white transition hover:bg-cyan-600"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};
