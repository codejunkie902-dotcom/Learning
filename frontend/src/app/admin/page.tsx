"use client";
import { useState, useEffect } from "react";
import { getProducts, getOrders, deleteProduct, updateOrderStatus, adminLogin } from "@/lib/api";
import { Product, Order } from "@/types";
import toast from "react-hot-toast";
import { Trash2, Package, ShoppingBag, Plus, LogIn, LogOut } from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
  const [token, setToken]       = useState<string | null>(null);
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders]     = useState<Order[]>([]);
  const [tab, setTab]           = useState<"products" | "orders">("products");
  const [loading, setLoading]   = useState(false);

  useEffect(() => {
    const t = localStorage.getItem("khalsa_admin_token");
    if (t) { setToken(t); loadData(t); }
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await adminLogin({ email, password });
      localStorage.setItem("khalsa_admin_token", res.token);
      setToken(res.token);
      loadData(res.token);
      toast.success("Logged in!");
    } catch {
      toast.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  async function loadData(_token?: string) {
    try {
      const [pr, or] = await Promise.all([getProducts({ limit: 100 }), getOrders()]);
      setProducts(pr.data || []);
      setOrders(or.data || []);
    } catch {}
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      toast.success("Product deleted");
    } catch { toast.error("Failed to delete"); }
  }

  async function handleStatusChange(id: string, status: Order["status"]) {
    try {
      await updateOrderStatus(id, status);
      setOrders((prev) => prev.map((o) => o._id === id ? { ...o, status } : o));
      toast.success("Status updated");
    } catch { toast.error("Failed to update"); }
  }

  function logout() {
    localStorage.removeItem("khalsa_admin_token");
    setToken(null);
  }

  const STATUS_COLORS: Record<string, string> = {
    pending:   "bg-yellow-50 text-yellow-700 border-yellow-200",
    confirmed: "bg-blue-50 text-blue-700 border-blue-200",
    shipped:   "bg-purple-50 text-purple-700 border-purple-200",
    delivered: "bg-green-50 text-green-700 border-green-200",
    cancelled: "bg-red-50 text-red-700 border-red-200",
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="bg-white border border-gray-100 p-10 w-full max-w-sm">
          <h1 className="font-serif text-2xl text-center mb-8">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="email" required placeholder="Email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold-400" />
            <input type="password" required placeholder="Password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold-400" />
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
              <LogIn size={16} /> {loading ? "Logging in…" : "Login"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Navbar */}
      <header className="bg-dark text-white px-6 py-4 flex items-center justify-between">
        <span className="font-serif text-lg tracking-widest">KHALSA CLOTH <span className="text-gold-400 text-sm">Admin</span></span>
        <div className="flex items-center gap-4">
          <Link href="/" target="_blank" className="text-sm text-gray-400 hover:text-white">View Site</Link>
          <button onClick={logout} className="flex items-center gap-1 text-sm text-gray-400 hover:text-white">
            <LogOut size={14} /> Logout
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
        {[
          { label: "Total Products", value: products.length, icon: Package },
          { label: "Total Orders",   value: orders.length,   icon: ShoppingBag },
          { label: "Pending Orders", value: orders.filter((o) => o.status === "pending").length, icon: ShoppingBag },
          { label: "Revenue",        value: `Rs. ${orders.filter(o => o.status === "delivered").reduce((a, o) => a + o.total, 0).toLocaleString()}`, icon: Package },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-100 p-4">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{s.label}</p>
            <p className="font-serif text-2xl text-dark">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="px-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(["products", "orders"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 text-sm uppercase tracking-wider border transition-colors ${
                tab === t ? "bg-dark text-white border-dark" : "border-gray-200 hover:border-gray-400"
              }`}>
              {t}
            </button>
          ))}
          {tab === "products" && (
            <Link href="/admin/product/new" className="ml-auto btn-gold py-2">
              <Plus size={16} /> Add Product
            </Link>
          )}
        </div>

        {/* Products Table */}
        {tab === "products" && (
          <div className="bg-white border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Name", "Category", "Price", "Stock", "Featured", "Actions"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.map((p) => (
                  <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium max-w-xs truncate">{p.name}</td>
                    <td className="px-4 py-3"><span className="badge-category">{p.category}</span></td>
                    <td className="px-4 py-3">Rs. {p.price.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 border ${p.inStock ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"}`}>
                        {p.inStock ? "In Stock" : "Out"}
                      </span>
                    </td>
                    <td className="px-4 py-3">{p.featured ? "⭐" : "—"}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleDelete(p._id)} className="text-red-400 hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Orders Table */}
        {tab === "orders" && (
          <div className="bg-white border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {["Customer", "Phone", "City", "Total", "Status", "Date"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs uppercase tracking-wider text-gray-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((o) => (
                  <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium">{o.customerName}</td>
                    <td className="px-4 py-3 text-gray-600">{o.phone}</td>
                    <td className="px-4 py-3 text-gray-600">{o.city}</td>
                    <td className="px-4 py-3">Rs. {o.total.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <select
                        value={o.status}
                        onChange={(e) => handleStatusChange(o._id!, e.target.value as Order["status"])}
                        className={`text-xs border px-2 py-1 rounded focus:outline-none ${STATUS_COLORS[o.status]}`}
                      >
                        {["pending","confirmed","shipped","delivered","cancelled"].map((s) => (
                          <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">
                      {o.createdAt ? new Date(o.createdAt).toLocaleDateString("en-PK") : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
