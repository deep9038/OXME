"use client";

import Link from "next/link";
import { ProductForm, ProductFormData } from "@/components/admin/ProductForm";
import { ChevronLeftIcon } from "@/components/ui";
import { createProduct } from "@/lib/services/productService";

export default function NewProductPage() {
  const handleSubmit = async (data: ProductFormData) => {
    // Parse comma-separated fields into arrays
    const materials = data.materials
      ? data.materials.split(",").map((m) => m.trim()).filter(Boolean)
      : [];

    const colors = data.colors
      ? data.colors.split(",").map((c) => ({
          name: c.trim(),
          hex: "#000000",
        })).filter((c) => c.name)
      : [];

    await createProduct({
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
      specs: {},
      engravable: data.engravable,
      featured: data.featured,
      isNew: true,
      inStock: true,
      rating: 0,
      reviewCount: 0,
    });
  };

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
        <h1 className="text-2xl font-bold text-text-primary">Add New Product</h1>
        <p className="text-text-muted">Create a new product in your catalog</p>
      </div>

      {/* Form */}
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
}