"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { getAllProducts, deleteProduct } from "@/lib/services/productService";
import { ProductTable } from "@/components/admin/ProductTable";
import type { Product } from "@/lib/data/types";
import {
  Card,
  CardContent,
  Button,
  Input,
  PlusIcon,
  SearchIcon,
} from "@/components/ui";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  // Fetch products from Firestore
  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.slug.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (categoryFilter !== "all") {
      filtered = filtered.filter(
        (product) => product.category === categoryFilter
      );
    }

    return filtered;
  }, [products, searchQuery, categoryFilter]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product. Please try again.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Products</h1>
          <p className="text-text-muted">
            Manage your product catalog ({products.length} products)
          </p>
        </div>
        <Link href="/admin/products/new">
          <Button>
            <PlusIcon size={18} className="mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<SearchIcon size={18} />}
              />
            </div>

            {/* Category Filter */}
            <div className="sm:w-48">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full h-11 px-4 rounded-lg bg-surface-elevated border border-white/10 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-rose-gold/50"
              >
                <option value="all">All Categories</option>
                <option value="watches">Watches</option>
                <option value="glasses">Glasses</option>
                <option value="belts">Belts</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-8 h-8 border-2 border-rose-gold/30 border-t-rose-gold rounded-full animate-spin" />
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-text-muted">
              <p className="text-lg mb-2">No products found</p>
              <p className="text-sm">
                {products.length === 0
                  ? "Add your first product to get started."
                  : "Try adjusting your search or filters."}
              </p>
            </div>
          ) : (
            <ProductTable products={filteredProducts} onDelete={handleDelete} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}