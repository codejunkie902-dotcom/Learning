import { getProductBySlug } from "@/lib/api";
import { notFound } from "next/navigation";
import ProductDetail from "./ProductDetail";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  try {
    const res = await getProductBySlug(params.slug);
    const p = res.data;
    return {
      title: `${p.name} | Khalsa Cloth`,
      description: p.description,
      openGraph: { images: [p.images[0]] },
    };
  } catch {
    return { title: "Product | Khalsa Cloth" };
  }
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  let product;
  try {
    const res = await getProductBySlug(params.slug);
    product = res.data;
  } catch {
    notFound();
  }
  return <ProductDetail product={product} />;
}
