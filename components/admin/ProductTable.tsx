"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Button, Badge, EditIcon, TrashIcon, EyeIcon } from "@/components/ui";
import type { Product } from "@/lib/data/types";

interface ProductTableProps {
  products: Product[];
  onDelete?: (id: string) => void;
}

export function ProductTable({ products, onDelete }: ProductTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-white/10">
            <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">
              Product
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-muted hidden sm:table-cell">
              Category
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-muted hidden md:table-cell">
              Price
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-muted hidden lg:table-cell">
              Featured
            </th>
            <th className="text-right py-3 px-4 text-sm font-medium text-text-muted">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-b border-white/5 hover:bg-white/5"
            >
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface-elevated flex-shrink-0">
                    {product.images[0] ? (
                      <Image
                        src={product.images[0].src}
                        alt={product.name}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-text-muted text-xs">
                        No image
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-text-primary font-medium">
                      {product.name}
                    </p>
                    <p className="text-xs text-text-muted hidden sm:block">
                      {product.slug}
                    </p>
                  </div>
                </div>
              </td>
              <td className="py-3 px-4 hidden sm:table-cell">
                <Badge className="capitalize">{product.category}</Badge>
              </td>
              <td className="py-3 px-4 hidden md:table-cell">
                <span className="text-sm text-text-primary">
                  {formatPrice(product.price)}
                </span>
              </td>
              <td className="py-3 px-4 hidden lg:table-cell">
                {product.featured ? (
                  <span className="inline-flex w-6 h-6 rounded-full bg-green-500/20 items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                  </span>
                ) : (
                  <span className="inline-flex w-6 h-6 rounded-full bg-white/5 items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-text-muted" />
                  </span>
                )}
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center justify-end gap-2">
                  <Link href={`/product/${product.slug}`} target="_blank">
                    <Button variant="ghost" size="sm" className="p-2">
                      <EyeIcon size={16} />
                    </Button>
                  </Link>
                  <Link href={`/admin/products/${product.id}`}>
                    <Button variant="ghost" size="sm" className="p-2">
                      <EditIcon size={16} />
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-2 text-red-400 hover:text-red-300"
                    onClick={() => onDelete?.(product.id)}
                  >
                    <TrashIcon size={16} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {products.length === 0 && (
        <div className="py-12 text-center text-text-muted">
          No products found
        </div>
      )}
    </div>
  );
}
