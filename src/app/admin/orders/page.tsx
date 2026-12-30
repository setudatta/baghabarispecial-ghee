"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";

interface Order {
  id: number;
  orderNumber: string;
  name: string;
  phone: string;
  email?: string;
  district: string;
  upazila: string;
  total: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  items: Array<{ name: string; quantity: number; price: number }>;
}

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    try {
      const params = new URLSearchParams();

      if (statusFilter !== "all") {
        params.set("status", statusFilter);
      }

      if (search) {
        params.set("search", search);
      }

      const res = await fetch(`/api/admin/orders?${params.toString()}`);

      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = await res.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (
    orderId: number,
    status: string
  ) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderStatus: status,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update");
      }

      fetchOrders();
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  const updatePaymentStatus = async (
    orderId: number,
    status: string
  ) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentStatus: status,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update");
      }

      fetchOrders();
    } catch (error) {
      console.error("Error updating payment:", error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrders();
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

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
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

        <main className="flex-1 p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-display font-bold text-brand-brown">
              Orders
            </h1>

            <p className="text-gray-500">
              {orders.length} orders
            </p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <form
                onSubmit={handleSearch}
                className="flex-1"
              >
                <input
                  type="text"
                  placeholder="Search by order number or name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                />
              </form>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
                className="px-4 py-2.5 border border-gray-200 rounded-lg bg-white"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {loading ? (
              <div className="p-8 text-center text-gray-500">
                Loading...
              </div>
            ) : orders.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No orders found
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                        Order
                      </th>

                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                        Customer
                      </th>

                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                        Total
                      </th>

                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                        Payment
                      </th>

                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                        Status
                      </th>

                      <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {orders.map((order) => (
                      <tr
                        key={order.id}
                        className="hover:bg-gray-50"
                      >
                        {/* Order */}
                        <td className="px-6 py-4">
                          <Link
                            href={`/admin/orders/${order.orderNumber}`}
                            className="group inline-block"
                          >
                            <p className="font-medium text-brand-brown group-hover:text-brand-green group-hover:underline">
                              {order.orderNumber}
                            </p>

                            <p className="text-xs text-gray-500">
                              {new Date(
                                order.createdAt
                              ).toLocaleDateString("en-BD")}
                            </p>
                          </Link>
                        </td>

                        {/* Customer */}
                        <td className="px-6 py-4">
                          <p className="font-medium">
                            {order.name}
                          </p>

                          <p className="text-xs text-gray-500">
                            {order.phone}
                          </p>

                          <p className="text-xs text-gray-500">
                            {order.district}
                          </p>
                        </td>

                        {/* Total */}
                        <td className="px-6 py-4">
                          <p className="font-bold text-brand-green">
                            {formatPrice(
                              parseFloat(order.total)
                            )}
                          </p>

                          <p className="text-xs text-gray-500 capitalize">
                            {order.paymentMethod}
                          </p>
                        </td>

                        {/* Payment */}
                        <td className="px-6 py-4">
                          <select
                            value={order.paymentStatus}
                            onChange={(e) =>
                              updatePaymentStatus(
                                order.id,
                                e.target.value
                              )
                            }
                            className="text-xs border rounded px-2 py-1 bg-white"
                          >
                            <option value="pending">
                              Pending
                            </option>

                            <option value="paid">
                              Paid
                            </option>

                            <option value="failed">
                              Failed
                            </option>

                            <option value="refunded">
                              Refunded
                            </option>
                          </select>
                        </td>

                        {/* Status */}
                        <td className="px-6 py-4">
                          <select
                            value={order.orderStatus}
                            onChange={(e) =>
                              updateOrderStatus(
                                order.id,
                                e.target.value
                              )
                            }
                            className={`text-xs border rounded px-2 py-1 ${
                              statusColors[
                                order.orderStatus
                              ] || ""
                            } bg-white`}
                          >
                            <option value="pending">
                              Pending
                            </option>

                            <option value="confirmed">
                              Confirmed
                            </option>

                            <option value="processing">
                              Processing
                            </option>

                            <option value="packed">
                              Packed
                            </option>

                            <option value="shipped">
                              Shipped
                            </option>

                            <option value="delivered">
                              Delivered
                            </option>

                            <option value="cancelled">
                              Cancelled
                            </option>
                          </select>
                        </td>

                        {/* Action */}
                        <td className="px-6 py-4 text-right">
                          <Link
                            href={`/admin/orders/${order.orderNumber}`}
                            className="inline-block px-3 py-1.5 rounded-lg text-xs font-medium text-brand-green border border-brand-green hover:bg-brand-green hover:text-white transition-colors"
                          >
                            View Details
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}