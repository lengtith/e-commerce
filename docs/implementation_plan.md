# E-Commerce Application Implementation Plan

## Overview

Build a modern, responsive e-commerce application using Next.js 16 (App Router) with shadcn/ui components from the shared `@repo/ui` package.

---

## Available Components

The following shadcn/ui components are ready to use:

| Component     | Use Case                       |
| ------------- | ------------------------------ |
| **accordion** | Product FAQs, filters          |
| **alert**     | Error messages, notifications  |
| **avatar**    | User profile                   |
| **badge**     | Product tags, sale badges      |
| **button**    | CTAs, actions                  |
| **card**      | Product cards, info cards      |
| **carousel**  | Product images, featured items |
| **checkbox**  | Filters, terms acceptance      |
| **dialog**    | Modals, confirmations          |
| **drawer**    | Shopping cart sidebar          |
| **input**     | Forms, search                  |
| **label**     | Form labels                    |
| **select**    | Dropdowns, filters             |
| **sheet**     | Mobile menu, filters           |
| **skeleton**  | Loading states                 |
| **sonner**    | Toast notifications            |
| **switch**    | Settings toggles               |
| **table**     | Order history                  |
| **tabs**      | Product details sections       |
| **textarea**  | Reviews, messages              |

---

## Proposed Application Structure

```
apps/web/
├── app/
│   ├── (auth)/
│   │   ├── sign-in/
│   │   │   └── page.tsx
│   │   └── sign-up/
│   │       └── page.tsx
│   ├── (shop)/
│   │   ├── layout.tsx           # Main shop layout with header/footer
│   │   ├── page.tsx             # Home page
│   │   ├── products/
│   │   │   ├── page.tsx         # Products listing
│   │   │   └── [id]/
│   │   │       └── page.tsx     # Product detail
│   │   ├── cart/
│   │   │   └── page.tsx         # Shopping cart
│   │   ├── checkout/
│   │   │   └── page.tsx         # Checkout
│   │   └── account/
│   │       ├── page.tsx         # Profile
│   │       └── orders/
│   │           └── page.tsx     # Order history
│   ├── layout.tsx               # Root layout
│   └── globals.css
├── components/
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   └── cart-drawer.tsx
│   ├── product/
│   │   ├── product-card.tsx
│   │   ├── product-gallery.tsx
│   │   ├── product-filters.tsx
│   │   ├── add-to-cart-button.tsx
│   │   └── quantity-selector.tsx
│   ├── cart/
│   │   ├── cart-item.tsx
│   │   └── cart-summary.tsx
│   └── ui/                      # Re-exports from @repo/ui
├── lib/
│   ├── types.ts                 # TypeScript types
│   ├── mock-data.ts             # Mock product data
│   ├── cart-store.ts            # Cart state management
│   └── utils.ts
└── public/
    └── products/                # Product images
```

---

## Data Types

### Core Types

```typescript
// lib/types.ts

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number; // For sale items
  images: string[];
  category: string;
  stock: number;
  rating: number;
  reviewCount: number;
  tags?: string[];
  features?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  createdAt: Date;
  shippingAddress: Address;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}
```

---

## Proposed Changes

### Phase 1: Foundation & Layout

#### [NEW] [layout.tsx](<file:///d:/Projects/e-commerce/apps/web/app/(shop)/layout.tsx>)

Main shop layout with header, footer, and cart drawer. Uses:

- `Sheet` for cart drawer
- `Button` for navigation
- `Badge` for cart item count

#### [NEW] [header.tsx](file:///d:/Projects/e-commerce/apps/web/components/layout/header.tsx)

Navigation header with:

- Logo
- Search bar (`Input`)
- Category navigation
- User menu (`Avatar`, `Dialog`)
- Cart button with badge

#### [NEW] [footer.tsx](file:///d:/Projects/e-commerce/apps/web/components/layout/footer.tsx)

Footer with links and information.

#### [NEW] [cart-drawer.tsx](file:///d:/Projects/e-commerce/apps/web/components/layout/cart-drawer.tsx)

Shopping cart sidebar using `Sheet` component with cart items and checkout button.

---

### Phase 2: Product Components

#### [NEW] [product-card.tsx](file:///d:/Projects/e-commerce/apps/web/components/product/product-card.tsx)

Product card component using:

- `Card` for container
- `Badge` for sale/new tags
- `Button` for quick add to cart
- `Skeleton` for loading state

#### [NEW] [product-gallery.tsx](file:///d:/Projects/e-commerce/apps/web/components/product/product-gallery.tsx)

Product image gallery using `Carousel` component.

#### [NEW] [product-filters.tsx](file:///d:/Projects/e-commerce/apps/web/components/product/product-filters.tsx)

Filter sidebar using:

- `Accordion` for filter groups
- `Checkbox` for multi-select
- `Select` for dropdowns
- `Sheet` for mobile filters

#### [NEW] [add-to-cart-button.tsx](file:///d:/Projects/e-commerce/apps/web/components/product/add-to-cart-button.tsx)

Add to cart button with loading state and toast notification.

#### [NEW] [quantity-selector.tsx](file:///d:/Projects/e-commerce/apps/web/components/product/quantity-selector.tsx)

Quantity input with increment/decrement buttons.

---

### Phase 3: Core Pages

#### [MODIFY] [page.tsx](<file:///d:/Projects/e-commerce/apps/web/app/(shop)/page.tsx>)

Home page featuring:

- Hero section with `Carousel`
- Featured products grid
- Category cards
- Special offers

#### [NEW] [products/page.tsx](<file:///d:/Projects/e-commerce/apps/web/app/(shop)/products/page.tsx>)

Products listing page with:

- Product grid
- Filters sidebar
- Sort dropdown (`Select`)
- Pagination

#### [NEW] [products/[id]/page.tsx](<file:///d:/Projects/e-commerce/apps/web/app/(shop)/products/[id]/page.tsx>)

Product detail page with:

- Product gallery (`Carousel`)
- Product info
- Add to cart section
- Product details (`Tabs`)
- Related products

#### [NEW] [cart/page.tsx](<file:///d:/Projects/e-commerce/apps/web/app/(shop)/cart/page.tsx>)

Shopping cart page with:

- Cart items table (`Table`)
- Quantity controls
- Remove items
- Cart summary
- Checkout button

#### [NEW] [checkout/page.tsx](<file:///d:/Projects/e-commerce/apps/web/app/(shop)/checkout/page.tsx>)

Checkout page with:

- Shipping form (`Input`, `Select`)
- Order summary
- Payment section
- Place order button

---

### Phase 4: State Management

#### [NEW] [cart-store.ts](file:///d:/Projects/e-commerce/apps/web/lib/cart-store.ts)

Cart state management using React Context or Zustand:

- Add to cart
- Update quantity
- Remove from cart
- Clear cart
- Calculate totals
- Persist to localStorage

---

### Phase 5: Mock Data

#### [NEW] [mock-data.ts](file:///d:/Projects/e-commerce/apps/web/lib/mock-data.ts)

Mock product data for development:

- 20-30 sample products
- Multiple categories
- Various price ranges
- Product images (can use placeholder images)

---

## Component Usage Examples

### Product Card Example

```tsx
<Card className="group overflow-hidden">
  <div className="relative aspect-square overflow-hidden">
    <Image src={product.images[0]} alt={product.name} fill />
    {product.originalPrice && (
      <Badge className="absolute top-2 right-2">Sale</Badge>
    )}
  </div>
  <CardHeader>
    <CardTitle className="line-clamp-1">{product.name}</CardTitle>
    <CardDescription className="line-clamp-2">
      {product.description}
    </CardDescription>
  </CardHeader>
  <CardContent>
    <div className="flex items-center justify-between">
      <div>
        <span className="text-2xl font-bold">${product.price}</span>
        {product.originalPrice && (
          <span className="ml-2 text-sm line-through text-muted-foreground">
            ${product.originalPrice}
          </span>
        )}
      </div>
      <Button size="icon">
        <ShoppingCart className="h-4 w-4" />
      </Button>
    </div>
  </CardContent>
</Card>
```

### Cart Drawer Example

```tsx
<Sheet open={isOpen} onOpenChange={setIsOpen}>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Shopping Cart</SheetTitle>
      <SheetDescription>{cartItems.length} items in your cart</SheetDescription>
    </SheetHeader>
    <div className="flex-1 overflow-auto py-4">
      {cartItems.map((item) => (
        <CartItem key={item.product.id} item={item} />
      ))}
    </div>
    <SheetFooter>
      <div className="w-full space-y-4">
        <div className="flex justify-between text-lg font-bold">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <Button className="w-full" size="lg">
          Checkout
        </Button>
      </div>
    </SheetFooter>
  </SheetContent>
</Sheet>
```

---

## Development Approach

### Phase 1: Foundation (Day 1)

1. Create folder structure
2. Set up types and mock data
3. Build header and footer
4. Create shop layout

### Phase 2: Product Display (Day 2)

1. Build product card component
2. Create home page with product grid
3. Build products listing page
4. Add product filters

### Phase 3: Product Details (Day 3)

1. Create product detail page
2. Build product gallery
3. Add product tabs
4. Implement add to cart

### Phase 4: Shopping Cart (Day 4)

1. Set up cart state management
2. Build cart drawer
3. Create cart page
4. Add cart functionality

### Phase 5: Checkout (Day 5)

1. Build checkout page
2. Create checkout form
3. Add order summary
4. Implement order placement

### Phase 6: User Features (Day 6)

1. Create auth pages
2. Build user profile
3. Add order history
4. Implement account features

### Phase 7: Polish (Day 7)

1. Add loading states with skeletons
2. Implement toast notifications
3. Add error handling
4. Responsive design refinement
5. Dark mode testing

---

## Verification Plan

### Manual Testing

1. Navigate through all pages
2. Test add to cart flow
3. Test checkout process
4. Verify responsive design
5. Test dark mode
6. Check accessibility

### Automated Tests

- Component unit tests (future)
- E2E tests with Playwright (future)

---

## Next Steps

1. **Review this plan** - Confirm approach and priorities
2. **Start with Phase 1** - Foundation and layout
3. **Create mock data** - Sample products for development
4. **Build incrementally** - One feature at a time
5. **Test continuously** - Verify each component works

---

> [!IMPORTANT]
> This plan uses **mock data only**. For production, you'll need to:
>
> - Set up a database (PostgreSQL, MongoDB, etc.)
> - Create API routes or GraphQL endpoints
> - Implement real authentication
> - Add payment processing (Stripe, PayPal, etc.)
> - Deploy to production environment
