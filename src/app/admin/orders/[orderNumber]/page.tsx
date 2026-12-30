"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  total?: number;
  image?: string;
  productId?: number;
}

interface Order {
  id: number;
  orderNumber: string;
  userId?: number | null;
  name: string;
  phone: string;
  email?: string;
  division: string;
  district: string;
  upazila: string;
  postalCode?: string;
  fullAddress: string;
  deliveryNote?: string;
  subtotal: string;
  deliveryCharge: string;
  discount: string;
  total: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export default function AdminOrderDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const orderNumber = params.orderNumber as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderNumber) return;

    const fetchOrder = async () => {
      try {
        const res = await fetch(
          `/api/admin/orders/${encodeURIComponent(orderNumber)}`
        );

        if (res.status === 401) {
          router.push("/admin/login");
          return;
        }

        if (res.status === 404) {
          setError("Order not found");
          return;
        }

        if (!res.ok) {
          throw new Error("Failed to fetch order");
        }

        const data = await res.json();
        setOrder(data.order);
      } catch (error) {
        console.error("Error fetching order:", error);
        setError("Failed to load order details");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderNumber, router]);

  // Update Order Status
  const updateOrderStatus = async (status: string) => {
    if (!order) return;

    try {
      const res = await fetch(`/api/orders/${order.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderStatus: status,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update order status");
      }

      setOrder((prev) =>
        prev
          ? {
              ...prev,
              orderStatus: status,
            }
          : prev
      );
    } catch (error) {
      console.error("Error updating order status:", error);
      alert("Failed to update order status");
    }
  };

  // Update Payment Status
  const updatePaymentStatus = async (status: string) => {
    if (!order) return;

    try {
      const res = await fetch(`/api/orders/${order.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentStatus: status,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update payment status");
      }

      setOrder((prev) =>
        prev
          ? {
              ...prev,
              paymentStatus: status,
            }
          : prev
      );
    } catch (error) {
      console.error("Error updating payment status:", error);
      alert("Failed to update payment status");
    }
  };

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    processing: "bg-indigo-100 text-indigo-700",
    packed: "bg-purple-100 text-purple-700",
    shipped: "bg-cyan-100 text-cyan-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
    returned: "bg-gray-100 text-gray-700",
  };

  const paymentStatusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    paid: "bg-green-100 text-green-700",
    failed: "bg-red-100 text-red-700",
    refunded: "bg-purple-100 text-purple-700",
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="flex justify-center items-center py-32">
          <div className="text-center">
            <div className="animate-spin w-10 h-10 border-4 border-brand-green border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-500">Loading order details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-xl mx-auto pt-20">
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg
                className="w-8 h-8 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>

            <h1 className="text-2xl font-bold text-gray-700 mb-3">
              Order Not Found
            </h1>

            <p className="text-gray-500 mb-6">
              We couldn&apos;t find this order. Please go back and try again.
            </p>

            <Link
              href="/admin/orders"
              className="inline-flex items-center justify-center bg-brand-green text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-green-light transition-colors"
            >
              ← Back to Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-brand-brown text-white min-h-screen p-4 hidden lg:block">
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
              className="block px-4 py-2.5 rounded-lg hover:bg-white/10"
            >
              Dashboard
            </Link>

            <Link
              href="/admin/products"
              className="block px-4 py-2.5 rounded-lg hover:bg-white/10"
            >
              Products
            </Link>

            <Link
              href="/admin/orders"
              className="block px-4 py-2.5 rounded-lg bg-white/10 font-medium"
            >
              Orders
            </Link>

            <Link
              href="/admin/customers"
              className="block px-4 py-2.5 rounded-lg hover:bg-white/10"
            >
              Customers
            </Link>
          </nav>

          <div className="mt-8 pt-4 border-t border-white/20">
            <Link
              href="/"
              className="block px-4 py-2.5 rounded-lg hover:bg-white/10 text-white/60"
            >
              View Store
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6">
          <div className="max-w-6xl mx-auto">
            {/* Back Button */}
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:underline mb-5"
            >
              ← Back to Orders
            </Link>

            {/* Order Header */}
            <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div>
                  <p className="text-sm text-gray-500 mb-1">
                    Order Number
                  </p>

                  <h1 className="text-2xl md:text-3xl font-display font-bold text-brand-brown">
                    #{order.orderNumber}
                  </h1>

                  <p className="text-sm text-gray-500 mt-2">
                    Placed on{" "}
                    {new Date(order.createdAt).toLocaleDateString("en-BD", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}{" "}
                    at{" "}
                    {new Date(order.createdAt).toLocaleTimeString("en-BD", {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                <div className="text-left md:text-right">
                  <p className="text-sm text-gray-500 mb-2">
                    Order Status
                  </p>

                  <select
                    value={order.orderStatus}
                    onChange={(e) => updateOrderStatus(e.target.value)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-semibold border-0 outline-none cursor-pointer ${statusColors[order.orderStatus] || "bg-gray-100 text-gray-700"}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="processing">Processing</option>
                    <option value="packed">Packed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="returned">Returned</option>
                  </select>

                  <p className="text-2xl font-bold text-brand-green mt-3">
                    {formatPrice(parseFloat(order.total))}
                  </p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6 mb-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-brand-brown">
                  Order Items
                </h2>

                <span className="text-sm text-gray-500">
                  {order.items.length}{" "}
                  {order.items.length === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="divide-y divide-gray-100">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover border border-gray-100"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
                          <svg
                            className="w-7 h-7"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                            />
                          </svg>
                        </div>
                      )}

                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.name}
                        </p>

                        <p className="text-sm text-gray-500 mt-1">
                          {formatPrice(item.price)} × {item.quantity}
                        </p>
                      </div>
                    </div>

                    <p className="font-bold text-gray-800">
                      {formatPrice(
                        item.total ?? item.price * item.quantity
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer + Delivery */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Customer Information */}
              <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
                <h2 className="text-xl font-bold text-brand-brown mb-5">
                  Customer Information
                </h2>

                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-gray-500 mb-1">Name</p>
                    <p className="font-semibold text-gray-800">
                      {order.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500 mb-1">Phone</p>

                    <a
                      href={`tel:${order.phone}`}
                      className="font-semibold text-brand-green hover:underline"
                    >
                      {order.phone}
                    </a>
                  </div>

                  {order.email && (
                    <div>
                      <p className="text-gray-500 mb-1">Email</p>

                      <a
                        href={`mailto:${order.email}`}
                        className="font-semibold text-brand-green hover:underline break-all"
                      >
                        {order.email}
                      </a>
                    </div>
                  )}

                  <div>
                    <p className="text-gray-500 mb-1">Customer ID</p>
                    <p className="font-semibold text-gray-800">
                      {order.userId ?? "Guest Order"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Delivery Information */}
              <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
                <h2 className="text-xl font-bold text-brand-brown mb-5">
                  Delivery Information
                </h2>

                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-gray-500 mb-1">Full Address</p>
                    <p className="font-medium text-gray-800 leading-relaxed">
                      {order.fullAddress}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500 mb-1">Area</p>
                    <p className="font-medium text-gray-800">
                      {order.upazila}, {order.district}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500 mb-1">Division</p>
                    <p className="font-medium text-gray-800">
                      {order.division}
                    </p>
                  </div>

                  {order.postalCode && (
                    <div>
                      <p className="text-gray-500 mb-1">Postal Code</p>
                      <p className="font-medium text-gray-800">
                        {order.postalCode}
                      </p>
                    </div>
                  )}

                  {order.deliveryNote && (
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-500 mb-1">
                        Delivery Note
                      </p>

                      <p className="font-medium text-gray-800 leading-relaxed">
                        {order.deliveryNote}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Payment + Order Summary */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Payment Information */}
              <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
                <h2 className="text-xl font-bold text-brand-brown mb-5">
                  Payment Information
                </h2>

                <div className="space-y-5">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">
                      Payment Method
                    </p>

                    <p className="font-semibold text-gray-800 capitalize">
                      {order.paymentMethod.replace("_", " ")}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-2">
                      Payment Status
                    </p>

                    <select
                      value={order.paymentStatus}
                      onChange={(e) =>
                        updatePaymentStatus(e.target.value)
                      }
                      className={`px-4 py-2.5 rounded-lg text-sm font-semibold border-0 outline-none cursor-pointer ${
                        paymentStatusColors[order.paymentStatus] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="failed">Failed</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-2xl shadow-sm p-5 md:p-6">
                <h2 className="text-xl font-bold text-brand-brown mb-5">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">
                      Subtotal
                    </span>

                    <span className="font-medium text-gray-800">
                      {formatPrice(parseFloat(order.subtotal))}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">
                      Delivery Charge
                    </span>

                    <span className="font-medium text-gray-800">
                      {formatPrice(
                        parseFloat(order.deliveryCharge)
                      )}
                    </span>
                  </div>

                  {parseFloat(order.discount) > 0 && (
                    <div className="flex justify-between gap-4 text-green-600">
                      <span>Discount</span>

                      <span className="font-medium">
                        -{" "}
                        {formatPrice(
                          parseFloat(order.discount)
                        )}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-gray-100 pt-4 mt-4 flex justify-between items-center gap-4">
                    <span className="text-lg font-bold text-gray-800">
                      Total
                    </span>

                    <span className="text-xl font-bold text-brand-green">
                      {formatPrice(parseFloat(order.total))}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 pb-8">
              <Link
                href="/admin/orders"
                className="inline-flex items-center justify-center bg-brand-green text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-green-light transition-colors"
              >
                ← Back to Orders
              </Link>

              <a
                href={`tel:${order.phone}`}
                className="inline-flex items-center justify-center border border-brand-green text-brand-green px-6 py-3 rounded-lg font-bold hover:bg-brand-green/5 transition-colors"
              >
                📞 Call Customer
              </a>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
