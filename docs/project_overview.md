# E-Commerce Project Overview

## Project Structure

This is a **Turborepo monorepo** setup for an e-commerce application with the following architecture:

### 📁 Repository Layout

```
e-commerce/
├── apps/
│   ├── web/          # Main Next.js e-commerce application
│   └── docs/         # Documentation site
├── packages/
│   ├── ui/           # Shared UI component library
│   ├── eslint-config/    # Shared ESLint configuration
│   └── typescript-config/ # Shared TypeScript configuration
└── turbo.json        # Turborepo configuration
```

---

## 🎯 Main Application: `apps/web`

### Technology Stack

- **Framework**: Next.js 16.0.1 (App Router)
- **React**: 19.2.0
- **TypeScript**: 5.9.2
- **Styling**: Tailwind CSS 3.4.17
- **Package Manager**: Yarn 4.6.0 (Berry)
- **Build Tool**: Turborepo 2.6.1

### Key Features

- **Server Components** by default (Next.js App Router)
- **Dark Mode** support configured
- **Custom Fonts**: Geist Sans & Geist Mono
- **Shared UI Components** from `@repo/ui` package

### Current Pages

- **Home Page** ([page.tsx](file:///d:/Projects/e-commerce/apps/web/app/page.tsx))
  - Default Turborepo starter page
  - Demonstrates theme switching with light/dark images
  - Includes a sample button from the UI library

### Configuration Files

| File                                                                             | Purpose                                         |
| -------------------------------------------------------------------------------- | ----------------------------------------------- |
| [next.config.js](file:///d:/Projects/e-commerce/apps/web/next.config.js)         | Next.js configuration                           |
| [tailwind.config.ts](file:///d:/Projects/e-commerce/apps/web/tailwind.config.ts) | Tailwind CSS config (extends UI package preset) |
| [tsconfig.json](file:///d:/Projects/e-commerce/apps/web/tsconfig.json)           | TypeScript configuration                        |
| [eslint.config.js](file:///d:/Projects/e-commerce/apps/web/eslint.config.js)     | ESLint configuration                            |

---

## 📦 Shared Packages

### `@repo/ui` - Component Library

**Location**: `packages/ui/`

**Purpose**: Shared React components used across all apps

**Current Components**:

- `button.tsx` - Button component built with Radix UI and class-variance-authority

**Dependencies**:

- `@radix-ui/react-slot` - Composable component primitives
- `class-variance-authority` - CSS variant management
- `clsx` & `tailwind-merge` - Utility class management
- `lucide-react` - Icon library

**Exports**:

```json
{
  "./*": "./src/*.tsx",
  "./globals.css": "./src/globals.css"
}
```

### `@repo/eslint-config`

Shared ESLint configuration for consistent code quality across the monorepo.

### `@repo/typescript-config`

Shared TypeScript configuration for consistent type checking.

---

## 🚀 Available Scripts

### Root Level Commands

```bash
# Development
yarn dev              # Start all apps in dev mode
yarn dev --filter=web # Start only the web app

# Build
yarn build            # Build all apps and packages
yarn build --filter=web # Build only the web app

# Code Quality
yarn lint             # Run ESLint on all packages
yarn format           # Format code with Prettier
yarn check-types      # Type check all packages
```

### Web App Specific

```bash
cd apps/web

yarn dev              # Start dev server on port 3000
yarn build            # Build for production
yarn start            # Start production server
yarn lint             # Lint the web app
yarn check-types      # Type check the web app
```

---

## 🏗️ Turborepo Configuration

The monorepo uses Turborepo for:

- **Task Orchestration**: Parallel execution of builds, lints, and type checks
- **Caching**: Smart caching of build outputs
- **Dependency Management**: Automatic task dependency resolution

**Task Pipeline** ([turbo.json](file:///d:/Projects/e-commerce/turbo.json)):

```json
{
  "build": {
    "dependsOn": ["^build"],
    "outputs": [".next/**", "!.next/cache/**"]
  },
  "lint": {
    "dependsOn": ["^lint"]
  },
  "check-types": {
    "dependsOn": ["^check-types"]
  },
  "dev": {
    "cache": false,
    "persistent": true
  }
}
```

---

## 🎨 Styling System

### Tailwind CSS

- **Dark Mode**: Class-based (`darkMode: ["class"]`)
- **Content Paths**: Configured to scan both app and UI package
- **Preset**: Extends UI package's Tailwind configuration

### Global Styles

- [apps/web/app/globals.css](file:///d:/Projects/e-commerce/apps/web/app/globals.css) - App-specific global styles
- [packages/ui/src/globals.css](file:///d:/Projects/e-commerce/packages/ui/src/globals.css) - Shared global styles

---

## 📝 Current State

### ✅ What's Set Up

- Monorepo structure with Turborepo
- Next.js 16 with App Router
- TypeScript configuration
- Tailwind CSS with dark mode
- Shared UI component library
- ESLint and Prettier
- Custom fonts (Geist)

### 🚧 What Needs Development

This appears to be a **starter template** that needs to be customized for e-commerce:

- [ ] Product catalog pages
- [ ] Shopping cart functionality
- [ ] User authentication
- [ ] Checkout process
- [ ] Payment integration
- [ ] Product search and filtering
- [ ] User account management
- [ ] Order history
- [ ] Admin dashboard
- [ ] Database integration
- [ ] API routes
- [ ] State management (if needed)

---

## 🔗 Related Conversations

Based on your conversation history, you've been working on authentication features in other projects. This e-commerce project could benefit from similar implementations:

- Sign-in/Sign-up pages
- Protected routes
- Auth state management
- User profile settings

---

## 💡 Next Steps Recommendations

1. **Define E-Commerce Requirements**

   - What products will you sell?
   - What features are priority?
   - What payment providers?

2. **Set Up Backend**

   - Choose database (PostgreSQL, MongoDB, etc.)
   - Set up API routes or GraphQL
   - Consider using Prisma or similar ORM

3. **Implement Core Features**

   - Product listing and details
   - Shopping cart
   - User authentication
   - Checkout flow

4. **Add E-Commerce Components to UI Library**
   - ProductCard
   - CartItem
   - CheckoutForm
   - etc.

---

## 📚 Useful Resources

- [Turborepo Documentation](https://turborepo.com/docs)
- [Next.js 16 Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Components](https://www.radix-ui.com/)
