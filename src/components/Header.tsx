"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [logo, setLogo] = useState("/uploads/logo/logo.png");

  const { getItemCount } = useCart();
  const { user, logout } = useAuth();

  // Load company logo from database
  useEffect(() => {
    const fetchLogo = async () => {
      try {
        const res = await fetch("/api/settings/logo", {
          method: "GET",
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch logo");
        }

        const data = await res.json();

        if (data.logo && typeof data.logo === "string") {
          setLogo(data.logo);
        }
      } catch (error) {
        console.error("Error fetching company logo:", error);

        // Keep default logo if API fails
        setLogo("/uploads/logo/logo.png");
      }
    };

    fetchLogo();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (searchQuery.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(
        searchQuery.trim()
      )}`;
    }
  };

  return (
    <header className="bg-brand-green text-white sticky top-0 z-40 shadow-lg">
      {/* Announcement Bar */}
      <div className="bg-brand-gold text-brand-brown text-center py-2 text-sm font-medium">
        <span className="hidden md:inline">
          🎉 Free delivery on orders above ৳1000 |{" "}
        </span>
        <span>Authentic Baghabari Gawa Ghee Since 1992</span>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-18 h-18 md:w-22 md:h-22 bg-white rounded-full flex items-center justify-center p-0 overflow-hidden">

              <img
                src={logo}
                alt="Baghabari Special Ghee"
                className="w-full h-full object-contain rounded-full scale-105"
                onError={() => {
                  setLogo("/uploads/logo/logo.png");
                }}
              />
            </div>

            <div className="hidden sm:block">
              <h1 className="font-display text-lg md:text-xl font-bold leading-tight">
                Baghabari Special
              </h1>

              <p className="text-xs text-brand-gold-light">
                Since 1992
              </p>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl"
          >
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 pl-10 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:bg-white/20 focus:border-brand-gold"
              />

              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </form>

          {/* Right Side */}
          <div className="flex items-center gap-2 md:gap-4">

            {/* Mobile Search */}
            <Link
              href="/shop"
              className="md:hidden p-2 hover:bg-white/10 rounded-lg"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </Link>

            {/* Account */}
            <div className="relative group">
              <Link
                href={user ? "/account" : "/login"}
                className="p-2 hover:bg-white/10 rounded-lg flex items-center gap-2"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>

                <span className="hidden lg:inline text-sm">
                  {user ? user.name.split(" ")[0] : "Account"}
                </span>
              </Link>

              {user && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white text-gray-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-3 border-b">
                    <p className="font-medium truncate">
                      {user.name}
                    </p>

                    <p className="text-xs text-gray-500 truncate">
                      {user.email}
                    </p>
                  </div>

                  <Link
                    href="/account"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    My Account
                  </Link>

                  <Link
                    href="/orders"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    My Orders
                  </Link>

                  {user.role === "admin" && (
                    <Link
                      href="/admin/dashboard"
                      className="block px-4 py-2 hover:bg-gray-100 text-brand-red"
                    >
                      Admin Panel
                    </Link>
                  )}

                  <button
                    onClick={() => logout()}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Cart */}
            <Link
              href="/cart"
              className="p-2 hover:bg-white/10 rounded-lg relative"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>

              {getItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-red text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {getItemCount()}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 mt-3 pt-3 border-t border-white/20">
          <Link
            href="/"
            className="px-3 py-2 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors"
          >
            Home
          </Link>

          <Link
            href="/shop"
            className="px-3 py-2 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors"
          >
            Shop
          </Link>

          <Link
            href="/about"
            className="px-3 py-2 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="px-3 py-2 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors"
          >
            Contact
          </Link>

          <Link
            href="/faq"
            className="px-3 py-2 rounded-lg hover:bg-white/10 text-sm font-medium transition-colors"
          >
            FAQ
          </Link>
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-brand-green border-t border-white/20">
          <div className="px-4 py-3">
            <form onSubmit={handleSearch} className="mb-4">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none"
              />
            </form>

            <nav className="flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-white/10"
              >
                Home
              </Link>

              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-white/10"
              >
                Shop
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-white/10"
              >
                About
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-white/10"
              >
                Contact
              </Link>

              <Link
                href="/faq"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-white/10"
              >
                FAQ
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
