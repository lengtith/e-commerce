"use client";

import Link from "next/link";
import Image from "next/image";
import { Button, Badge, Card, CardContent, CardFooter, CardHeader, CardTitle, Input } from "@/components/ui";
import { products, searchProducts, getProductsByCategory, getSaleProducts, categories } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const tag = searchParams.get("tag");
  const searchQuery = searchParams.get("search");
  
  const [localSearch, setLocalSearch] = useState(searchQuery || "");
  const addItem = useCartStore((state) => state.addItem);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchQuery) {
      result = searchProducts(searchQuery);
    } else if (category) {
      result = getProductsByCategory(category);
    } else if (tag === "sale") {
      result = getSaleProducts();
    }

    if (localSearch && !searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(localSearch.toLowerCase()) ||
          p.description.toLowerCase().includes(localSearch.toLowerCase())
      );
    }

    return result;
  }, [category, tag, searchQuery, localSearch]);

  const handleAddToCart = (product: typeof products[0], e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  const pageTitle = category
    ? `${categories.find((c) => c.slug === category)?.name || "Products"}`
    : tag === "sale"
    ? "Sale Products"
    : searchQuery
    ? `Search: "${searchQuery}"`
    : "All Products";

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{pageTitle}</h1>
        <p className="text-muted-foreground">
          {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products..."
            className="pl-10"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Category Filter */}
      {!category && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Filter by Category</h2>
          <div className="flex flex-wrap gap-2">
            <Link href="/products">
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                All
              </Badge>
            </Link>
            {categories.map((cat) => (
              <Link key={cat.id} href={`/products?category=${cat.slug}`}>
                <Badge
                  variant={category === cat.slug ? "default" : "outline"}
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                >
                  {cat.name}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground">No products found</p>
          <Button asChild className="mt-4">
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`} className="group">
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

                <CardFooter className="flex items-center justify-between">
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
                  <Button
                    size="sm"
                    onClick={(e) => handleAddToCart(product, e)}
                  >
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
