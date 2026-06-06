"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { getProducts } from "@/lib/api";
import { Product, Category } from "@/types";
import ProductCard from "@/components/shop/ProductCard";
import { Search, SlidersHorizontal, X } from "lucide-react";

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "all",         label: "All" },
  { value: "lawn",        label: "Lawn" },
  { value: "silk",        label: "Silk" },
  { value: "cotton",      label: "Cotton" },
  { value: "wash-n-wear", label: "Wash & Wear" },
  { value: "bedsheets",   label: "Bedsheets" },
];

export default function ShopPage() {
  const searchParams       = useSearchParams();
  const initialCat         = (searchParams.get("category") as Category) || "all";
  const [products, setProducts]   = useState<Product[]>([]);
  const [loading, setLoading]     = useState(true);
  const [category, setCategory]   = useState<Category>(initialCat);
  const [search, setSearch]       = useState("");
  const [page, setPage]           = useState(1);
  const [total, setTotal]         = useState(0);
  const LIMIT = 12;

  useEffect(() => {
    fetchProducts();
  }, [category, page]);

  async function fetchProducts() {
    setLoading(true);
    try {
      const params: Record<string, unknown> = { page, limit: LIMIT };
      if (category !== "all") params.category = category;
      if (search) params.search = search;
      const res = await getProducts(params as Parameters<typeof getProducts>[0]);
      setProducts(res.data || []);
      setTotal(res.pagination?.total || 0);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Header */}
      <div className="bg-cream py-12">
        <div className="container-custom">
          <h1 className="section-heading mb-2">Shop All Products</h1>
          <p className="text-gray-500 font-sans text-sm">{total} products available</p>
        </div>
      </div>

      <div className="container-custom py-10">
        {/* Filters Row */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <form onSubmit={handleSearch} className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 text-sm focus:outline-none focus:border-gold-400 font-sans"
            />
            {search && (
              <button type="button" onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-dark">
                <X size={14} />
              </button>
            )}
          </form>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => { setCategory(cat.value); setPage(1); }}
                className={`px-4 py-2 text-xs tracking-wider uppercase border transition-colors font-sans ${
                  category === cat.value
                    ? "bg-dark text-white border-dark"
                    : "border-gray-200 text-gray-600 hover:border-gold-400 hover:text-gold-600"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-gray-100 mb-3" />
                <div className="h-3 bg-gray-100 rounded mb-2 w-1/3" />
                <div className="h-4 bg-gray-100 rounded mb-1" />
                <div className="h-4 bg-gray-100 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-gray-300 mb-2">No products found</p>
            <p className="text-sm text-gray-400">Try a different category or search term</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
          </div>
        )}

        {/* Pagination */}
        {total > LIMIT && (
          <div className="flex justify-center gap-2 mt-12">
            {Array.from({ length: Math.ceil(total / LIMIT) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-9 h-9 border text-sm font-medium transition-colors ${
                  page === i + 1 ? "bg-dark text-white border-dark" : "border-gray-200 hover:border-gold-400"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
