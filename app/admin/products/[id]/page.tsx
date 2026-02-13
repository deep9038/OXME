"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getProductById,
  updateProduct,
} from "@/lib/services/productService";
import { ProductForm, ProductFormData } from "@/components/admin/ProductForm";
import { ChevronLeftIcon } from "@/components/ui";
import type { Product } from "@/lib/data/types";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default function EditProductPage({ params }: EditProductPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProductById(id);
        if (!data) {
          router.push("/admin/products");
          return;
        }
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
        router.push("/admin/products");
      } finally {
        setIsLoading(false);
      }
    }
    fetchProduct();
  }, [id, router]);

  const handleSubmit = async (data: ProductFormData) => {
    const materials = data.materials
      ? data.materials.split(",").map((m) => m.trim()).filter(Boolean)
      : [];

    const colors = data.colors
      ? data.colors.split(",").map((c) => ({
          name: c.trim(),
          hex: "#000000",
        })).filter((c) => c.name)
      : [];

    await updateProduct(id, {
      name: data.name,
      slug: data.slug,
      category: data.category,
      price: data.price,
      description: data.description,
      shortDescription: data.description.slice(0, 100),
      images: data.images,
      model3d: data.model3d || undefined,
      materials,
      colors,
      engravable: data.engravable,
      featured: data.featured,
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="w-8 h-8 border-2 border-rose-gold/30 border-t-rose-gold rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1 text-text-muted hover:text-text-primary transition-colors mb-4"
        >
          <ChevronLeftIcon size={16} />
          <span className="text-sm">Back to Products</span>
        </Link>
        <h1 className="text-2xl font-bold text-text-primary">Edit Product</h1>
        <p className="text-text-muted">Update {product.name}</p>
      </div>

      {/* Form */}
      <ProductForm product={product} onSubmit={handleSubmit} />
    </div>
  );
}