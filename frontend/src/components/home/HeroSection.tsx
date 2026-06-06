"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-cream overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-cream-dark opacity-60" />
        <div className="absolute bottom-0 left-0 w-64 h-64 border border-gold-200 rotate-12 translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-20 right-20 w-32 h-32 border border-gold-200 rotate-45" />
      </div>

      <div className="container-custom relative z-10 pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xs tracking-[0.3em] uppercase text-gold-600 mb-6"
            >
              Khalsa — The Name of Purity
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl text-dark leading-tight mb-6"
            >
              Premium<br />
              Cloth &<br />
              <span className="text-gold-500">Garments</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-sans text-gray-600 text-lg mb-4 leading-relaxed"
            >
              Lawn • Silk • Cotton • Wash & Wear • Bedsheets
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="font-sans text-sm text-gray-500 mb-10"
            >
              📦 Cash on Delivery · Across Pakistan
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/shop" className="btn-primary">
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link href="/shop?category=lawn" className="btn-outline">
                View Lawn Collection
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-gray-200"
            >
              {[
                { label: "Categories", value: "5+" },
                { label: "Followers", value: "100+" },
                { label: "Delivery", value: "COD" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl text-dark">{stat.value}</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image placeholder — replace with actual hero image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[3/4] bg-cream-dark max-w-md ml-auto">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 gap-2">
                <p className="font-serif text-xl text-gray-300">Hero Image</p>
                <p className="text-xs text-gray-300">Replace with your product photo</p>
              </div>
              {/* Decorative frame */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold-300 -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
