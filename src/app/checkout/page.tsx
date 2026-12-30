"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import { formatPrice, getDeliveryCharge } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: "",
    email: user?.email || "",
    division: "Dhaka",
    district: "Dhaka",
    upazila: "",
    postalCode: "",
    fullAddress: "",
    deliveryNote: "",
  });

  const subtotal = getSubtotal();
  const deliveryCharge = form.division === "Dhaka" && ["Dhaka", "Gazipur", "Narayanganj", "Savar"].includes(form.district)
    ? (subtotal >= 1000 ? 0 : 80)
    : 130;
  const total = subtotal + deliveryCharge;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.name || !form.phone || !form.division || !form.district || !form.upazila || !form.fullAddress) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    if (items.length === 0) {
      showToast("Your cart is empty", "error");
      return;
    }

    setLoading(true);
    try {
      const orderItems = items.map((item) => ({
        productId: item.id,
        variantId: item.variantId,
        name: item.name,
        variant: item.variant,
        price: item.discountPrice || item.price,
        quantity: item.quantity,
        total: (item.discountPrice || item.price) * item.quantity,
        image: item.image,
      }));

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          name: form.name,
          phone: form.phone,
          email: form.email,
          division: form.division,
          district: form.district,
          upazila: form.upazila,
          postalCode: form.postalCode,
          fullAddress: form.fullAddress,
          deliveryNote: form.deliveryNote,
          subtotal,
          deliveryCharge,
          discount: 0,
          total,
          items: orderItems,
          paymentMethod: "cod",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to place order");
      }

      clearCart();
      showToast("Order placed successfully!", "success");
      router.push(`/order-success?order=${data.order.orderNumber}`);
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Failed to place order", "error");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-brand-brown mb-4">Your cart is empty</h1>
        <p className="text-gray-600 mb-6">Add some products before checking out.</p>
        <a href="/shop" className="bg-brand-green text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-green-light">
          Shop Now
        </a>
      </div>
    );
  }

  const divisions = ["Dhaka", "Chattogram", "Rajshahi", "Khulna", "Barishal", "Sylhet", "Rangpur", "Mymensingh"];
  
  const districts: Record<string, string[]> = {
    Dhaka: ["Dhaka", "Gazipur", "Narayanganj", "Savar", "Tangail", "Manikganj", "Munshiganj", "Faridpur", "Gopalganj", "Madaripur", "Rajbari", "Shariatpur"],
    Chattogram: ["Chattogram", "Cox's Bazar", "Comilla", "Chandpur", "Lakshmipur", "Noakhali", "Feni", "Khagrachari", "Rangamati", "Bandarban"],
    Rajshahi: ["Rajshahi", "Natore", "Naogaon", "Chapainawabganj", "Sirajganj", "Pabna", "Bogura", "Joypurhat"],
    Khulna: ["Khulna", "Bagerhat", "Satkhira", "Jessore", "Jhenaidah", "Magura", "Narail", "Kushtia", "Meherpur"],
    Barishal: ["Barishal", "Bhola", "Patuakhali", "Pirojpur", "Jhalokati", "Barguna", "Barisal"],
    Sylhet: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
    Rangpur: ["Rangpur", "Dinajpur", "Gaibandha", "Kurigram", "Lalmonirhat", "Nilphamari", "Panchagarh", "Thakurgaon"],
    Mymensingh: ["Mymensingh", "Jamalpur", "Netrokona", "Sherpur"],
  };

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-display font-bold text-brand-brown mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Shipping Information */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="font-display text-xl font-bold text-brand-brown mb-4">Shipping Information</h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="01XXXXXXXXX"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Division *</label>
                    <select
                      name="division"
                      value={form.division}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green bg-white"
                    >
                      {divisions.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">District *</label>
                    <select
                      name="district"
                      value={form.district}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green bg-white"
                    >
                      {(districts[form.division] || []).map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Upazila/Thana *</label>
                    <input
                      type="text"
                      name="upazila"
                      value={form.upazila}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                    <input
                      type="text"
                      name="postalCode"
                      value={form.postalCode}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Address *</label>
                    <textarea
                      name="fullAddress"
                      value={form.fullAddress}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                      placeholder="House #, Road #, Area, Landmark"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Note</label>
                    <input
                      type="text"
                      name="deliveryNote"
                      value={form.deliveryNote}
                      onChange={handleChange}
                      placeholder="Any special instructions for delivery"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="font-display text-xl font-bold text-brand-brown mb-4">Payment Method</h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border-2 border-brand-green rounded-lg bg-brand-green/5 cursor-pointer">
                    <input type="radio" name="payment" value="cod" checked readOnly className="text-brand-green" />
                    <div>
                      <p className="font-medium text-brand-brown">Cash on Delivery (COD)</p>
                      <p className="text-sm text-gray-500">Pay when you receive your order</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                <h2 className="font-display text-xl font-bold text-brand-brown mb-4">Order Summary</h2>
                
                {/* Items */}
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {items.map((item) => {
                    const price = item.discountPrice || item.price;
                    return (
                      <div key={`${item.id}-${item.variantId}`} className="flex justify-between text-sm">
                        <div className="flex-1 min-w-0">
                          <p className="truncate">{item.name}</p>
                          <p className="text-gray-500 text-xs">
                            {item.variant ? `${item.variant} × ` : ""}{item.quantity}
                          </p>
                        </div>
                        <span className="font-medium ml-2">{formatPrice(price * item.quantity)}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t pt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery</span>
                    <span>
                      {deliveryCharge === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        formatPrice(deliveryCharge)
                      )}
                    </span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-brand-green">{formatPrice(total)}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-green hover:bg-brand-green-light disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-lg font-bold text-center mt-6 transition-colors"
                >
                  {loading ? "Placing Order..." : "Place Order"}
                </button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  By placing this order, you agree to our Terms & Conditions
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
