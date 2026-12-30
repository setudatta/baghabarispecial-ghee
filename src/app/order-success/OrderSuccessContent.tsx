"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");

  return (
    <div className="py-16">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-display font-bold text-brand-brown mb-4">
            Order Placed Successfully!
          </h1>
          
          <p className="text-gray-600 mb-6">
            Thank you for your order. We have received your order and will process it shortly.
          </p>

          {orderNumber && (
            <div className="bg-brand-cream rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-500">Your Order Number</p>
              <p className="text-2xl font-bold text-brand-brown">{orderNumber}</p>
            </div>
          )}

          <div className="bg-gray-50 rounded-lg p-4 mb-6 text-sm text-left">
            <h3 className="font-bold text-brand-brown mb-2">What&apos;s Next?</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-brand-green mt-0.5">✓</span>
                We will confirm your order via phone call
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-green mt-0.5">✓</span>
                Your order will be processed within 24 hours
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-green mt-0.5">✓</span>
                Cash on Delivery - pay when you receive
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/shop"
              className="bg-brand-green text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-green-light transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="border border-brand-green text-brand-green px-6 py-3 rounded-lg font-bold hover:bg-brand-green/5 transition-colors"
            >
              Go to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
