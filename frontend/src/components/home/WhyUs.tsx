"use client";
import { motion } from "framer-motion";
import { Truck, Shield, MessageCircle, RefreshCw } from "lucide-react";

const features = [
  { icon: Truck,          title: "Cash on Delivery",    desc: "Order now, pay when it arrives at your door." },
  { icon: Shield,         title: "Quality Guaranteed",  desc: "Only premium fabrics — every piece checked." },
  { icon: MessageCircle,  title: "WhatsApp Orders",     desc: "Quick ordering directly on WhatsApp." },
  { icon: RefreshCw,      title: "Easy Returns",        desc: "Not satisfied? We'll make it right." },
];

export function WhyUs() {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.25em] uppercase text-gold-600 mb-3">Why Shop With Us</p>
          <h2 className="section-heading">The Khalsa Promise</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-12 h-12 border border-gold-200 flex items-center justify-center mx-auto mb-4">
                <f.icon size={22} className="text-gold-500" />
              </div>
              <h3 className="font-sans font-medium text-dark mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhatsAppBanner() {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567";
  const msg = encodeURIComponent("Hello! I'd like to enquire about your products.");
  return (
    <section className="bg-dark py-16">
      <div className="container-custom text-center">
        <p className="text-xs tracking-[0.25em] uppercase text-gold-400 mb-4">Quick Order</p>
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">
          Order Directly on WhatsApp
        </h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto font-sans">
          Chat with us, describe what you need, and we'll confirm your order instantly.
        </p>
        <a
          href={`https://wa.me/${phone}?text=${msg}`}
          target="_blank"
          rel="noreferrer"
          className="btn-gold inline-flex"
        >
          <MessageCircle size={18} />
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}

export default WhyUs;
