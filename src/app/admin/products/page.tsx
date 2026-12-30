"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";

interface Product {
  id: number;
  name: string;
  slug: string;
  price: string;
  discountPrice?: string | null;
  stock: number;
  isActive: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  createdAt: string;
  images?: string[];
}

export default function AdminProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    shortDescription: "",
    sku: "",
    price: "",
    discountPrice: "",
    stock: "",
    weight: "",
    ingredients: "",
    storageInfo: "",
    isFeatured: false,
    isBestSeller: false,
    isActive: true,
    images: [] as string[],

  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const params = search ? `?search=${encodeURIComponent(search)}` : "";
      const res = await fetch(`/api/admin/products${params}`);
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts();
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setForm({
      name: "",
      description: "",
      shortDescription: "",
      sku: "",
      price: "",
      discountPrice: "",
      stock: "",
      weight: "",
      ingredients: "",
      storageInfo: "",
      isFeatured: false,
      isBestSeller: false,
      isActive: true,
      images: [],

    });
    setShowModal(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      description: "",
      shortDescription: "",
      sku: "",
      price: product.price,
      discountPrice: product.discountPrice || "",
      stock: product.stock.toString(),
      weight: "",
      ingredients: "",
      storageInfo: "",
      isFeatured: product.isFeatured,
      isBestSeller: product.isBestSeller,
      isActive: product.isActive,
      images: product.images || [],

    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const body = {
        name: form.name,
        description: form.description,
        shortDescription: form.shortDescription,
        sku: form.sku,
        price: parseFloat(form.price),
        discountPrice: form.discountPrice ? parseFloat(form.discountPrice) : null,
        stock: parseInt(form.stock),
        weight: form.weight,
        ingredients: form.ingredients,
        storageInfo: form.storageInfo,
        isFeatured: form.isFeatured,
        isBestSeller: form.isBestSeller,
        isActive: form.isActive,
        images: form.images,
      };

      if (editingProduct) {
        const res = await fetch(`/api/admin/products/${editingProduct.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error("Failed to update product");
      } else {
        const res = await fetch("/api/admin/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error("Failed to create product");
      }

      setShowModal(false);
      fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete product");
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-brand-brown text-white min-h-screen p-4 hidden lg:block">
          <div className="mb-8">
            <h2 className="font-display text-xl font-bold">Admin Panel</h2>
            <p className="text-white/60 text-sm">Baghabari Special Ghee</p>
          </div>
          <nav className="space-y-1">
            <Link href="/admin/dashboard" className="block px-4 py-2.5 rounded-lg hover:bg-white/10">Dashboard</Link>
            <Link href="/admin/products" className="block px-4 py-2.5 rounded-lg bg-white/10 font-medium">Products</Link>
            <Link href="/admin/orders" className="block px-4 py-2.5 rounded-lg hover:bg-white/10">Orders</Link>
            <Link href="/admin/customers" className="block px-4 py-2.5 rounded-lg hover:bg-white/10">Customers</Link>
          </nav>
          <div className="mt-8 pt-4 border-t border-white/20">
            <Link href="/" className="block px-4 py-2.5 rounded-lg hover:bg-white/10 text-white/60">View Store</Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-display font-bold text-brand-brown">Products</h1>
              <p className="text-gray-500">{products.length} products total</p>
            </div>
            <button
              onClick={openAddModal}
              className="bg-brand-green hover:bg-brand-green-light text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Product
            </button>
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green bg-white"
              />
              <button type="submit" className="bg-brand-brown text-white px-6 py-2.5 rounded-lg font-medium">
                Search
              </button>
            </div>
          </form>

          {/* Products Table */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {loading ? (
              <div className="p-8 text-center text-gray-500">Loading...</div>
            ) : products.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No products found</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Product</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Price</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Stock</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                              <span className="text-brand-gold font-bold text-sm">AG</span>
                            </div>
                            <div>
                              <p className="font-medium text-brand-brown truncate max-w-[200px]">{product.name}</p>
                              {product.isFeatured && (
                                <span className="text-xs bg-brand-green/10 text-brand-green px-2 py-0.5 rounded">Featured</span>
                              )}
                              {product.isBestSeller && (
                                <span className="text-xs bg-brand-red/10 text-brand-red px-2 py-0.5 rounded ml-1">Best Seller</span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-medium">{formatPrice(parseFloat(product.price))}</p>
                          {product.discountPrice && (
                            <p className="text-sm text-green-600">{formatPrice(parseFloat(product.discountPrice))}</p>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`font-medium ${product.stock < 10 ? "text-red-500" : "text-gray-700"}`}>
                            {product.stock}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            product.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                          }`}>
                            {product.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => openEditModal(product)}
                              className="text-brand-green hover:text-brand-green-light"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(product.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              Delete
                            </button>
                          </div>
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-display font-bold text-brand-brown">
                  {editingProduct ? "Edit Product" : "Add Product"}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (BDT) *</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Discount Price</label>
                  <input
                    type="number"
                    value={form.discountPrice}
                    onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stock *</label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Weight</label>
                  <input
                    type="text"
                    value={form.weight}
                    onChange={(e) => setForm({ ...form, weight: e.target.value })}
                    placeholder="e.g. 500g"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">SKU</label>
                <input
                  type="text"
                  value={form.sku}
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                />

              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Images
                </label>

                <input
                type="file"
                accept="image/*"
                multiple
                onChange={async (e) => {
                const files = Array.from(e.target.files || []);

              if (!files.length) return;

              try {
    const uploadedImages: string[] = [];

    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", "products");

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

               const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Image upload failed");
      }

      uploadedImages.push(data.url);
    }

    setForm((prev) => ({
      ...prev,
      images: [...prev.images, ...uploadedImages],
    }));
  } catch (error) {
    console.error(error);
    alert("Image upload failed");
  }
}}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg"
              />

              {form.images.length > 0 && (
  <div className="mt-3 grid grid-cols-4 gap-3">
    {form.images.map((image, index) => (
      <div key={image} className="relative">
        <img
          src={image}
          alt={`Product ${index + 1}`}
          className="w-full h-24 object-cover rounded-lg border"
        />

        <button
          type="button"
          onClick={() => {
            setForm((prev) => ({
              ...prev,
              images: prev.images.filter((_, i) => i !== index),
            }));
          }}
          className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 text-sm"
        >
          ×
        </button>
      </div>
    ))}
  </div>
)}
</div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ingredients</label>
                <input
                  type="text"
                  value={form.ingredients}
                  onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-green"
                />
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    className="rounded border-gray-300 text-brand-green focus:ring-brand-green"
                  />
                  <span className="text-sm">Featured</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isBestSeller}
                    onChange={(e) => setForm({ ...form, isBestSeller: e.target.checked })}
                    className="rounded border-gray-300 text-brand-green focus:ring-brand-green"
                  />
                  <span className="text-sm">Best Seller</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="rounded border-gray-300 text-brand-green focus:ring-brand-green"
                  />
                  <span className="text-sm">Active</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2.5 border border-gray-200 rounded-lg font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-brand-green hover:bg-brand-green-light text-white px-6 py-2.5 rounded-lg font-bold"
                >
                  {editingProduct ? "Update Product" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
