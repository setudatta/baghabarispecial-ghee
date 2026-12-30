"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export default function AdminCustomersPage() {
  const router = useRouter();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const params = search ? `?search=${encodeURIComponent(search)}` : "";
      const res = await fetch(`/api/admin/customers${params}`);
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      setCustomers(data.customers || []);
    } catch (error) {
      console.error("Error fetching customers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCustomers();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        <aside className="w-64 bg-brand-brown text-white min-h-screen p-4 hidden lg:block">
          <div className="mb-8">
            <h2 className="font-display text-xl font-bold">Admin Panel</h2>
            <p className="text-white/60 text-sm">Baghabari Special Ghee</p>
          </div>
          <nav className="space-y-1">
            <Link href="/admin/dashboard" className="block px-4 py-2.5 rounded-lg hover:bg-white/10">Dashboard</Link>
            <Link href="/admin/products" className="block px-4 py-2.5 rounded-lg hover:bg-white/10">Products</Link>
            <Link href="/admin/orders" className="block px-4 py-2.5 rounded-lg hover:bg-white/10">Orders</Link>
            <Link href="/admin/customers" className="block px-4 py-2.5 rounded-lg bg-white/10 font-medium">Customers</Link>
          </nav>
          <div className="mt-8 pt-4 border-t border-white/20">
            <Link href="/" className="block px-4 py-2.5 rounded-lg hover:bg-white/10 text-white/60">View Store</Link>
          </div>
        </aside>

        <main className="flex-1 p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-display font-bold text-brand-brown">Customers</h1>
            <p className="text-gray-500">{customers.length} customers</p>
          </div>

          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search customers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green bg-white"
              />
              <button type="submit" className="bg-brand-brown text-white px-6 py-2.5 rounded-lg font-medium">
                Search
              </button>
            </div>
          </form>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {loading ? (
              <div className="p-8 text-center text-gray-500">Loading...</div>
            ) : customers.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No customers found</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Customer</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Contact</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Role</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {customers.map((customer) => (
                      <tr key={customer.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-brand-green/10 rounded-full flex items-center justify-center">
                              <span className="text-brand-green font-bold text-sm">
                                {customer.name.charAt(0).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-brand-brown">{customer.name}</p>
                              <p className="text-xs text-gray-500">ID: {customer.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm">{customer.email}</p>
                          {customer.phone && <p className="text-xs text-gray-500">{customer.phone}</p>}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            customer.role === "admin" ? "bg-brand-gold/10 text-brand-gold-dark" : "bg-gray-100 text-gray-600"
                          }`}>
                            {customer.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            customer.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                          }`}>
                            {customer.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {new Date(customer.createdAt).toLocaleDateString("en-BD")}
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
