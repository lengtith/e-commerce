# shadcn/ui Installation - UI Package

## ✅ Installation Complete

shadcn/ui has been successfully installed in `packages/ui` with all necessary configuration and components.

---

## 📦 Installed Components

The following shadcn/ui components are now available:

| Component  | File                                                                    | Description                                                                                               |
| ---------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **Button** | [button.tsx](file:///d:/Projects/e-commerce/packages/ui/src/button.tsx) | Versatile button with multiple variants (default, secondary, destructive, outline, ghost, link) and sizes |
| **Card**   | [card.tsx](file:///d:/Projects/e-commerce/packages/ui/src/card.tsx)     | Card container with Header, Title, Description, Content, and Footer sub-components                        |
| **Input**  | [input.tsx](file:///d:/Projects/e-commerce/packages/ui/src/input.tsx)   | Styled input field with focus states and accessibility features                                           |
| **Label**  | [label.tsx](file:///d:/Projects/e-commerce/packages/ui/src/label.tsx)   | Accessible form label using Radix UI primitives                                                           |

---

## ⚙️ Configuration

### components.json

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/globals.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/",
    "utils": "@/lib/utils",
    "ui": "@/",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}
```

### Key Settings

- **Style**: Default shadcn/ui theme
- **Base Color**: Slate
- **CSS Variables**: Enabled for theming
- **Icon Library**: Lucide React
- **Path Aliases**: `@/` maps to `src/`

---

## 🎨 Theme Configuration

### CSS Variables ([globals.css](file:///d:/Projects/e-commerce/packages/ui/src/globals.css))

The theme uses CSS variables for colors, supporting both light and dark modes:

**Light Mode Variables:**

- `--background`, `--foreground`
- `--primary`, `--secondary`, `--accent`
- `--card`, `--popover`
- `--destructive`, `--muted`
- `--border`, `--input`, `--ring`

**Dark Mode Variables:**

- All variables have dark mode equivalents in `.dark` class

### Tailwind Configuration ([tailwind.config.ts](file:///d:/Projects/e-commerce/packages/ui/tailwind.config.ts))

- Border radius utilities using CSS variables
- Color system mapped to CSS variables
- Dark mode: Class-based (`darkMode: ["class"]`)

---

## 📚 Dependencies Added

The following dependencies were automatically installed:

```json
{
  "@radix-ui/react-label": "^2.1.8",
  "@radix-ui/react-slot": "^1.2.4",
  "class-variance-authority": "^0.7.1",
  "clsx": "^2.1.1",
  "lucide-react": "^0.468.0",
  "tailwind-merge": "^2.6.0"
}
```

---

## 🚀 Usage in Apps

### Importing Components

Components can be imported in any app within the monorepo:

```tsx
import { Button } from "@repo/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@repo/ui/card";
import { Input } from "@repo/ui/input";
import { Label } from "@repo/ui/label";
```

### Example Usage

See [test-components.tsx](file:///d:/Projects/e-commerce/apps/web/app/test-components.tsx) for comprehensive examples of all components.

**Button Example:**

```tsx
<Button variant="default">Click me</Button>
<Button variant="outline" size="lg">Large Outline</Button>
```

**Card Example:**

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Content goes here</p>
  </CardContent>
</Card>
```

**Form Example:**

```tsx
<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input type="email" id="email" placeholder="Enter email" />
</div>
```

---

## 🔧 Adding More Components

To add additional shadcn/ui components:

```bash
cd packages/ui
npx shadcn@latest add [component-name]
```

### Recommended Components for E-Commerce

```bash
# Navigation
npx shadcn@latest add dropdown-menu navigation-menu

# Forms
npx shadcn@latest add form select checkbox radio-group textarea

# Feedback
npx shadcn@latest add toast alert dialog

# Display
npx shadcn@latest add badge avatar separator tabs

# E-commerce specific
npx shadcn@latest add sheet # For cart drawer
npx shadcn@latest add carousel # For product images
npx shadcn@latest add table # For order history
```

---

## 📁 File Structure

```
packages/ui/
├── src/
│   ├── button.tsx       # Button component
│   ├── card.tsx         # Card component
│   ├── input.tsx        # Input component
│   ├── label.tsx        # Label component
│   ├── globals.css      # Theme CSS variables
│   └── lib/
│       └── utils.ts     # cn() utility function
├── components.json      # shadcn/ui config
├── tailwind.config.ts   # Tailwind config
├── tsconfig.json        # TypeScript config
└── package.json         # Package dependencies
```

---

## ✨ Next Steps

1. **Add more components** as needed for your e-commerce features
2. **Customize theme** by modifying CSS variables in `globals.css`
3. **Create composite components** by combining shadcn components
4. **Build e-commerce specific components**:
   - ProductCard
   - CartItem
   - CheckoutForm
   - ProductGallery
   - PriceDisplay

---

## 🎯 Benefits

- ✅ **Accessible**: Built on Radix UI primitives
- ✅ **Customizable**: Full control over styling
- ✅ **Type-safe**: Written in TypeScript
- ✅ **Themeable**: CSS variables for easy theming
- ✅ **Shared**: Available across all apps in monorepo
- ✅ **Modern**: Uses latest React patterns
