"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { ImageUploader } from "@/components/admin/ImageUploader";
import type { Product, ProductImage } from "@/lib/data/types";

interface ProductFormProps {
  product?: Product;
  onSubmit: (data: ProductFormData) => Promise<void>;
}

export interface ProductFormData {
  name: string;
  slug: string;
  category: "watches" | "glasses" | "belts";
  price: number;
  description: string;
  model3d?: string;
  materials: string;
  featured: boolean;
  engravable: boolean;
  colors: string; // Comma-separated
  images: ProductImage[];
}

export function ProductForm({ product, onSubmit }: ProductFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<ProductFormData>({
    name: product?.name || "",
    slug: product?.slug || "",
    category: product?.category || "watches",
    price: product?.price || 0,
    description: product?.description || "",
    model3d: product?.model3d || "",
    materials: product?.materials?.join(", ") || "",
    featured: product?.featured || false,
    engravable: product?.engravable || false,
    colors: product?.colors?.map((c) => c.name).join(", ") || "",
    images: product?.images || [],
  });

  // Auto-generate slug from name
  const handleNameChange = (name: string) => {
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    setFormData((prev) => ({ ...prev, name, slug }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await onSubmit(formData);
      router.push("/admin/products");
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Error saving product. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Product Name"
              value={formData.name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Chronograph Rose Gold"
              required
            />
            <Input
              label="Slug"
              value={formData.slug}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, slug: e.target.value }))
              }
              placeholder="e.g. chronograph-rose-gold"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    category: e.target.value as "watches" | "glasses" | "belts",
                  }))
                }
                className="w-full h-11 px-4 rounded-lg bg-surface-elevated border border-white/10 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-rose-gold/50"
                required
              >
                <option value="watches">Watches</option>
                <option value="glasses">Glasses</option>
                <option value="belts">Belts</option>
              </select>
            </div>
            <Input
              label="Price"
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  price: parseFloat(e.target.value) || 0,
                }))
              }
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, description: e.target.value }))
              }
              placeholder="Enter product description..."
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-white/10 text-text-primary text-sm resize-none focus:outline-none focus:ring-2 focus:ring-rose-gold/50"
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Additional Details */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Materials"
              value={formData.materials}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, materials: e.target.value }))
              }
              placeholder="e.g. Stainless Steel, Sapphire Crystal"
            />
            <Input
              label="3D Model Path"
              value={formData.model3d || ""}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, model3d: e.target.value }))
              }
              placeholder="/models/product.glb"
            />
          </div>

          <Input
            label="Colors (comma-separated)"
            value={formData.colors}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, colors: e.target.value }))
            }
            placeholder="Rose Gold, Silver, Black"
          />

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, featured: e.target.checked }))
                }
                className="w-5 h-5 rounded border-white/20 bg-surface-elevated text-rose-gold focus:ring-rose-gold/50"
              />
              <span className="text-sm text-text-secondary">Featured Product</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.engravable}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    engravable: e.target.checked,
                  }))
                }
                className="w-5 h-5 rounded border-white/20 bg-surface-elevated text-rose-gold focus:ring-rose-gold/50"
              />
              <span className="text-sm text-text-secondary">
                Engravable (Customization Available)
              </span>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Images */}
      <Card>
        <CardHeader>
          <CardTitle>Product Images</CardTitle>
        </CardHeader>
        <CardContent>
          <ImageUploader
            images={formData.images}
            onChange={(images) =>
              setFormData((prev) => ({ ...prev, images }))
            }
            maxImages={5}
          />
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-end gap-4">
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.push("/admin/products")}
        >
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {product ? "Update Product" : "Create Product"}
        </Button>
      </div>
    </form>
  );
}
