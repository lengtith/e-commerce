import { Product, Category } from "./types";

export const categories: Category[] = [
  {
    id: "1",
    name: "Electronics",
    slug: "electronics",
    description: "Latest gadgets and electronic devices",
  },
  {
    id: "2",
    name: "Clothing",
    slug: "clothing",
    description: "Fashion and apparel for everyone",
  },
  {
    id: "3",
    name: "Home & Garden",
    slug: "home-garden",
    description: "Everything for your home and garden",
  },
  {
    id: "4",
    name: "Sports & Outdoors",
    slug: "sports-outdoors",
    description: "Gear for active lifestyles",
  },
  {
    id: "5",
    name: "Books",
    slug: "books",
    description: "Books for every reader",
  },
];

export const products: Product[] = [
  // Electronics
  {
    id: "1",
    name: "Wireless Noise-Cancelling Headphones",
    description: "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and superior sound quality.",
    price: 299.99,
    originalPrice: 399.99,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
    ],
    category: "Electronics",
    stock: 45,
    rating: 4.8,
    reviewCount: 234,
    tags: ["Sale", "Popular"],
    features: [
      "Active Noise Cancellation",
      "30-hour battery life",
      "Bluetooth 5.0",
      "Foldable design",
    ],
  },
  {
    id: "2",
    name: "4K Ultra HD Smart TV 55\"",
    description: "Stunning 4K resolution with HDR support, smart features, and voice control. Perfect for your home entertainment.",
    price: 699.99,
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80",
    ],
    category: "Electronics",
    stock: 12,
    rating: 4.6,
    reviewCount: 189,
    tags: ["New"],
    features: ["4K Ultra HD", "HDR10+", "Smart TV", "Voice Control"],
  },
  {
    id: "3",
    name: "Smartphone Pro Max",
    description: "Latest flagship smartphone with triple camera system, 5G connectivity, and all-day battery life.",
    price: 1099.99,
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    ],
    category: "Electronics",
    stock: 28,
    rating: 4.9,
    reviewCount: 567,
    tags: ["Popular", "New"],
    features: ["Triple Camera", "5G", "6.7\" Display", "All-day battery"],
  },
  {
    id: "4",
    name: "Wireless Gaming Mouse",
    description: "High-precision gaming mouse with customizable RGB lighting, programmable buttons, and ultra-fast response time.",
    price: 79.99,
    originalPrice: 99.99,
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    ],
    category: "Electronics",
    stock: 67,
    rating: 4.7,
    reviewCount: 342,
    tags: ["Sale"],
    features: ["16000 DPI", "RGB Lighting", "Wireless", "Programmable"],
  },
  {
    id: "5",
    name: "Mechanical Keyboard RGB",
    description: "Premium mechanical keyboard with Cherry MX switches, customizable RGB backlighting, and aluminum frame.",
    price: 149.99,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
    ],
    category: "Electronics",
    stock: 34,
    rating: 4.8,
    reviewCount: 278,
    features: ["Cherry MX Switches", "RGB Backlighting", "Aluminum Frame"],
  },

  // Clothing
  {
    id: "6",
    name: "Classic Denim Jacket",
    description: "Timeless denim jacket with a modern fit. Perfect for layering in any season.",
    price: 89.99,
    originalPrice: 129.99,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    ],
    category: "Clothing",
    stock: 56,
    rating: 4.5,
    reviewCount: 123,
    tags: ["Sale"],
    features: ["100% Cotton", "Classic Fit", "Multiple Pockets"],
  },
  {
    id: "7",
    name: "Premium Cotton T-Shirt Pack (3)",
    description: "Set of 3 high-quality cotton t-shirts in assorted colors. Comfortable and durable.",
    price: 49.99,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    ],
    category: "Clothing",
    stock: 89,
    rating: 4.6,
    reviewCount: 456,
    tags: ["Popular"],
    features: ["100% Cotton", "Pre-shrunk", "3-Pack"],
  },
  {
    id: "8",
    name: "Running Sneakers Pro",
    description: "Lightweight running shoes with responsive cushioning and breathable mesh upper.",
    price: 129.99,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    ],
    category: "Clothing",
    stock: 43,
    rating: 4.7,
    reviewCount: 289,
    tags: ["New"],
    features: ["Breathable Mesh", "Responsive Cushioning", "Lightweight"],
  },

  // Home & Garden
  {
    id: "9",
    name: "Modern Table Lamp",
    description: "Elegant table lamp with adjustable brightness and minimalist design. Perfect for any room.",
    price: 59.99,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    ],
    category: "Home & Garden",
    stock: 78,
    rating: 4.4,
    reviewCount: 167,
    features: ["Dimmable", "LED", "Modern Design"],
  },
  {
    id: "10",
    name: "Ceramic Plant Pot Set (3)",
    description: "Set of 3 handcrafted ceramic plant pots with drainage holes. Ideal for indoor plants.",
    price: 39.99,
    originalPrice: 59.99,
    images: [
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80",
    ],
    category: "Home & Garden",
    stock: 92,
    rating: 4.6,
    reviewCount: 234,
    tags: ["Sale"],
    features: ["Handcrafted", "Drainage Holes", "3-Piece Set"],
  },
  {
    id: "11",
    name: "Luxury Bedding Set Queen",
    description: "Premium 100% Egyptian cotton bedding set. Includes duvet cover, fitted sheet, and pillowcases.",
    price: 179.99,
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
    ],
    category: "Home & Garden",
    stock: 23,
    rating: 4.9,
    reviewCount: 412,
    tags: ["Popular"],
    features: ["Egyptian Cotton", "Queen Size", "Complete Set"],
  },

  // Sports & Outdoors
  {
    id: "12",
    name: "Yoga Mat Premium",
    description: "Extra-thick yoga mat with non-slip surface and carrying strap. Perfect for all types of yoga.",
    price: 44.99,
    images: [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
    ],
    category: "Sports & Outdoors",
    stock: 67,
    rating: 4.7,
    reviewCount: 345,
    features: ["Extra Thick", "Non-Slip", "Eco-Friendly"],
  },
  {
    id: "13",
    name: "Camping Tent 4-Person",
    description: "Spacious 4-person tent with waterproof design and easy setup. Great for family camping trips.",
    price: 199.99,
    originalPrice: 249.99,
    images: [
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
    ],
    category: "Sports & Outdoors",
    stock: 18,
    rating: 4.5,
    reviewCount: 178,
    tags: ["Sale"],
    features: ["Waterproof", "4-Person", "Easy Setup"],
  },
  {
    id: "14",
    name: "Mountain Bike 27.5\"",
    description: "Durable mountain bike with 21-speed gears and front suspension. Ready for any trail.",
    price: 499.99,
    images: [
      "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=800&q=80",
    ],
    category: "Sports & Outdoors",
    stock: 9,
    rating: 4.8,
    reviewCount: 156,
    tags: ["New"],
    features: ["21-Speed", "Front Suspension", "27.5\" Wheels"],
  },

  // Books
  {
    id: "15",
    name: "The Art of Programming",
    description: "Comprehensive guide to modern programming practices and design patterns.",
    price: 49.99,
    images: [
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80",
    ],
    category: "Books",
    stock: 145,
    rating: 4.9,
    reviewCount: 892,
    tags: ["Popular"],
    features: ["Hardcover", "600 Pages", "Illustrated"],
  },
  {
    id: "16",
    name: "Mindfulness & Meditation",
    description: "A practical guide to mindfulness and meditation for beginners and experienced practitioners.",
    price: 24.99,
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80",
    ],
    category: "Books",
    stock: 234,
    rating: 4.7,
    reviewCount: 567,
    features: ["Paperback", "320 Pages", "Exercises Included"],
  },
  {
    id: "17",
    name: "Cooking Masterclass",
    description: "Learn professional cooking techniques with this beautifully illustrated cookbook.",
    price: 39.99,
    originalPrice: 54.99,
    images: [
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    ],
    category: "Books",
    stock: 87,
    rating: 4.8,
    reviewCount: 423,
    tags: ["Sale"],
    features: ["Hardcover", "200+ Recipes", "Full Color"],
  },
  {
    id: "18",
    name: "Science Fiction Collection",
    description: "Box set of 5 classic science fiction novels from renowned authors.",
    price: 79.99,
    images: [
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80",
    ],
    category: "Books",
    stock: 56,
    rating: 4.9,
    reviewCount: 678,
    tags: ["Popular"],
    features: ["5-Book Set", "Collector's Edition", "Slipcase"],
  },
];

/**
 * Get products by category
 */
export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

/**
 * Get product by ID
 */
export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

/**
 * Get featured products (with Popular or New tags)
 */
export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.tags?.includes("Popular") || p.tags?.includes("New"));
}

/**
 * Get sale products
 */
export function getSaleProducts(): Product[] {
  return products.filter((p) => p.originalPrice !== undefined);
}

/**
 * Search products by name or description
 */
export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery)
  );
}
