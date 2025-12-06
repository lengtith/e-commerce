import Link from "next/link";
import Image from "next/image";
import { Button, Badge, Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui";
import { products, getFeaturedProducts, categories } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Discover Amazing Products
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Shop the latest electronics, fashion, home goods, and more. Quality products at unbeatable prices.
            </p>
            <div className="mt-10 flex gap-4">
              <Button size="lg" asChild>
                <Link href="/products">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/products?tag=sale">View Sales</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/40">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="group"
              >
                <Card className="transition-all hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-center group-hover:text-primary transition-colors">
                      {category.name}
                    </CardTitle>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Products</h2>
            <Button variant="ghost" asChild>
              <Link href="/products">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.slice(0, 8).map((product) => (
              <Link key={product.id} href={`/products/${product.id}`} className="group">
                <Card className="overflow-hidden transition-all hover:shadow-lg">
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
                  <CardHeader>
                    <CardTitle className="line-clamp-2 text-base">
                      {product.name}
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {product.description}
                    </p>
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
                    <Button size="sm">View</Button>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sale Banner */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Special Offers</h2>
          <p className="text-lg mb-8 opacity-90">
            Save up to 30% on selected items. Limited time only!
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/products?tag=sale">Shop Sale Items</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
