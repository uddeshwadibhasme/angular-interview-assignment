# Performance Optimizations

## 1. Lazy Loading

Before:
All modules loaded initially.

After:
Admin and Shop routes lazy loaded.

Benefit:
Reduced initial bundle size.

---

## 2. Route-level Standalone Components

Before:
NgModules.

After:
Standalone Components.

Benefit:
Smaller bundles.

---

## 3. Angular Signals

Before:
Manual subscriptions.

After:
Signals and computed values.

Benefit:
Reduced unnecessary change detection.

---

## 4. Skeleton Loaders

Before:
Blank screen during loading.

After:
Skeleton UI.

Benefit:
Improved perceived performance.

---

## 5. Pagination

Before:
Rendering all products.

After:
Paginated rendering.

Benefit:
Reduced DOM load.