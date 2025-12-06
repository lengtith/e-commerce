"use client";

import Link from "next/link";
import Image from "next/image";
import { Package, Truck, CheckCircle, Clock } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Badge,
  Button,
} from "@/components/ui";
import { formatPrice } from "@/lib/utils";

export default function OrdersPage() {
  // Mock orders data - in a real app, this would come from an API
  const orders = [
    {
      id: "ORD-2024-001",
      date: new Date("2024-12-01"),
      status: "delivered",
      total: 449.97,
      items: [
        {
          id: "1",
          name: "Wireless Noise-Cancelling Headphones",
          price: 299.99,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        },
        {
          id: "12",
          name: "Yoga Mat Premium",
          price: 44.99,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80",
        },
      ],
    },
    {
      id: "ORD-2024-002",
      date: new Date("2024-11-28"),
      status: "shipped",
      total: 1099.99,
      items: [
        {
          id: "3",
          name: "Smartphone Pro Max",
          price: 1099.99,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
        },
      ],
    },
    {
      id: "ORD-2024-003",
      date: new Date("2024-11-25"),
      status: "processing",
      total: 879.97,
      items: [
        {
          id: "2",
          name: '4K Ultra HD Smart TV 55"',
          price: 699.99,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80",
        },
        {
          id: "11",
          name: "Luxury Bedding Set Queen",
          price: 179.99,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
        },
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "shipped":
        return <Truck className="h-5 w-5 text-blue-500" />;
      case "processing":
        return <Clock className="h-5 w-5 text-yellow-500" />;
      default:
        return <Package className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return <Badge className="bg-green-500">Delivered</Badge>;
      case "shipped":
        return <Badge className="bg-blue-500">Shipped</Badge>;
      case "processing":
        return <Badge className="bg-yellow-500">Processing</Badge>;
      case "pending":
        return <Badge variant="secondary">Pending</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Order History</h1>
        <p className="mt-2 text-muted-foreground">
          View and track your orders
        </p>
      </div>

      <div className="space-y-6">
        {orders.map((order) => (
          <Card key={order.id}>
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {getStatusIcon(order.status)}
                    Order {order.id}
                  </CardTitle>
                  <CardDescription>
                    Placed on {order.date.toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-4">
                  {getStatusBadge(order.status)}
                  <span className="text-lg font-bold">{formatPrice(order.total)}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Order Items */}
                {order.items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                      <p className="font-medium">{formatPrice(item.price)}</p>
                    </div>
                  </div>
                ))}

                {/* Order Actions */}
                <div className="flex gap-2 border-t pt-4">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  {order.status === "delivered" && (
                    <Button variant="outline" size="sm">
                      Write Review
                    </Button>
                  )}
                  {order.status === "shipped" && (
                    <Button variant="outline" size="sm">
                      Track Order
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    Download Invoice
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {orders.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Package className="h-16 w-16 text-muted-foreground" />
              <h3 className="mt-4 text-xl font-semibold">No orders yet</h3>
              <p className="mt-2 text-muted-foreground">
                Start shopping to see your orders here
              </p>
              <Button className="mt-6" asChild>
                <Link href="/products">Browse Products</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
