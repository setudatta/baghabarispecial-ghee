"use client";

import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { formatPrice } from "@/lib/utils";

interface Product {
  id: number;
  name: string;
  slug: string;
  price: string;
  discountPrice?: string | null;
  image?: string | null;
  images?: string[];

  stock: number;
  rating?: string | null;
  reviewCount?: number;
  shortDescription?: string | null;
  weight?: string | null;
  isBestSeller?: boolean;
  isFeatured?: boolean;
}

export default function ProductCard({ product }: { product: Product }) {
  console.log("PRODUCT:", product);
  console.log("IMAGE:", product.image);

  // Use the first image from images array,
  // otherwise use the single image field.
  const imageUrl =
    product.images?.length
      ? product.images[0]
      : product.image || null;

  const { addItem } = useCart();
  const { showToast } = useToast();

  const price = parseFloat(product.price);
  const discountPrice = product.discountPrice
    ? parseFloat(product.discountPrice)
    : null;

  const hasDiscount =
    discountPrice !== null && discountPrice < price;

  const displayPrice = hasDiscount ? discountPrice : price;

  const discountPercent = hasDiscount
    ? Math.round(((price - discountPrice!) / price) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("PRODUCT:", product);

    addItem({
      id: product.id,
      name: product.name,
      price,
      discountPrice: discountPrice || undefined,
      image: imageUrl || undefined,
      stock: product.stock,
    });

    showToast(`${product.name} added to cart!`, "success");
  };

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">

        {/* Image */}
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-1200 hover:scale-110"
              onError={() => {
                console.log(
                  "BROKEN IMAGE:",
                  product.name,
                  imageUrl
                );
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-brand-gold/10">
              <div className="text-center p-4">
                <div className="w-20 h-20 mx-auto bg-brand-gold/20 rounded-full flex items-center justify-center mb-2">
                  <span className="text-brand-gold text-3xl font-bold">
                    G
                  </span>
                </div>

                <p className="text-sm text-brand-brown font-medium">
                  Baghabari Ghee
                </p>
              </div>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isBestSeller && (
              <span className="bg-brand-red text-white text-xs px-2 py-1 rounded-full font-medium">
                Best Seller
              </span>
            )}

            {product.isFeatured && (
              <span className="bg-brand-green text-white text-xs px-2 py-1 rounded-full font-medium">
                Featured
              </span>
            )}

            {hasDiscount && (
              <span className="bg-brand-gold text-brand-brown text-xs px-2 py-1 rounded-full font-medium">
                -{discountPercent}%
              </span>
            )}
          </div>

          {/* Stock Badge */}
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-white text-gray-800 px-4 py-2 rounded-full font-bold">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2 group-hover:text-brand-green transition-colors">
            {product.name}
          </h3>

          {product.weight && (
            <p className="text-sm text-gray-500 mb-2">
              {product.weight}
            </p>
          )}

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-4 h-4 ${
                    star <=
                    Math.round(parseFloat(product.rating || "0"))
                      ? "text-brand-gold"
                      : "text-gray-300"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {product.reviewCount !== undefined &&
              product.reviewCount > 0 && (
                <span className="text-xs text-gray-500">
                  ({product.reviewCount})
                </span>
              )}
          </div>

          <div className="mt-auto">
            {/* Price */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg font-bold text-brand-green">
                {formatPrice(displayPrice)}
              </span>

              {hasDiscount && (
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice(price)}
                </span>
              )}
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="w-full bg-brand-green hover:bg-brand-green-light disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-2.5 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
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
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>

              {product.stock > 0
                ? "Add to Cart"
                : "Out of Stock"}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}