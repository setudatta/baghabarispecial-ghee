"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Is your ghee 100% pure?",
    a: "Yes, our ghee is made from 100% pure cow milk cream (malai) using traditional methods. We do not use any additives, preservatives, or artificial flavors.",
  },
  {
    q: "Is your product BSTI approved?",
    a: "Yes, Anil Ghosh's Baghabari Special Ghee is BSTI Approved (BDS 908:2012), meeting the highest national quality standards for pure ghee production.",
  },
  {
    q: "What is the shelf life of the ghee?",
    a: "Our ghee has a shelf life of 12 months from the date of manufacturing when stored properly in a cool, dry place. Once opened, please keep refrigerated.",
  },
  {
    q: "Do you offer Cash on Delivery?",
    a: "Yes, we offer Cash on Delivery (COD) for all orders within Bangladesh. Pay when you receive your order.",
  },
  {
    q: "How long does delivery take?",
    a: "Inside Dhaka: 1-2 business days. Outside Dhaka: 3-5 business days. During peak seasons, it may take an additional day.",
  },
  {
    q: "What are the delivery charges?",
    a: "Inside Dhaka: ৳80. Outside Dhaka: ৳130. Free delivery on orders above ৳1000 inside Dhaka.",
  },
  {
    q: "Can I return the product?",
    a: "If you receive a damaged or expired product, please contact us within 24 hours of delivery with photos. We will arrange a replacement or refund.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently, we deliver within Bangladesh. For international orders, please contact us directly.",
  },
  {
    q: "How is the ghee packaged?",
    a: "Our ghee is packaged in food-grade containers to ensure freshness and quality during transit.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We currently accept Cash on Delivery. Online payment options like bKash, Nagad, and Rocket will be available soon.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="py-8">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold text-brand-brown mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600">
            Find answers to common questions about our products and services
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left px-6 py-4 flex items-center justify-between"
              >
                <span className="font-medium text-brand-brown pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-gray-600">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
