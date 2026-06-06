import { getFeaturedProducts } from "@/lib/api";
import ProductCard from "@/components/shop/ProductCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function FeaturedProducts() {
  let products = [];
  try {
    const res = await getFeaturedProducts();
    products = res.data || [];
  } catch {
    // Silently fail — show empty state
  }

  return (
    <section className="py-20 bg-cream">
      <div className="container-custom">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-gold-600 mb-3">Handpicked</p>
            <h2 className="section-heading">Featured Products</h2>
          </div>
          <Link href="/shop" className="hidden md:flex items-center gap-2 text-sm text-dark hover:text-gold-600 transition-colors uppercase tracking-wider">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p className="font-serif text-lg">Products coming soon</p>
            <p className="text-sm mt-2">Check back or follow us on Instagram</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        )}

        <div className="text-center mt-10 md:hidden">
          <Link href="/shop" className="btn-outline">
            View All Products <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
