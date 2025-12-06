"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { Button, Badge, Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/lib/cart-store";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  showAddToCart?: boolean;
}

export function ProductCard({ product, showAddToCart = true }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    toast.success(`Added ${product.name} to cart`);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link href={`/products/${product.id}`} className="group">
      <Card className="overflow-hidden transition-all hover:shadow-lg h-full flex flex-col">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.images[0] ?? "/images/thumbnail-placeholder.jpg"}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          {product.tags && product.tags.length > 0 && (
            <div className="absolute top-2 right-2 flex gap-1">
              {product.tags.map((tag) => (
                <Badge key={tag} variant={tag === "Sale" ? "destructive" : "default"}>
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          {discount > 0 && (
            <div className="absolute top-2 left-2">
              <Badge variant="destructive">-{discount}%</Badge>
            </div>
          )}
        </div>

        {/* Product Info */}
        <CardHeader className="flex-1">
          <CardTitle className="line-clamp-2 text-base">
            {product.name}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm text-muted-foreground">⭐ {product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
          </div>
        </CardContent>

        <CardFooter className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-2xl font-bold">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          {showAddToCart && (
            <Button
              size="sm"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingCart className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Add</span>
            </Button>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
