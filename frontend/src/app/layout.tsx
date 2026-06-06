import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartSidebar from "@/components/shop/CartSidebar";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "Khalsa Cloth & Garments | Gambat",
  description: "Premium Lawn, Silk, Cotton, Wash & Wear and Bedsheets. Cash on Delivery available across Pakistan.",
  keywords: "Khalsa cloth, garments Gambat, lawn suits Pakistan, silk cloth, bedsheets online",
  openGraph: {
    title: "Khalsa Cloth & Garments",
    description: "Premium cloth and garments from Gambat. Lawn • Silk • Cotton • Wash & Wear • Bedsheets",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <CartSidebar />
          <main>{children}</main>
          <Footer />
          <Toaster
            position="top-right"
            toastOptions={{
              style: { fontFamily: "DM Sans, sans-serif", fontSize: "14px" },
              success: { iconTheme: { primary: "#d4a22a", secondary: "#fff" } },
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
