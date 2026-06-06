"use client";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Heart } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";

const CATEGORY_LABELS: Record<string, string> = {
  lawn:       "Lawn",
  silk:       "Silk",
  cotton:     "Cotton",
  "wash-n-wear": "Wash & Wear",
  bedsheets:  "Bedsheets",
};

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="product-card"
    >
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-cream">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-cream-dark flex items-center justify-center text-gray-300 text-sm">
              No Image
            </div>
          )}
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 font-medium">
                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
              </span>
            )}
            {product.featured && (
              <span className="bg-gold-500 text-white text-xs px-2 py-0.5 font-medium">Featured</span>
            )}
            {!product.inStock && (
              <span className="bg-gray-800 text-white text-xs px-2 py-0.5 font-medium">Sold Out</span>
            )}
          </div>
          {/* Wishlist */}
          <button className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
            <Heart size={16} className="text-gray-600" />
          </button>
        </div>
      </Link>

      <div className="p-4">
        <span className="badge-category">{CATEGORY_LABELS[product.category] || product.category}</span>
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-sans font-medium text-dark mt-1 mb-2 line-clamp-2 hover:text-gold-600 transition-colors text-sm">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg text-dark">Rs. {product.price.toLocaleString()}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">Rs. {product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button
            onClick={() => product.inStock && addItem(product)}
            disabled={!product.inStock}
            className={`w-9 h-9 flex items-center justify-center transition-colors ${
              product.inStock
                ? "bg-dark text-white hover:bg-gold-500"
                : "bg-gray-100 text-gray-300 cursor-not-allowed"
            }`}
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
