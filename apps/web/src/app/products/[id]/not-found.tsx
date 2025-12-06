import Link from "next/link";
import { PackageX } from "lucide-react";
import { Button } from "@/components/ui";

export default function ProductNotFound() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <PackageX className="h-24 w-24 text-muted-foreground" />
        <h1 className="text-3xl font-bold">Product Not Found</h1>
        <p className="text-muted-foreground max-w-md">
          The product you're looking for doesn't exist or may have been removed.
        </p>
        <div className="flex gap-4 mt-6">
          <Button asChild>
            <Link href="/products">Browse Products</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
