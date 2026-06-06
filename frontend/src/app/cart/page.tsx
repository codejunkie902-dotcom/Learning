"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { createOrder } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import { MessageCircle, ShoppingBag, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const { items, totalPrice, clearCart, updateQty, removeItem } = useCart();
  const [form, setForm] = useState({ customerName: "", phone: "", address: "", city: "" });
  const [submitting, setSubmitting] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    try {
      await createOrder({
        ...form,
        items: items.map((i) => ({ product: i.product._id, quantity: i.quantity, price: i.product.price })),
        total: totalPrice,
        paymentMethod: "cod",
      });
      setOrdered(true);
      clearCart();
      toast.success("Order placed! We'll contact you soon.");
    } catch {
      toast.error("Failed to place order. Please try WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (ordered) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-cream">
        <div className="text-center p-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">✓</span>
          </div>
          <h1 className="font-serif text-3xl mb-3">Order Placed!</h1>
          <p className="text-gray-600 mb-6">We'll call you to confirm your order soon.</p>
          <Link href="/shop" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="mx-auto text-gray-200 mb-4" />
          <h1 className="font-serif text-2xl mb-2">Your cart is empty</h1>
          <Link href="/shop" className="btn-primary mt-4 inline-flex">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-white">
      <div className="container-custom py-10">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-dark mb-8">
          <ArrowLeft size={14} /> Continue Shopping
        </Link>
        <h1 className="section-heading mb-10">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Order Summary */}
          <div>
            <h2 className="font-sans font-medium text-sm tracking-wider uppercase text-gray-500 mb-4">Your Items</h2>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.product._id} className="flex gap-4 p-4 border border-gray-100">
                  <div className="relative w-16 h-20 shrink-0 bg-cream">
                    {item.product.images[0] && (
                      <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-sans text-sm font-medium line-clamp-1">{item.product.name}</p>
                    <p className="text-gold-600 text-sm">Rs. {item.product.price.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => updateQty(item.product._id, item.quantity - 1)} className="w-6 h-6 border border-gray-200 text-sm flex items-center justify-center">-</button>
                      <span className="text-sm">{item.quantity}</span>
                      <button onClick={() => updateQty(item.product._id, item.quantity + 1)} className="w-6 h-6 border border-gray-200 text-sm flex items-center justify-center">+</button>
                    </div>
                  </div>
                  <p className="font-medium text-sm">Rs. {(item.product.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4 flex justify-between">
              <span className="font-sans font-medium">Total</span>
              <span className="font-serif text-2xl">Rs. {totalPrice.toLocaleString()}</span>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="font-sans font-medium text-sm tracking-wider uppercase text-gray-500 mb-4">Delivery Details</h2>
            <form onSubmit={handleOrder} className="space-y-4">
              {[
                { name: "customerName", label: "Full Name", placeholder: "Ali Hassan" },
                { name: "phone",        label: "Phone Number", placeholder: "03001234567" },
                { name: "city",         label: "City", placeholder: "Karachi" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">{field.label}</label>
                  <input
                    type="text"
                    required
                    placeholder={field.placeholder}
                    value={form[field.name as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                    className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold-400 font-sans"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Full Address</label>
                <textarea
                  required
                  rows={3}
                  placeholder="House #, Street, Area"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold-400 font-sans resize-none"
                />
              </div>
              <div className="bg-cream p-4 text-sm text-gray-600">
                💵 <strong>Payment:</strong> Cash on Delivery
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
                {submitting ? "Placing Order…" : "Place Order (COD)"}
              </button>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Order:\n${items.map((i) => `• ${i.product.name} x${i.quantity}`).join("\n")}\nTotal: Rs. ${totalPrice.toLocaleString()}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn-gold w-full justify-center"
              >
                <MessageCircle size={16} /> Order via WhatsApp Instead
              </a>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
