"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

interface OrderItem {
name: string;
quantity: number;
price: number;
total?: number;
image?: string;
}

interface Order {
id: number;
orderNumber: string;
total: string;
paymentMethod: string;
paymentStatus: string;
orderStatus: string;
createdAt: string;
items: OrderItem[];
}

export default function OrdersPage() {
const router = useRouter();
const { user, loading: authLoading } = useAuth();

const [orders, setOrders] = useState<Order[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
if (!authLoading && !user) {
router.push("/login");
return;
}

if (user) {
  fetchOrders();
}

}, [user, authLoading, router]);

const fetchOrders = async () => {
try {
const res = await fetch("/api/orders");

  if (!res.ok) {
    throw new Error("Failed to fetch orders");
  }

  const data = await res.json();
  setOrders(data.orders || []);
} catch (error) {
  console.error("Error fetching orders:", error);
} finally {
  setLoading(false);
}

};

const statusColors: Record<string, string> = {
pending: "bg-amber-50 text-amber-700 border-amber-200",
confirmed: "bg-blue-50 text-blue-700 border-blue-200",
processing: "bg-indigo-50 text-indigo-700 border-indigo-200",
packed: "bg-purple-50 text-purple-700 border-purple-200",
shipped: "bg-cyan-50 text-cyan-700 border-cyan-200",
delivered: "bg-green-50 text-green-700 border-green-200",
cancelled: "bg-red-50 text-red-700 border-red-200",
returned: "bg-gray-50 text-gray-700 border-gray-200",
};

const paymentStatusColors: Record<string, string> = {
pending: "text-amber-600",
paid: "text-green-600",
failed: "text-red-600",
refunded: "text-purple-600",
};

const formatStatus = (status: string) => {
return status.charAt(0).toUpperCase() + status.slice(1);
};

if (authLoading || loading) {
return (
<div className="min-h-[60vh] flex items-center justify-center px-4">
<div className="text-center">
<div className="animate-spin w-10 h-10 border-4 border-brand-green border-t-transparent rounded-full mx-auto mb-4"></div>
<p className="text-gray-500 text-sm">Loading your orders...</p>
</div>
</div>
);
}

return (
<div className="bg-gray-50 min-h-screen py-8 md:py-12">
<div className="max-w-5xl mx-auto px-4">

    {/* Page Header */}
    <div className="mb-8">
      <p className="text-sm font-medium text-brand-green mb-1">
        Your Account
      </p>

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-brand-brown">
            My Orders
          </h1>

          <p className="text-gray-500 mt-2">
            View and track all your orders in one place.
          </p>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center justify-center gap-2 bg-brand-green text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-brand-green-light transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>

    {/* Order Count */}
    {orders.length > 0 && (
      <div className="bg-white border border-gray-100 rounded-xl px-5 py-4 mb-5 shadow-sm">
        <p className="text-sm text-gray-500">
          You have{" "}
          <span className="font-bold text-brand-brown">
            {orders.length}
          </span>{" "}
          {orders.length === 1 ? "order" : "orders"}.
        </p>
      </div>
    )}

    {/* Empty State */}
    {orders.length === 0 ? (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 text-center">

        <div className="w-20 h-20 mx-auto rounded-full bg-brand-cream flex items-center justify-center mb-5">
          <svg
            className="w-10 h-10 text-brand-green"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.7}
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-brand-brown mb-2">
          No Orders Yet
        </h2>

        <p className="text-gray-500 max-w-md mx-auto mb-6">
          You haven&apos;t placed any orders yet. Explore our products and
          place your first order today.
        </p>

        <Link
          href="/shop"
          className="inline-flex items-center justify-center bg-brand-green text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-green-light transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    ) : (
      <div className="space-y-5">

        {orders.map((order) => {
          const firstItem = order.items?.[0];
          const remainingItems = Math.max(
            (order.items?.length || 0) - 1,
            0
          );

          return (
            <div
              key={order.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >

              {/* Order Header */}
              <div className="px-5 md:px-6 py-4 border-b border-gray-100 bg-gray-50/70">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                      Order Number
                    </p>

                    <p className="font-bold text-brand-brown text-lg">
                      #{order.orderNumber}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(order.createdAt).toLocaleDateString(
                        "en-BD",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center px-3 py-1.5 rounded-full border text-xs font-semibold ${
                        statusColors[order.orderStatus] ||
                        "bg-gray-50 text-gray-700 border-gray-200"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current mr-2"></span>
                      {formatStatus(order.orderStatus)}
                    </span>

                    <span className="font-bold text-brand-green text-lg">
                      {formatPrice(parseFloat(order.total))}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Body */}
              <div className="p-5 md:p-6">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                  {/* Product Preview */}
                  <div className="flex items-center gap-4 min-w-0">

                    {firstItem?.image ? (
                      <img
                        src={firstItem.image}
                        alt={firstItem.name}
                        className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover border border-gray-100 bg-gray-50 flex-shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-brand-cream flex items-center justify-center flex-shrink-0">
                        <svg
                          className="w-8 h-8 text-brand-green"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                          />
                        </svg>
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="font-semibold text-gray-800 truncate">
                        {firstItem?.name || "Order Item"}
                      </p>

                      {firstItem && (
                        <p className="text-sm text-gray-500 mt-1">
                          Quantity: {firstItem.quantity}
                        </p>
                      )}

                      {remainingItems > 0 && (
                        <p className="text-sm text-brand-green font-medium mt-1">
                          + {remainingItems} more{" "}
                          {remainingItems === 1 ? "item" : "items"}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Payment */}
                  <div className="md:text-right">
                    <p className="text-xs text-gray-500 uppercase tracking-wide">
                      Payment
                    </p>

                    <p className="text-sm font-medium text-gray-700 capitalize mt-1">
                      {order.paymentMethod?.replace("_", " ") || "N/A"}
                    </p>

                    <p
                      className={`text-xs font-semibold mt-1 ${
                        paymentStatusColors[order.paymentStatus] ||
                        "text-gray-600"
                      }`}
                    >
                      {formatStatus(order.paymentStatus)}
                    </p>
                  </div>

                  {/* Details Button */}
                  <div className="md:ml-auto">
                    <Link
                      href={`/orders/${order.orderNumber}`}
                      className="w-full md:w-auto inline-flex items-center justify-center gap-2 border border-brand-green text-brand-green px-5 py-2.5 rounded-lg font-semibold hover:bg-brand-green hover:text-white transition-colors"
                    >
                      View Details
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    )}
  </div>
</div>

);
}