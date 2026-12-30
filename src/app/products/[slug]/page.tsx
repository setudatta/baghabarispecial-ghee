"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { formatPrice } from "@/lib/utils";

interface Variant {
  id: number;
  name: string;
  price: string;
  discountPrice?: string | null;
  stock: number;
  weight?: string | null;
  sku?: string | null;
}

interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  shortDescription?: string | null;
  price: string;
  discountPrice?: string | null;
  stock: number;
  image?: string | null;
  images?: string[];
  weight?: string | null;
  sku?: string | null;
  ingredients?: string | null;
  storageInfo?: string | null;
  rating?: string | null;
  reviewCount?: number;
  isBestSeller?: boolean;
  isFeatured?: boolean;
}

export default function ProductDetailsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [variants, setVariants] = useState<Variant[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    try {
      // First, get all products to find by slug
      const res = await fetch(`/api/products?search=${slug}`);
      const data = await res.json();
      const found = data.products?.find((p: Product) => p.slug === slug);
      
      if (found) {
        // Get product details with variants
        const detailRes = await fetch(`/api/products/${found.id}`);
        const detailData = await detailRes.json();
        setProduct(detailData.product);
        setVariants(detailData.variants || []);
        const images = detailData.product.images || [];

if (images.length > 0) {
  setSelectedImage(images[0]);
  setSelectedIndex(0);
} else {
  setSelectedImage(null);
  setSelectedIndex(0);
}
        if (detailData.variants?.length > 0) {
          setSelectedVariant(detailData.variants[0]);
        }
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    const price = selectedVariant 
      ? parseFloat(selectedVariant.price) 
      : parseFloat(product.price);
    const discountPrice = selectedVariant?.discountPrice 
      ? parseFloat(selectedVariant.discountPrice)
      : product.discountPrice 
        ? parseFloat(product.discountPrice) 
        : undefined;
    const stock = selectedVariant ? selectedVariant.stock : product.stock;

      const cartImage =
    selectedImage ||
    product.image ||
    product.images?.[0] ||
    undefined;

  addItem({
  id: product.id,
  variantId: selectedVariant?.id,
  name: product.name,
  variant: selectedVariant?.name,
  price,
  discountPrice,
  image: cartImage,
  stock,
}, quantity);


    showToast(`${product.name}${selectedVariant ? ` (${selectedVariant.name})` : ""} added to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    window.location.href = "/checkout";
  };

  if (loading) {
    return (
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="animate-pulse">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="aspect-square bg-gray-200 rounded-xl"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-600">Product not found</h1>
        <Link href="/shop" className="text-brand-green hover:underline mt-4 inline-block">
          Back to Shop
        </Link>
      </div>
    );
  }

  const currentPrice = selectedVariant 
    ? parseFloat(selectedVariant.price) 
    : parseFloat(product.price);
  const currentDiscountPrice = selectedVariant?.discountPrice 
    ? parseFloat(selectedVariant.discountPrice)
    : product.discountPrice 
      ? parseFloat(product.discountPrice) 
      : null;
  const currentStock = selectedVariant ? selectedVariant.stock : product.stock;
  const hasDiscount = currentDiscountPrice !== null && currentDiscountPrice < currentPrice;
  const displayPrice = hasDiscount ? currentDiscountPrice : currentPrice;

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-brand-green">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-brand-green">Shop</Link>
          <span>/</span>
          <span className="text-brand-brown">{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image */}
          
<div>
  <div className="bg-white rounded-xl shadow-sm overflow-hidden relative">
    {selectedImage ? (
      <>
        <div className="w-full aspect-square overflow-hidden">
        <img
        src={selectedImage}
        alt={product.name}
        className="w-full h-full object-cover transition-transform duration-1200 hover:scale-105"
        />
</div>


        {product.images && product.images.length > 1 && (
          <>
        {/* Back Button */}
<button
  type="button"
  onClick={() => {
    const newIndex =
      selectedIndex === 0
        ? product.images!.length - 1
        : selectedIndex - 1;

    setSelectedIndex(newIndex);
    setSelectedImage(product.images![newIndex]);
  }}
  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/70 rounded-full w-10 h-10 shadow flex items-center justify-center text-3xl font-bold text-brand-brown hover:text-brand-green transition-colors"
>
  {"<"}
</button>


{/* Next Button */}
<button
  type="button"
  onClick={() => {
    const newIndex =
      selectedIndex === product.images!.length - 1
        ? 0
        : selectedIndex + 1;

    setSelectedIndex(newIndex);
    setSelectedImage(product.images![newIndex]);
  }}
  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/70 rounded-full w-10 h-10 shadow flex items-center justify-center text-3xl font-bold text-brand-brown hover:text-brand-green transition-colors"
>
  {">"}
</button>


          </>
        )}
      </>
    ) : (
      <div className="w-full aspect-square bg-brand-gold/10 flex items-center justify-center">
        <div className="text-center">
          <div className="w-32 h-32 mx-auto bg-brand-gold/20 rounded-full flex items-center justify-center mb-4">
            <span className="text-brand-gold text-5xl font-bold">AG</span>
          </div>
          <p className="text-brand-brown font-medium">
            Baghabari Special Ghee
          </p>
        </div>
      </div>
    )}
  </div>

  {/* Thumbnails */}
  {product.images && product.images.length > 1 && (
    <div className="grid grid-cols-4 gap-3 mt-3">
      {product.images.map((image, index) => (
        <button
          key={image}
          type="button"
          onClick={() => {
            setSelectedIndex(index);
            setSelectedImage(image);
          }}
          className={`rounded-lg overflow-hidden border-2 ${
            selectedIndex === index
              ? "border-brand-green"
              : "border-gray-200"
          }`}
        >
         <img
          src={image}
          alt={`${product.name} ${index + 1}`}
         className="w-full aspect-square object-cover"
        />
        </button>
      ))}
    </div>
  )}
</div>
          
           

          {/* Product Info */}
          <div>
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              {product.isBestSeller && (
                <span className="bg-brand-red text-white text-xs px-3 py-1 rounded-full font-medium">Best Seller</span>
              )}
              {product.isFeatured && (
                <span className="bg-brand-green text-white text-xs px-3 py-1 rounded-full font-medium">Featured</span>
              )}
            </div>

            <h1 className="text-2xl md:text-3xl font-display font-bold text-brand-brown mb-2">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-5 h-5 ${star <= Math.round(parseFloat(product.rating || "0")) ? "text-brand-gold" : "text-gray-300"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-500">
                ({product.reviewCount || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-brand-green">{formatPrice(displayPrice)}</span>
              {hasDiscount && (
                <span className="text-lg text-gray-400 line-through">{formatPrice(currentPrice)}</span>
              )}
              {hasDiscount && (
                <span className="bg-brand-red/10 text-brand-red text-sm px-2 py-1 rounded font-medium">
                  Save {formatPrice(currentPrice - currentDiscountPrice!)}
                </span>
              )}
            </div>

            {/* Short Description */}
            {product.shortDescription && (
              <p className="text-gray-600 mb-6">{product.shortDescription}</p>
            )}

            {/* Variants */}
            {variants.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Weight:</label>
                <div className="flex flex-wrap gap-2">
                  {variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-4 py-2 rounded-lg border-2 font-medium transition-colors ${
                        selectedVariant?.id === variant.id
                          ? "border-brand-green bg-brand-green text-white"
                          : "border-gray-200 hover:border-brand-green"
                      }`}
                    >
                      {variant.name}
                      <span className="block text-xs opacity-80">
                        {formatPrice(variant.discountPrice ? parseFloat(variant.discountPrice) : parseFloat(variant.price))}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock */}
            <div className="mb-6">
              {currentStock > 0 ? (
                <span className="text-green-600 font-medium flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  In Stock ({currentStock} available)
                </span>
              ) : (
                <span className="text-red-600 font-medium">Out of Stock</span>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <label className="text-sm font-medium text-gray-700">Quantity:</label>
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-2 font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(currentStock, quantity + 1))}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={currentStock <= 0}
                className="flex-1 bg-brand-green hover:bg-brand-green-light disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 px-6 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={currentStock <= 0}
                className="flex-1 bg-brand-gold hover:bg-brand-gold-dark disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 px-6 rounded-lg font-bold transition-colors"
              >
                Buy Now
              </button>
            </div>

            {/* Trust Badges */}
            <div className="border-t pt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <svg className="w-5 h-5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                100% Authentic & Pure
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <svg className="w-5 h-5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                BSTI Approved (BDS 908:2012)
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <svg className="w-5 h-5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Cash on Delivery Available
              </div>
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div className="mt-12 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-display font-bold text-brand-brown mb-4">Product Details</h2>
          {product.description && (
            <div className="prose max-w-none text-gray-600 mb-6">
              <p>{product.description}</p>
            </div>
          )}
          <div className="grid md:grid-cols-2 gap-6">
            {product.sku && (
              <div>
                <span className="font-medium text-gray-700">SKU:</span>
                <span className="ml-2 text-gray-600">{product.sku}</span>
              </div>
            )}
            {product.weight && (
              <div>
                <span className="font-medium text-gray-700">Weight:</span>
                <span className="ml-2 text-gray-600">{product.weight}</span>
              </div>
            )}
            {product.ingredients && (
              <div className="md:col-span-2">
                <span className="font-medium text-gray-700">Ingredients:</span>
                <span className="ml-2 text-gray-600">{product.ingredients}</span>
              </div>
            )}
            {product.storageInfo && (
              <div className="md:col-span-2">
                <span className="font-medium text-gray-700">Storage:</span>
                <span className="ml-2 text-gray-600">{product.storageInfo}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
