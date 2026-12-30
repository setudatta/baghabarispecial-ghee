"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";

interface DashboardStats {
totalSales: number;
todaySales: number;
pendingOrders: number;
processingOrders: number;
deliveredOrders: number;
totalOrders: number;
totalCustomers: number;
totalProducts: number;
lowStockProducts: number;
}

export default function AdminDashboard() {
const router = useRouter();

const [stats, setStats] = useState<DashboardStats | null>(null);
const [loading, setLoading] = useState(true);
const [logo, setLogo] = useState("");
const [logoUploading, setLogoUploading] = useState(false);
const [error, setError] = useState("");

useEffect(() => {
const loadDashboard = async () => {
await Promise.all([fetchStats(), fetchLogo()]);
};

loadDashboard();


}, []);

const fetchLogo = async () => {
try {
const res = await fetch("/api/settings/logo", {

method: "GET",
cache: "no-store",
});

  if (res.status === 401) {
    router.push("/admin/login");
    return;
  }

  if (!res.ok) {
    throw new Error("Failed to fetch logo");
  }

  const data = await res.json();
  setLogo(data.logo || "");
} catch (error) {
  console.error("Error fetching logo:", error);
}


};

const fetchStats = async () => {
try {
setError("");

  const res = await fetch("/api/admin/dashboard", {
    method: "GET",
    cache: "no-store",
  });

  if (res.status === 401) {
    router.push("/admin/login");
    return;
  }

  if (!res.ok) {
    throw new Error("Failed to fetch dashboard stats");
  }

  const data = await res.json();

  if (!data.stats) {
    throw new Error("Dashboard stats not found");
  }

  setStats(data.stats);
} catch (error) {
  console.error("Error fetching stats:", error);

  setError(
    error instanceof Error
      ? error.message
      : "Failed to load dashboard stats."
  );
} finally {
  setLoading(false);
}


};

const handleLogoUpload = async (
e: React.ChangeEvent<HTMLInputElement>
) => {
const file = e.target.files?.[0];

if (!file) return;

// Client-side validation
if (!file.type.startsWith("image/")) {
  alert("Please select a valid image file.");
  e.target.value = "";
  return;
}

const maxSize = 5 * 1024 * 1024; // 5 MB

if (file.size > maxSize) {
  alert("Image size must be less than 5 MB.");
  e.target.value = "";
  return;
}

setLogoUploading(true);

try {
  // Step 1: Upload image
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", "logo");

  const uploadRes = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  const uploadData = await uploadRes.json();

  if (!uploadRes.ok) {
    throw new Error(
      uploadData.error || "Logo upload failed."
    );
  }

  const logoUrl = uploadData.url;

  if (!logoUrl || typeof logoUrl !== "string") {
    throw new Error(
      "Upload API did not return a valid logo URL."
    );
  }

  // Step 2: Save logo URL
  const saveRes = await fetch("/api/settings/logo", {

    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      logo: logoUrl,
    }),
  });

  const saveData = await saveRes.json();

  if (!saveRes.ok) {
    throw new Error(
      saveData.error || "Failed to save logo."
    );
  }

  // Step 3: Update UI
  setLogo(saveData.logo || logoUrl);

  alert("Logo uploaded and saved successfully!");
} catch (error) {
  console.error("Logo upload error:", error);

  alert(
    error instanceof Error
      ? error.message
      : "Logo upload failed."
  );
} finally {
  setLogoUploading(false);

  // Reset file input
  e.target.value = "";
}


};

const handleLogout = async () => {
try {
await fetch("/api/auth/logout", {
method: "POST",
});
} catch (error) {
console.error("Logout error:", error);
} finally {
router.push("/admin/login");
}
};

return (
<div className="min-h-screen bg-gray-100">
<div className="flex">
{/* Sidebar */}
<aside className="hidden lg:flex lg:w-64 bg-brand-brown text-white min-h-screen p-4 flex-col">
<div className="mb-8">
<h2 className="font-display text-xl font-bold">
Admin Panel
</h2>

        <p className="text-white/60 text-sm">
          Baghabari Special Ghee
        </p>
      </div>

      <nav className="space-y-1">
        <Link
          href="/admin/dashboard"
          className="block px-4 py-2.5 rounded-lg bg-white/10 font-medium"
        >
          Dashboard
        </Link>

        <Link
          href="/admin/products"
          className="block px-4 py-2.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          Products
        </Link>

        <Link
          href="/admin/orders"
          className="block px-4 py-2.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          Orders
        </Link>

        <Link
          href="/admin/customers"
          className="block px-4 py-2.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          Customers
        </Link>
      </nav>

      <div className="mt-auto pt-4 border-t border-white/20">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full text-left px-4 py-2.5 rounded-lg hover:bg-white/10 text-red-300 transition-colors"
        >
          Logout
        </button>

        <Link
          href="/"
          className="block px-4 py-2.5 rounded-lg hover:bg-white/10 text-white/60 mt-1 transition-colors"
        >
          View Store
        </Link>
      </div>
    </aside>

    {/* Main Content */}
    <main className="flex-1 p-4 sm:p-6">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-brand-brown">
          Admin Dashboard
        </h1>

        <button
          type="button"
          onClick={handleLogout}
          className="text-red-500 text-sm font-medium"
        >
          Logout
        </button>
      </div>

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-brand-brown">
          Dashboard
        </h1>

        <p className="text-gray-500">
          Welcome back! Here&apos;s what&apos;s happening.
        </p>
      </div>

      {/* Company Logo */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
        <h2 className="text-lg font-bold text-brand-brown mb-2">
          Company Logo
        </h2>

        <p className="text-sm text-gray-500 mb-4">
          Upload your company logo. Maximum file size: 5 MB.
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          {logo ? (
            <div className="w-24 h-24 border rounded-lg p-2 bg-white flex items-center justify-center">
              <img
                src={logo}
                alt="Company Logo"
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div className="w-24 h-24 border border-dashed rounded-lg flex items-center justify-center text-gray-400 text-xs text-center">
              No Logo
            </div>
          )}

          <div>
            <label
              htmlFor="logo-upload"
              className={`inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                logoUploading
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-brand-brown text-white hover:opacity-90"
              }`}
            >
              {logoUploading ? "Uploading..." : "Choose Logo"}
            </label>

            <input
              id="logo-upload"
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
              onChange={handleLogoUpload}
              disabled={logoUploading}
              className="hidden"
            />

            <p className="text-xs text-gray-400 mt-2">
              PNG, JPG, WEBP or GIF
            </p>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 shadow-sm animate-pulse"
            >
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-3" />
              <div className="h-8 bg-gray-200 rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : error ? (
        /* Error State */
        <div className="bg-white rounded-xl p-8 shadow-sm text-center">
          <p className="text-red-500 mb-4">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchStats}
            className="px-4 py-2 bg-brand-brown text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            Try Again
          </button>
        </div>
      ) : stats ? (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Total Sales */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">
                Total Sales
              </p>

              <p className="text-2xl font-bold text-brand-green">
                {formatPrice(stats.totalSales)}
              </p>
            </div>

            {/* Today's Sales */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">
                Today&apos;s Sales
              </p>

              <p className="text-2xl font-bold text-brand-green">
                {formatPrice(stats.todaySales)}
              </p>
            </div>

            {/* Total Orders */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">
                Total Orders
              </p>

              <p className="text-2xl font-bold text-brand-brown">
                {stats.totalOrders}
              </p>
            </div>

            {/* Pending Orders */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">
                Pending Orders
              </p>

              <p className="text-2xl font-bold text-brand-gold">
                {stats.pendingOrders}
              </p>
            </div>

            {/* Processing */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">
                Processing
              </p>

              <p className="text-2xl font-bold text-blue-600">
                {stats.processingOrders}
              </p>
            </div>

            {/* Delivered */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">
                Delivered
              </p>

              <p className="text-2xl font-bold text-green-600">
                {stats.deliveredOrders}
              </p>
            </div>

            {/* Customers */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">
                Customers
              </p>

              <p className="text-2xl font-bold text-brand-brown">
                {stats.totalCustomers}
              </p>
            </div>

            {/* Products */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">
                Products
              </p>

              <p className="text-2xl font-bold text-brand-brown">
                {stats.totalProducts}
              </p>

              {stats.lowStockProducts > 0 && (
                <p className="text-xs text-red-500 mt-1">
                  {stats.lowStockProducts} low stock
                </p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/admin/products"
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="font-bold text-brand-brown mb-2">
                Manage Products
              </h3>

              <p className="text-sm text-gray-500">
                Add, edit, and delete products
              </p>
            </Link>

            <Link
              href="/admin/orders"
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="font-bold text-brand-brown mb-2">
                Manage Orders
              </h3>

              <p className="text-sm text-gray-500">
                View and update order status
              </p>
            </Link>

            <Link
              href="/admin/customers"
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="font-bold text-brand-brown mb-2">
                View Customers
              </h3>

              <p className="text-sm text-gray-500">
                Manage customer accounts
              </p>
            </Link>
          </div>
        </>
      ) : (
        <div className="bg-white rounded-xl p-8 shadow-sm text-center">
          <p className="text-gray-500">
            Failed to load dashboard stats.
          </p>

          <button
            type="button"
            onClick={fetchStats}
            className="mt-4 px-4 py-2 bg-brand-brown text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            Try Again
          </button>
        </div>
      )}
    </main>
  </div>
</div>


);
}