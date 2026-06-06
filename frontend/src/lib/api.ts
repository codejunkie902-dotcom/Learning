import axios from "axios";
import { Product, Order, ApiResponse, Category } from "@/types";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Attach token for admin routes
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("khalsa_admin_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── Products ────────────────────────────────────────────────────────────────

export async function getProducts(params?: {
  category?: Category;
  page?: number;
  limit?: number;
  search?: string;
  featured?: boolean;
}): Promise<ApiResponse<Product[]>> {
  const { data } = await api.get("/products", { params });
  return data;
}

export async function getProductBySlug(slug: string): Promise<ApiResponse<Product>> {
  const { data } = await api.get(`/products/${slug}`);
  return data;
}

export async function getFeaturedProducts(): Promise<ApiResponse<Product[]>> {
  const { data } = await api.get("/products", { params: { featured: true, limit: 8 } });
  return data;
}

// ─── Orders ──────────────────────────────────────────────────────────────────

export async function createOrder(order: Omit<Order, "_id" | "status" | "createdAt">): Promise<ApiResponse<Order>> {
  const { data } = await api.post("/orders", order);
  return data;
}

// ─── Admin ───────────────────────────────────────────────────────────────────

export async function adminLogin(credentials: { email: string; password: string }) {
  const { data } = await api.post("/auth/login", credentials);
  return data;
}

export async function createProduct(formData: FormData): Promise<ApiResponse<Product>> {
  const { data } = await api.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function updateProduct(id: string, formData: FormData): Promise<ApiResponse<Product>> {
  const { data } = await api.put(`/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function deleteProduct(id: string): Promise<ApiResponse<null>> {
  const { data } = await api.delete(`/products/${id}`);
  return data;
}

export async function getOrders(): Promise<ApiResponse<Order[]>> {
  const { data } = await api.get("/orders");
  return data;
}

export async function updateOrderStatus(id: string, status: Order["status"]): Promise<ApiResponse<Order>> {
  const { data } = await api.patch(`/orders/${id}/status`, { status });
  return data;
}

export default api;
