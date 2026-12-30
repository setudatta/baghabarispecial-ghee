"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";

interface Product {
  id: number;
  name: string;
  slug: string;
  price: string;
  discountPrice?: string | null;
  image?: string | null;
  stock: number;
  rating?: string | null;
  reviewCount?: number;
  weight?: string | null;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  shortDescription?: string | null;
}

const heroImages = [
  {
    src: "/uploads/home/banner-1.png",
    alt: "Anil Ghosh's Baghabari Special Gawa Ghee",
    title: "Authentic Baghabari Gawa Ghee",
    subtitle: "100% Pure Cow Milk Ghee",
  },
  {
    src: "/uploads/home/banner-2.png",
    alt: "Pure and Natural Baghabari Ghee",
    title: "Pure. Rich. Traditional.",
    subtitle: "Made from premium cow milk cream",
  },
  {
    src: "/uploads/home/banner-3.png",
    alt: "Baghabari Special Ghee Since 1992",
    title: "A Legacy Since 1992",
    subtitle: "Trusted taste passed through generations",
  },
  {
    src: "/uploads/home/banner-4.png",
    alt: "Baghabari Special Ghee Products",
    title: "Pure Ghee, Delivered to You",
    subtitle: "Available across Bangladesh & abroad",
  },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [seeding, setSeeding] = useState(false);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  // Hero slider auto-play
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const fetchProducts = async () => {
    try {
      const [featuredRes, bestSellerRes] = await Promise.all([
        fetch("/api/products?featured=true&limit=4"),
        fetch("/api/products?bestSeller=true&limit=4"),
      ]);

      const featuredData = await featuredRes.json();
      const bestSellerData = await bestSellerRes.json();

      setFeaturedProducts(featuredData.products || []);
      setBestSellers(bestSellerData.products || []);

      // Auto-seed if no products
      if (!featuredData.products?.length) {
        await seedDatabase();
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const seedDatabase = async () => {
    setSeeding(true);

    try {
      await fetch("/api/seed", { method: "POST" });

      const [featuredRes, bestSellerRes] = await Promise.all([
        fetch("/api/products?featured=true&limit=4"),
        fetch("/api/products?bestSeller=true&limit=4"),
      ]);

      const featuredData = await featuredRes.json();
      const bestSellerData = await bestSellerRes.json();

      setFeaturedProducts(featuredData.products || []);
      setBestSellers(bestSellerData.products || []);
    } catch (error) {
      console.error("Error seeding database:", error);
    } finally {
      setSeeding(false);
    }
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const goToPreviousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length
    );
  };

  const allProducts = [...featuredProducts];

  const displayBestSellers = bestSellers.filter(
    (p) => !allProducts.find((fp) => fp.id === p.id)
  );

  return (
    <div>
      {/* =========================================================
          HERO SECTION
      ========================================================== */}
{/* Hero Section */}
<section
  className="relative overflow-hidden bg-gradient-to-br from-brand-gold via-brand-gold-dark to-brand-brown"
  onMouseEnter={() => setIsPaused(true)}
  onMouseLeave={() => setIsPaused(false)}
>
  {/* Background overlay */}
  <div className="absolute inset-0 bg-black/10" />

  {/* Decorative glow */}
  <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

  <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-cream/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

  <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16 md:py-20 lg:py-24 relative z-10">
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

      {/* LEFT SIDE */}
      <div className="text-white order-2 lg:order-1">

        {/* Since 1992 Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-5 md:mb-6 border border-white/20">
          <span>✨</span>
          <span>Since 1992 — Authentic Baghabari Gawa Ghee</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.08] mb-5 md:mb-6">
          Anil Ghosh&apos;s
          <span className="block text-brand-cream">
            Baghabari Special
          </span>
          <span className="block text-brand-cream">
            Gawa Ghee
          </span>
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg md:text-xl text-white/85 mb-7 md:mb-8 max-w-xl leading-relaxed">
          100% Pure & Hygienic. BSTI Approved (BDS 908:2012).
          Authentic taste of Baghabari, now available across Bangladesh
          & Abroad.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 sm:gap-4 mb-7 md:mb-8">
          <Link
            href="/shop"
            className="bg-white text-brand-brown px-7 sm:px-8 py-3.5 rounded-lg font-bold hover:bg-brand-cream transition-all duration-300 inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Shop Now

            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>

          <Link
            href="/about"
            className="bg-white/10 backdrop-blur-sm text-white border border-white/30 px-7 sm:px-8 py-3.5 rounded-lg font-bold hover:bg-white/20 transition-all duration-300"
          >
            Our Story
          </Link>
        </div>

        {/* Trust Points */}
        <div className="flex flex-wrap gap-3 sm:gap-4">
          <div className="inline-flex items-center gap-2 bg-black/10 backdrop-blur-sm border border-white/10 rounded-full px-3.5 py-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-green text-white text-xs">
              ✓
            </span>
            <span className="text-sm font-medium text-white/90">
              100% Pure
            </span>
          </div>

          <div className="inline-flex items-center gap-2 bg-black/10 backdrop-blur-sm border border-white/10 rounded-full px-3.5 py-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-green text-white text-xs">
              ✓
            </span>
            <span className="text-sm font-medium text-white/90">
              BSTI Approved
            </span>
          </div>

          <div className="inline-flex items-center gap-2 bg-black/10 backdrop-blur-sm border border-white/10 rounded-full px-3.5 py-2">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-green text-white text-xs">
              ✓
            </span>
            <span className="text-sm font-medium text-white/90">
              Since 1992
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - IMAGE CAROUSEL */}
      <div className="order-1 lg:order-2 relative">
        <div className="relative mx-auto w-full max-w-lg">

          {/* Glow */}
          <div className="absolute inset-4 bg-brand-cream/30 rounded-[2rem] blur-2xl" />

          {/* Main Image Box */}
          <div
            className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 backdrop-blur-sm shadow-2xl"
            style={{ aspectRatio: "1 / 1" }}
          >
            {/* Cream Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-cream via-white/90 to-brand-gold/20" />

            {/* Decorative circles */}
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-brand-gold/20 blur-xl" />

            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-brand-brown/10 blur-xl" />

            {/* Images */}
            {heroImages.map((image, index) => (
              <div
                key={image.src}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                  index === currentSlide
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-105"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="object-cover rounded-[2rem]"
                  style={{
    transform: "scale(1)",
  }}
                />
              </div>
            ))}

            {/* Image Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
              <div className="bg-brand-brown/85 backdrop-blur-md rounded-2xl px-4 py-3 sm:px-5 sm:py-4 text-white shadow-lg">
                <p className="font-display text-lg sm:text-xl font-bold">
                  {heroImages[currentSlide].title}
                </p>

                <p className="text-sm text-white/75 mt-0.5">
                  {heroImages[currentSlide].subtitle}
                </p>
              </div>
            </div>

            {/* Previous Button */}
            <button
              type="button"
              onClick={goToPreviousSlide}
              aria-label="Previous image"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 text-brand-brown shadow-lg flex items-center justify-center hover:bg-white hover:scale-105 transition-all duration-200"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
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
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={goToNextSlide}
              aria-label="Next image"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 text-brand-brown shadow-lg flex items-center justify-center hover:bg-white hover:scale-105 transition-all duration-200"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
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
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center items-center gap-2.5 mt-5">
            {heroImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "w-8 bg-white shadow-sm"
                    : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          {/* Premium Quality Badge */}
          <div className="absolute -bottom-3 -right-2 sm:-right-5 bg-brand-brown/95 backdrop-blur-md text-white rounded-2xl px-4 sm:px-5 py-3 shadow-2xl border border-brand-gold/60">
            <div className="flex items-center gap-3">

              {/* Gold Star */}
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-gold to-brand-gold-dark flex items-center justify-center shadow-md">
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.32l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z" />
                </svg>
              </div>

              <div>
                <p className="text-sm sm:text-base font-bold tracking-wide text-brand-cream">
                  Premium Quality
                </p>

                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />

                  <p className="text-[10px] sm:text-xs text-white/70">
                    100% Pure & Authentic
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>

      {/* =========================================================
          TRUST BADGES
      ========================================================== */}
      <section className="bg-white py-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                icon: "🏆",
                label: "Since 1992",
                sub: "Heritage Brand",
              },
              {
                icon: "✅",
                label: "BSTI Approved",
                sub: "BDS 908:2012",
              },
              {
                icon: "🥛",
                label: "100% Pure",
                sub: "Cow Milk Ghee",
              },
              {
                icon: "🌍",
                label: "Available",
                sub: "Bangladesh & Abroad",
              },
            ].map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-3 p-3 rounded-lg bg-brand-cream/50"
              >
                <span className="text-3xl">{badge.icon}</span>

                <div>
                  <p className="font-bold text-brand-brown text-sm">
                    {badge.label}
                  </p>
                  <p className="text-xs text-gray-500">{badge.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          FEATURED PRODUCTS
      ========================================================== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-brown mb-4">
              Featured Products
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto">
              Our premium Baghabari Gawa Ghee, made from 100% pure cow milk
              using traditional methods
            </p>
          </div>

          {seeding ? (
            <div className="text-center py-12">
              <div className="animate-spin w-12 h-12 border-4 border-brand-gold border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-gray-600">Loading products...</p>
            </div>
          ) : allProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {allProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600">
                No products found. Click below to add sample products.
              </p>

              <button
                onClick={seedDatabase}
                className="mt-4 bg-brand-green text-white px-6 py-3 rounded-lg font-medium hover:bg-brand-green-light"
              >
                Initialize Products
              </button>
            </div>
          )}

          <div className="text-center mt-8">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-brand-green text-white px-8 py-3 rounded-lg font-bold hover:bg-brand-green-light transition-colors"
            >
              View All Products

              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          BEST SELLERS
      ========================================================== */}
      {displayBestSellers.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-brown mb-4">
                Best Sellers
              </h2>

              <p className="text-gray-600">
                Our most loved products, chosen by thousands of happy
                customers
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayBestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================
          WHY CHOOSE US
      ========================================================== */}
      <section className="py-16 bg-brand-green text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Why Choose Us?
            </h2>

            <p className="text-white/70 max-w-2xl mx-auto">
              Anil Ghosh&apos;s Baghabari Special Ghee — trusted by thousands
              since 1992
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Authentic Heritage",
                desc: "Since 1992, we have been preserving the traditional art of making Gawa Ghee from Baghabari. Our recipes have been passed down through generations.",
                icon: "🏛️",
              },
              {
                title: "100% Pure & Natural",
                desc: "Made from 100% pure cow milk cream (malai) using traditional methods. No additives, no preservatives, no compromise on quality.",
                icon: "🥛",
              },
              {
                title: "BSTI Certified",
                desc: "Proudly BSTI Approved (BDS 908:2012). Our quality meets the highest national standards for pure ghee production.",
                icon: "✅",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10"
              >
                <span className="text-4xl mb-4 block">{item.icon}</span>

                <h3 className="font-display text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-white/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          BRAND STORY
      ========================================================== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-gold font-bold text-sm uppercase tracking-wider">
                Our Story
              </span>

              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-brown mt-2 mb-6">
                Since 1992 — A Legacy of Authentic Taste
              </h2>

              <p className="text-gray-600 mb-4">
                Anil Ghosh&apos;s Baghabari Special Ghee is more than just a
                product — it&apos;s a legacy. Since 1992, we have been
                committed to bringing you the authentic taste of Baghabari
                Gawa Ghee.
              </p>

              <p className="text-gray-600 mb-4">
                Our ghee is made from 100% pure cow milk cream using
                traditional methods that have been perfected over decades.
                Every jar represents our commitment to quality, purity, and
                the rich heritage of Bangladeshi food culture.
              </p>

              <p className="text-gray-600 mb-6">
                Proudly BSTI Approved (BDS 908:2012), our ghee meets the
                highest standards of quality and hygiene. From our family to
                yours — taste the difference of authentic Baghabari Ghee.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="bg-brand-cream px-4 py-2 rounded-lg">
                  <p className="text-brand-gold font-bold">Since 1992</p>
                  <p className="text-xs text-gray-500">Over 30 Years</p>
                </div>

                <div className="bg-brand-cream px-4 py-2 rounded-lg">
                  <p className="text-brand-gold font-bold">BSTI Approved</p>
                  <p className="text-xs text-gray-500">BDS 908:2012</p>
                </div>

                <div className="bg-brand-cream px-4 py-2 rounded-lg">
                  <p className="text-brand-gold font-bold">100% Pure</p>
                  <p className="text-xs text-gray-500">No Additives</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-brand-gold/20 to-brand-cream rounded-2xl p-8 md:p-12">
                <div className="bg-white rounded-xl shadow-xl p-8 text-center">
                  <div className="w-24 h-24 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-4">
                    <Image
                      src="/uploads/logo/logo.png"
                      alt="Baghabari Special Ghee"
                      width={80}
                      height={80}
                      className="object-contain scale-125"
                    />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-brand-brown mb-2">
                    Anil Ghosh&apos;s
                  </h3>

                  <p className="text-brand-gold font-bold">
                    Baghabari Special Ghee
                  </p>

                  <div className="mt-4 flex justify-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className="w-5 h-5 text-brand-gold"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <p className="text-sm text-gray-500 mt-2">
                    Trusted by Thousands
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          DELIVERY INFO
      ========================================================== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-brown mb-4">
              Delivery Information
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "🚚",
                title: "Inside Dhaka",
                desc: "Delivery within 1-2 business days. Delivery charge: ৳80",
              },
              {
                icon: "📦",
                title: "Outside Dhaka",
                desc: "Delivery within 3-5 business days. Delivery charge: ৳130",
              },
              {
                icon: "🎁",
                title: "Free Delivery",
                desc: "Free delivery on orders above ৳1000 inside Dhaka",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-brand-cream rounded-xl p-6 text-center"
              >
                <span className="text-4xl mb-4 block">{item.icon}</span>

                <h3 className="font-bold text-brand-brown mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          FAQ
      ========================================================== */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-brown mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Is your ghee 100% pure?",
                a: "Yes, our ghee is made from 100% pure cow milk cream (malai) using traditional methods. We do not use any additives or preservatives.",
              },
              {
                q: "Is your product BSTI approved?",
                a: "Yes, Anil Ghosh's Baghabari Special Ghee is BSTI Approved (BDS 908:2012), meeting the highest national quality standards.",
              },
              {
                q: "What is the shelf life of the ghee?",
                a: "Our ghee has a shelf life of 12 months from the date of manufacturing when stored properly in a cool, dry place.",
              },
              {
                q: "Do you offer cash on delivery?",
                a: "Yes, we offer Cash on Delivery (COD) for all orders within Bangladesh.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
                <h3 className="font-bold text-brand-brown mb-2">
                  {item.q}
                </h3>

                <p className="text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/faq"
              className="text-brand-green font-medium hover:underline"
            >
              View All FAQs →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
