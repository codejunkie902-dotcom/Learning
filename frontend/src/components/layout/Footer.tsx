import Link from "next/link";
import { Instagram, MessageCircle, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl tracking-widest mb-4">
              KHALSA <span className="text-gold-400">CLOTH</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Khalsa — The Name of Purity. Premium cloth and garments from Gambat, Sindh. 
              Serving customers across Pakistan with quality fabric and honest prices.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/ideal_products_gbt"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:border-gold-400 hover:text-gold-400 transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:border-gold-400 hover:text-gold-400 transition-colors"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-gold-400 mb-4">Collections</h4>
            <ul className="space-y-2">
              {["Lawn Suits", "Silk", "Cotton", "Wash & Wear", "Bedsheets"].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/shop?category=${cat.toLowerCase().replace(/ & /g, "-n-").replace(/ /g, "-")}`}
                    className="text-sm text-gray-400 hover:text-gold-400 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-gold-400 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" />
                Gambat, Khairpur, Sindh, Pakistan
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone size={16} className="shrink-0 text-gold-400" />
                <a href="tel:+923001234567" className="hover:text-gold-400 transition-colors">
                  +92 300 123 4567
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <MessageCircle size={16} className="shrink-0 text-gold-400" />
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-gold-400 transition-colors"
                >
                  WhatsApp Order
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Khalsa Cloth & Garments. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">Cash on Delivery · Across Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
