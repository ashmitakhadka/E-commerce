import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";

const profileSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z
      .string()
      .optional()
      .refine((val) => !val || val.length >= 8, {
        message: "New password must be at least 8 characters",
      }),
    password_confirmation: z.string().optional(),
  })
  .refine(
    (data) => !data.password || data.password === data.password_confirmation,
    {
      message: "Passwords do not match",
      path: ["password_confirmation"],
    },
  );

export const Profile = () => {
  const { user, loading, isAuthenticated, updateUser } = useAuth();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || "",
        email: user.email || "",
        password: "",
        password_confirmation: "",
      });
    }
  }, [user, reset]);

  if (!loading && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: "/profile" }} replace />;
  }

  const onSubmit = async (values) => {
    try {
      const payload = {
        name: values.name,
        email: values.email,
      };
      if (values.password) {
        payload.password = values.password;
        payload.password_confirmation = values.password_confirmation;
      }

      const response = await api.patch("/profile", payload);
      updateUser(response.data.user);
      toast.success("Profile updated successfully");
      reset({
        name: response.data.user.name,
        email: response.data.user.email,
        password: "",
        password_confirmation: "",
      });
    } catch (error) {
      const validationErrors = error.response?.data?.errors;
      const firstError = validationErrors
        ? Object.values(validationErrors).flat()[0]
        : null;
      toast.error(
        firstError ||
          error.response?.data?.message ||
          "Could not update profile.",
      );
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-[75vh] bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-5">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage your personal information and password.
              </p>
            </div>
            {user?.role && (
              <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-700">
                {user.role}
              </span>
            )}
          </div>

          {loading ? (
            <p className="py-8 text-center text-sm text-gray-500">
              Loading profile...
            </p>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  {...register("name")}
                  className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  {...register("email")}
                  className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="border-t border-gray-100 pt-5">
                <h2 className="text-sm font-semibold text-gray-900">
                  Change Password (Optional)
                </h2>
                <div className="mt-4 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      New Password
                    </label>
                    <input
                      type="password"
                      {...register("password")}
                      placeholder="Leave blank to keep current password"
                      className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                    />
                    {errors.password && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      {...register("password_confirmation")}
                      placeholder="Re-enter new password"
                      className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                    />
                    {errors.password_confirmation && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.password_confirmation.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-600 disabled:opacity-60"
              >
                {isSubmitting ? "Saving changes..." : "Save Changes"}
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};
