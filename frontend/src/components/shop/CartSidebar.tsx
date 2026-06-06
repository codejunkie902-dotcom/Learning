"use client";
import { useCart } from "@/context/CartContext";
import { X, Plus, Minus, ShoppingBag, MessageCircle } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function CartSidebar() {
  const { items, isOpen, closeCart, removeItem, updateQty, totalPrice, totalItems } = useCart();

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  const buildWhatsAppMessage = () => {
    const lines = items.map((i) => `• ${i.product.name} x${i.quantity} — Rs. ${(i.product.price * i.quantity).toLocaleString()}`);
    const message = `Hello! I'd like to order from Khalsa Cloth:\n\n${lines.join("\n")}\n\nTotal: Rs. ${totalPrice.toLocaleString()}\n\nPayment: Cash on Delivery`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 cart-overlay z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} />
                <span className="font-serif text-lg">Your Cart</span>
                {totalItems > 0 && (
                  <span className="bg-gold-100 text-gold-700 text-xs font-medium px-2 py-0.5">
                    {totalItems} {totalItems === 1 ? "item" : "items"}
                  </span>
                )}
              </div>
              <button onClick={closeCart} className="text-gray-400 hover:text-dark transition-colors">
                <X size={22} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <ShoppingBag size={48} className="text-gray-200" />
                  <p className="text-gray-400 font-sans">Your cart is empty</p>
                  <button onClick={closeCart} className="btn-outline text-sm">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.product._id} className="flex gap-4 py-4 border-b border-gray-50">
                    <div className="relative w-20 h-24 bg-cream shrink-0">
                      {item.product.images[0] && (
                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-sans text-sm font-medium text-dark line-clamp-2">{item.product.name}</h4>
                      <p className="text-gold-600 text-sm font-medium mt-1">Rs. {item.product.price.toLocaleString()}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQty(item.product._id, item.quantity - 1)}
                          className="w-7 h-7 border border-gray-200 flex items-center justify-center hover:border-dark transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.product._id, item.quantity + 1)}
                          className="w-7 h-7 border border-gray-200 flex items-center justify-center hover:border-dark transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          onClick={() => removeItem(item.product._id)}
                          className="ml-auto text-gray-300 hover:text-red-400 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-gray-100 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-sm text-gray-500">Total</span>
                  <span className="font-serif text-xl">Rs. {totalPrice.toLocaleString()}</span>
                </div>
                <Link href="/cart" onClick={closeCart} className="btn-primary w-full justify-center">
                  Review Order
                </Link>
                <a
                  href={buildWhatsAppMessage()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold w-full justify-center"
                >
                  <MessageCircle size={16} />
                  Order via WhatsApp
                </a>
                <p className="text-center text-xs text-gray-400">Cash on Delivery · Free returns</p>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
