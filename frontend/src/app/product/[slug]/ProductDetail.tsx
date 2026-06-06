"use client";
import { useState } from "react";
import Image from "next/image";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, MessageCircle, ChevronLeft, ZoomIn } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const CATEGORY_LABELS: Record<string, string> = {
  lawn: "Lawn", silk: "Silk", cotton: "Cotton", "wash-n-wear": "Wash & Wear", bedsheets: "Bedsheets",
};

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);

  const whatsappMsg = encodeURIComponent(
    `Hello! I'm interested in:\n\n*${product.name}*\nPrice: Rs. ${product.price.toLocaleString()}\n\nPlease confirm availability.`
  );
  const whatsappUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${whatsappMsg}`;

  return (
    <div className="pt-20 min-h-screen bg-white">
      <div className="container-custom py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/shop" className="hover:text-gold-600 transition-colors flex items-center gap-1">
            <ChevronLeft size={14} /> Shop
          </Link>
          <span>/</span>
          <span className="text-dark">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="relative aspect-[3/4] bg-cream mb-3 overflow-hidden group">
              {product.images[activeImage] ? (
                <Image src={product.images[activeImage]} alt={product.name} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300">No Image</div>
              )}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 p-2">
                <ZoomIn size={18} className="text-gray-600" />
              </div>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-16 h-20 border-2 overflow-hidden transition-colors ${
                      i === activeImage ? "border-gold-400" : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <span className="badge-category">{CATEGORY_LABELS[product.category] || product.category}</span>
            <h1 className="font-serif text-3xl md:text-4xl text-dark mt-3 mb-4 leading-snug">{product.name}</h1>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-serif text-3xl text-dark">Rs. {product.price.toLocaleString()}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-lg text-gray-400 line-through">Rs. {product.originalPrice.toLocaleString()}</span>
              )}
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="bg-red-50 text-red-600 text-sm px-2 py-0.5">
                  Save Rs. {(product.originalPrice - product.price).toLocaleString()}
                </span>
              )}
            </div>

            <p className="font-sans text-gray-600 leading-relaxed mb-8">{product.description}</p>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-8">
              <span className={`w-2 h-2 rounded-full ${product.inStock ? "bg-green-400" : "bg-red-400"}`} />
              <span className="text-sm text-gray-600">{product.inStock ? "In Stock" : "Out of Stock"}</span>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={() => addItem(product)}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm tracking-widest uppercase transition-colors ${
                  product.inStock ? "btn-primary" : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                <ShoppingBag size={16} />
                {product.inStock ? "Add to Cart" : "Out of Stock"}
              </button>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="flex-1 btn-gold justify-center">
                <MessageCircle size={16} />
                Order via WhatsApp
              </a>
            </div>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-100">
                {product.tags.map((tag) => (
                  <span key={tag} className="text-xs text-gray-400 border border-gray-200 px-2 py-1">#{tag}</span>
                ))}
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-gray-100 text-sm text-gray-500 font-sans space-y-1">
              <p>📦 Cash on Delivery available across Pakistan</p>
              <p>🔁 Easy returns within 7 days</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
