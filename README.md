# Next.js Streaming Demo 🚀

A comprehensive demonstration of Next.js streaming capabilities, showcasing both **page-level streaming** with `loading.tsx` and **component-level streaming** with React Suspense.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Streaming Implementations](#streaming-implementations)
- [Branch Structure](#branch-structure)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Performance Benefits](#performance-benefits)

## 🌟 Overview

This project demonstrates two different streaming approaches in Next.js 15:

1. **Page-Level Streaming** (Main Branch) - Uses `loading.tsx` files for route-level loading states
2. **Component-Level Streaming** (streaming-with-suspense Branch) - Uses React Suspense for granular streaming control

## ✨ Features

- 🎯 **Page-Level Streaming** with Next.js `loading.tsx`
- ⚡ **Component-Level Streaming** with React Suspense
- 🎨 **Tailwind CSS** for styling
- 🧩 **Radix UI Components** for accessible UI elements
- 📱 **Responsive Design** with mobile-first approach
- 🔄 **Skeleton Loading States** for better UX
- 🎭 **Emoji Grid Display** with simulated async data fetching

## 🛠️ Tech Stack

- **Framework**: Next.js 15.4.5
- **Runtime**: React 19.1.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI
- **Icons**: Lucide React & React Icons
- **Package Manager**: pnpm

## 📁 Project Structure

```
next-streaming/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   └── emoji/
│   │       ├── page.tsx        # Emoji grid page
│   │       └── loading.tsx     # Page-level loading UI
│   ├── components/
│   │   ├── emoji-card.tsx      # Individual emoji card
│   │   └── ui/                 # Reusable UI components
│   └── lib/
│       ├── getIcon.ts          # Emoji data & API simulation
│       └── utils.ts            # Utility functions
├── public/                     # Static assets
└── package.json               # Dependencies & scripts
```

## 🌊 Streaming Implementations

### 1. Page-Level Streaming (Main Branch)

Uses Next.js built-in `loading.tsx` file for route-level streaming:

```typescript
// src/app/emoji/loading.tsx
export default function EmojiPageLoader() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 9 }, (_, i) => (
        <Card key={i}>
          <Skeleton className="size-20 mx-auto" />
          <Skeleton className="h-4 w-3/4 mx-auto" />
        </Card>
      ))}
    </div>
  );
}
```

**How it works**:

- Next.js automatically shows `loading.tsx` while the page component is loading
- The entire page streams as a single unit
- Simple implementation with built-in routing integration

### 2. Component-Level Streaming (streaming-with-suspense Branch)

Uses React Suspense for granular control over individual components:

```typescript
// Example implementation (streaming-with-suspense branch)
import { Suspense } from "react";

export default function EmojiPage() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 9 }, (_, i) => (
        <Suspense key={i} fallback={<EmojiCardSkeleton />}>
          <EmojiCard index={i} />
        </Suspense>
      ))}
    </div>
  );
}
```

**How it works**:

- Each component can stream independently
- More granular loading states
- Components appear as they finish loading
- Better perceived performance for users

## 🌿 Branch Structure

### `main` Branch

- **Focus**: Page-level streaming with `loading.tsx`
- **Implementation**: Route-based loading states
- **Use Case**: Simple page transitions and full-page loading

### `streaming-with-suspense` Branch

- **Focus**: Component-level streaming with React Suspense
- **Implementation**: Individual component streaming
- **Use Case**: Progressive content loading and complex UIs

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd next-streaming
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Run the development server**

   ```bash
   pnpm dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Exploring Different Implementations

1. **Page-Level Streaming** (Current: main branch)

   ```bash
   git checkout main
   pnpm dev
   ```

   Navigate to `/emoji` to see page-level streaming in action.

2. **Component-Level Streaming**
   ```bash
   git checkout streaming-with-suspense
   pnpm dev
   ```
   Navigate to `/emoji` to see component-level streaming with Suspense.

## 📊 API Reference

### Data Fetching Function

```typescript
// src/lib/getIcon.ts
export interface EmojiData {
  name: string;
  icon: string;
}

async function generateEmojiData(
  emoji: EmojiData,
  delay: number
): Promise<EmojiData>

const getEmoji = async (): Promise<Promise<EmojiData>[]>
```

**Parameters**:

- `emoji`: EmojiData object containing name and icon
- `delay`: Maximum random delay in milliseconds (default: 3000ms)

**Returns**: Array of promises that resolve to EmojiData objects

## ⚡ Performance Benefits

### Page-Level Streaming Benefits:

- ✅ Immediate loading feedback
- ✅ Simple implementation
- ✅ Built-in Next.js integration
- ✅ SEO-friendly

### Component-Level Streaming Benefits:

- ✅ Progressive content loading
- ✅ Better perceived performance
- ✅ Granular loading control
- ✅ Improved user engagement
- ✅ Reduced time to interactive

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js team for excellent streaming capabilities
- Radix UI for accessible components
- Tailwind CSS for utility-first styling

---

**Happy Streaming! 🌊**
