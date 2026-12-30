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

export default function CustomerOrderDetailsPage() {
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
      `/api/orders?orderNumber=${encodeURIComponent(orderNumber)}`
    );

    if (res.status === 401) {
      router.push("/login");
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

const formatStatus = (status: string) => {
return status.charAt(0).toUpperCase() + status.slice(1);
};

if (loading) {
return (
<div className="min-h-[60vh] flex items-center justify-center px-4">
<div className="text-center">
<div className="animate-spin w-10 h-10 border-4 border-brand-green border-t-transparent rounded-full mx-auto mb-4"></div>
<p className="text-gray-500 text-sm">
Loading order details...
</p>
</div>
</div>
);
}

if (error || !order) {
return (
<div className="min-h-[60vh] bg-gray-50 flex items-center justify-center px-4 py-12">
<div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center max-w-md w-full">

      <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-5">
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

      <h1 className="text-2xl font-bold text-brand-brown mb-2">
        Order Not Found
      </h1>

      <p className="text-gray-500 mb-6">
        We couldn&apos;t find the order you&apos;re looking for.
      </p>

      <Link
        href="/orders"
        className="inline-flex items-center justify-center bg-brand-green text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-green-light transition-colors"
      >
        Back to My Orders
      </Link>
    </div>
  </div>
);

}

return (
<div className="bg-gray-50 min-h-screen py-6 md:py-10">
<div className="max-w-5xl mx-auto px-4">

    {/* Back */}
    <Link
      href="/orders"
      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:underline mb-5"
    >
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
          d="M15 19l-7-7 7-7"
        />
      </svg>
      Back to My Orders
    </Link>

    {/* Header */}
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-5">

      <div className="p-5 md:p-7">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

          <div>
            <p className="text-sm text-gray-500 mb-1">
              Order Details
            </p>

            <h1 className="text-2xl md:text-3xl font-display font-bold text-brand-brown">
              #{order.orderNumber}
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Placed on{" "}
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

          <div className="md:text-right">
            <span
              className={`inline-flex items-center px-4 py-2 rounded-full border text-sm font-semibold ${
                statusColors[order.orderStatus] ||
                "bg-gray-50 text-gray-700 border-gray-200"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-current mr-2"></span>
              {formatStatus(order.orderStatus)}
            </span>

            <p className="text-2xl font-bold text-brand-green mt-2">
              {formatPrice(parseFloat(order.total))}
            </p>

            <p className="text-xs text-gray-500">
              Order Total
            </p>
          </div>
        </div>
      </div>

      {/* Status Progress */}
      {order.orderStatus !== "cancelled" &&
        order.orderStatus !== "returned" && (
          <div className="border-t border-gray-100 px-5 md:px-7 py-5">
            <div className="grid grid-cols-4 gap-2">

              {["pending", "confirmed", "processing", "shipped"].map(
                (status, index) => {
                  const statusOrder = [
                    "pending",
                    "confirmed",
                    "processing",
                    "packed",
                    "shipped",
                    "delivered",
                  ];

                  const currentIndex =
                    statusOrder.indexOf(order.orderStatus);

                  const stepIndex = statusOrder.indexOf(status);

                  const active = currentIndex >= stepIndex;

                  return (
                    <div key={status} className="relative">

                      <div
                        className={`h-1.5 rounded-full ${
                          active
                            ? "bg-brand-green"
                            : "bg-gray-200"
                        }`}
                      />

                      <p
                        className={`text-[11px] md:text-xs mt-2 ${
                          active
                            ? "text-brand-green font-semibold"
                            : "text-gray-400"
                        }`}
                      >
                        {formatStatus(status)}
                      </p>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        )}
    </div>

    {/* Items */}
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-7 mb-5">

      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-brand-brown">
          Ordered Items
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
            className="py-4 first:pt-0 last:pb-0 flex items-center gap-4"
          >

            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 md:w-24 md:h-24 rounded-xl object-cover border border-gray-100 bg-gray-50 flex-shrink-0"
              />
            ) : (
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl bg-brand-cream flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-9 h-9 text-brand-green"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeWidth={1.5}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
            )}

            <div className="flex-1 min-w-0">

              <h3 className="font-semibold text-gray-800">
                {item.name}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {formatPrice(item.price)} × {item.quantity}
              </p>
            </div>

            <div className="text-right">
              <p className="font-bold text-gray-800">
                {formatPrice(
                  item.total ?? item.price * item.quantity
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Customer + Delivery */}
    <div className="grid md:grid-cols-2 gap-5 mb-5">

      {/* Delivery */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-7">

        <h2 className="text-xl font-bold text-brand-brown mb-5">
          Delivery Address
        </h2>

        <div className="space-y-4 text-sm">

          <div>
            <p className="text-gray-500 mb-1">
              Name
            </p>
            <p className="font-semibold text-gray-800">
              {order.name}
            </p>
          </div>

          <div>
            <p className="text-gray-500 mb-1">
              Phone
            </p>
            <p className="font-semibold text-gray-800">
              {order.phone}
            </p>
          </div>

          {order.email && (
            <div>
              <p className="text-gray-500 mb-1">
                Email
              </p>
              <p className="font-medium text-gray-800 break-all">
                {order.email}
              </p>
            </div>
          )}

          <div>
            <p className="text-gray-500 mb-1">
              Address
            </p>

            <p className="font-medium text-gray-800 leading-relaxed">
              {order.fullAddress}
              <br />
              {order.upazila}, {order.district}
              <br />
              {order.division}
              {order.postalCode
                ? ` - ${order.postalCode}`
                : ""}
            </p>
          </div>

          {order.deliveryNote && (
            <div className="bg-amber-50 border border-amber-100 rounded-lg p-3">
              <p className="text-xs font-semibold text-amber-700 mb-1">
                Delivery Note
              </p>

              <p className="text-sm text-amber-800">
                {order.deliveryNote}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Payment */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-7">

        <h2 className="text-xl font-bold text-brand-brown mb-5">
          Payment Information
        </h2>

        <div className="space-y-5">

          <div>
            <p className="text-sm text-gray-500 mb-1">
              Payment Method
            </p>

            <p className="font-semibold text-gray-800 capitalize">
              {order.paymentMethod?.replace("_", " ") || "N/A"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-1">
              Payment Status
            </p>

            <span className="inline-flex px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold capitalize">
              {order.paymentStatus}
            </span>
          </div>

          <div className="border-t border-gray-100 pt-5 space-y-3 text-sm">

            <div className="flex justify-between">
              <span className="text-gray-500">
                Subtotal
              </span>

              <span className="font-medium">
                {formatPrice(parseFloat(order.subtotal))}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">
                Delivery Charge
              </span>

              <span className="font-medium">
                {formatPrice(
                  parseFloat(order.deliveryCharge)
                )}
              </span>
            </div>

            {parseFloat(order.discount) > 0 && (
              <div className="flex justify-between text-green-600">
                <span>
                  Discount
                </span>

                <span>
                  -{" "}
                  {formatPrice(
                    parseFloat(order.discount)
                  )}
                </span>
              </div>
            )}

            <div className="border-t border-gray-100 pt-3 flex justify-between">
              <span className="font-bold text-gray-800">
                Total
              </span>

              <span className="font-bold text-xl text-brand-green">
                {formatPrice(parseFloat(order.total))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Actions */}
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">

      <div className="flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center">

        <div>
          <p className="font-semibold text-brand-brown">
            Need help with your order?
          </p>

          <p className="text-sm text-gray-500 mt-1">
            Keep your order number handy when contacting us.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">

          <Link
            href="/orders"
            className="inline-flex items-center justify-center border border-gray-200 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            My Orders
          </Link>

          <Link
            href="/shop"
            className="inline-flex items-center justify-center bg-brand-green text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-brand-green-light transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>

  </div>
</div>

);
}
