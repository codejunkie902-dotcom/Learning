"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const categories = [
  { slug: "lawn",       label: "Lawn Suits",  emoji: "👗", desc: "Printed & embroidered lawn" },
  { slug: "silk",       label: "Silk",        emoji: "✨", desc: "Luxury silk fabric" },
  { slug: "cotton",     label: "Cotton",      emoji: "🧵", desc: "Pure cotton comfort" },
  { slug: "wash-n-wear",label: "Wash & Wear", emoji: "🌿", desc: "Everyday easy care" },
  { slug: "bedsheets",  label: "Bedsheets",   emoji: "🛏", desc: "Premium bedding sets" },
];

export default function CategoryGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.25em] uppercase text-gold-600 mb-3">Browse By</p>
          <h2 className="section-heading">Our Collections</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group flex flex-col items-center text-center p-6 border border-gray-100 hover:border-gold-300 hover:shadow-sm transition-all duration-300 bg-white"
              >
                <span className="text-4xl mb-3">{cat.emoji}</span>
                <h3 className="font-sans font-medium text-dark text-sm mb-1 group-hover:text-gold-600 transition-colors">
                  {cat.label}
                </h3>
                <p className="text-xs text-gray-400">{cat.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
