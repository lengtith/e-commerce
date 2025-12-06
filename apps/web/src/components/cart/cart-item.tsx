"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui";
import { QuantitySelector } from "@/components/product/quantity-selector";
import { CartItem as CartItemType } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

interface CartItemProps {
  item: CartItemType;
  onQuantityChange: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export function CartItem({ item, onQuantityChange, onRemove }: CartItemProps) {
  const { product, quantity } = item;
  const itemTotal = product.price * quantity;

  return (
    <div className="flex gap-4 border-b py-4 last:border-0">
      {/* Product Image */}
      <Link
        href={`/products/${product.id}`}
        className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-muted"
      >
        <Image
          src={product.images[0] ?? "/images/thumbnail-placeholder.jpg"}
          alt={product.name}
          fill
          className="object-cover"
        />
      </Link>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <Link href={`/products/${product.id}`}>
            <h3 className="font-medium hover:text-primary">{product.name}</h3>
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">
            {formatPrice(product.price)} each
          </p>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-4">
          <QuantitySelector
            quantity={quantity}
            onQuantityChange={(newQuantity) => onQuantityChange(product.id, newQuantity)}
            max={product.stock}
          />
        </div>
      </div>

      {/* Price and Remove */}
      <div className="flex flex-col items-end justify-between">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onRemove(product.id)}
          className="text-destructive hover:text-destructive"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
        <p className="text-lg font-bold">{formatPrice(itemTotal)}</p>
      </div>
    </div>
  );
}
