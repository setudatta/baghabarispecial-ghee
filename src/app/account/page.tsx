"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AccountPage() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <div className="py-16 text-center">
        <div className="animate-spin w-8 h-8 border-4 border-brand-green border-t-transparent rounded-full mx-auto"></div>
      </div>
    );
  }

  if (!user) {
    router.push("/login");
    return null;
  }

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-display font-bold text-brand-brown mb-8">My Account</h1>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="font-display text-xl font-bold text-brand-brown mb-4">Profile Information</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium">{user.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
              {user.phone && (
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-medium">{user.phone}</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <Link href="/orders" className="block bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <h3 className="font-bold text-brand-brown mb-1">My Orders</h3>
              <p className="text-sm text-gray-500">View your order history and track orders</p>
            </Link>

            <button
              onClick={() => { logout(); router.push("/"); }}
              className="block w-full text-left bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="font-bold text-red-600 mb-1">Logout</h3>
              <p className="text-sm text-gray-500">Sign out of your account</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
