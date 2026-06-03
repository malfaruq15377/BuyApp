# 📖 Project Index - Food Order App

Panduan navigasi file dan struktur untuk Food Order Application.

## 🗂️ File & Folder Penting

### Root Files

| File | Tujuan |
|------|--------|
| `package.json` | Project dependencies & scripts |
| `tsconfig.json` | TypeScript configuration with path aliases |
| `app.json` | Expo app configuration |
| `ARCHITECTURE.md` | Dokumentasi arsitektur detail |
| `QUICK_START.md` | Panduan cepat setup & run |

---

## 📁 Folder Structure Detail

### `src/app/` - Routing (Expo Router)

```
app/
├── _layout.tsx           # Root layout (TanStack Query provider)
└── (tabs)/
    ├── _layout.tsx       # Bottom navigation setup
    ├── index.tsx         # Home tab
    ├── cart.tsx          # Cart tab  
    ├── history.tsx       # History tab
    └── profile.tsx       # Profile tab
```

**Penjelasan:**
- Menggunakan Expo Router untuk file-based routing
- Bottom navigation dengan 4 tabs
- TanStack Query provider di root layout
- Each tab screen imports module screen

---

### `src/modules/` - Feature Modules

#### 🍕 **Food Module** (`modules/food/`)

```
food/
├── api/
│   └── productApi.ts        # CRUD API calls
├── hooks/
│   └── useProducts.ts       # TanStack Query hooks
├── components/
│   └── ProductCard.tsx      # Product card UI
├── screens/
│   └── FoodListScreen.tsx   # Food list screen
├── services/
│   └── productService.ts    # Price formatting, sorting
├── utils/
├── constants/
└── types/
    └── index.ts             # Product types
```

**Key Files:**
- `productApi.ts` - Fetch, create, update, delete products
- `useProducts.ts` - `useProducts()`, `useCreateProduct()`, dll
- `ProductCard.tsx` - Reusable card component
- `FoodListScreen.tsx` - Home screen dengan search

---

#### 🛒 **Cart Module** (`modules/cart/`)

```
cart/
├── components/
│   └── CartItem.tsx         # Single cart item UI
├── screens/
│   └── CartScreen.tsx       # Full cart screen
├── types/
│   └── index.ts             # CartItem type
└── (empty folders: api, hooks, services, utils, constants)
```

**Key Files:**
- `CartScreen.tsx` - Tampil cart items, total, checkout
- `CartItem.tsx` - Individual item dengan qty controls
- **State Management:** Menggunakan `useCartStore` dari `store/cartStore.ts`

---

#### 📋 **History Module** (`modules/history/`)

```
history/
├── components/
│   └── OrderItem.tsx        # Order card UI
├── screens/
│   └── HistoryScreen.tsx    # Order history screen
├── types/
│   └── index.ts             # Order interface
└── (empty folders)
```

**Key Files:**
- `HistoryScreen.tsx` - Load orders dari AsyncStorage
- `OrderItem.tsx` - Order card dengan detail modal
- Data disimpan di AsyncStorage saat checkout

---

#### 👤 **Profile Module** (`modules/profile/`)

```
profile/
├── screens/
│   └── ProfileScreen.tsx    # User profile & settings
├── types/
│   └── index.ts             # UserProfile interface
└── (empty folders)
```

**Key Files:**
- `ProfileScreen.tsx` - Edit profile, settings, logout
- Data disimpan di AsyncStorage

---

### `src/config/` - Global Configuration

```
config/
├── axios.ts         # Axios instance, interceptors
├── queryClient.ts   # TanStack Query config
└── api.ts          # API endpoints constants
```

**Penjelasan:**
- `axios.ts` - HTTP client dengan base URL `https://dummyjson.com`
- `queryClient.ts` - Query caching strategy (5min stale, 10min cache)
- `api.ts` - Centralized endpoint definitions

---

### `src/store/` - State Management

```
store/
└── cartStore.ts     # Zustand cart store
```

**Penjelasan:**
- Global cart state management
- Methods: `addItem()`, `removeItem()`, `updateQuantity()`, `clearCart()`
- Selectors: `getTotalPrice()`, `getTotalItems()`

---

### `src/components/` - Global Components

```
components/
├── LoadingSpinner.tsx       # Loading indicator
├── ErrorMessage.tsx         # Error display
├── Button.tsx              # Custom button
├── animated-icon.tsx       # Existing splash screen
├── app-tabs.tsx            # Existing tab component
└── (other existing components)
```

**Reusable Components:**
- Gunakan `<LoadingSpinner />` untuk loading state
- Gunakan `<ErrorMessage />` untuk error handling

---

### `src/types/` - Global Types

```
types/
└── api.ts           # Global API types
```

**Interfaces:**
- `Product` - Product interface
- `CreateProductPayload` - POST payload
- `PaginatedResponse<T>` - API response format
- `CartItem` - Cart item (extends Product + quantity)

---

### `src/utils/` - Global Utilities

Folder untuk helper functions yang dipakai di multiple modules.

---

## 🔄 Data Flow Diagram

```
API Request
    ↓
└─ modules/{feature}/api/       (API calls)
    ↓
└─ modules/{feature}/hooks/     (TanStack Query hooks)
    ↓
└─ modules/{feature}/screens/   (Screen component)
    ↓
└─ modules/{feature}/components/ (UI components)
    ↓
Display UI
```

---

## 📂 File Navigation Guide

### Untuk Fetch Data Products

1. `src/modules/food/api/productApi.ts` - API call
2. `src/modules/food/hooks/useProducts.ts` - React hook
3. `src/modules/food/screens/FoodListScreen.tsx` - Use hook

### Untuk Add to Cart

1. `src/store/cartStore.ts` - Global state
2. `src/modules/food/components/ProductCard.tsx` - Trigger action
3. `src/modules/cart/screens/CartScreen.tsx` - Display items

### Untuk Save Order

1. `src/store/cartStore.ts` - clearCart action
2. AsyncStorage (via HistoryScreen component)
3. `src/modules/history/screens/HistoryScreen.tsx` - Display history

### Untuk Edit Profile

1. `src/modules/profile/screens/ProfileScreen.tsx` - Edit form
2. AsyncStorage - Save data
3. AsyncStorage - Load data on mount

---

## 🎯 Quick File References

| Kebutuhan | File |
|-----------|------|
| Add new API endpoint | `src/config/api.ts` |
| Create new hook | `src/modules/{feature}/hooks/` |
| Create new component | `src/modules/{feature}/components/` |
| Add new screen | `src/modules/{feature}/screens/` |
| Add routing | `src/app/(tabs)/_layout.tsx` |
| Global state | `src/store/cartStore.ts` |
| Business logic | `src/modules/{feature}/services/` |
| Format/helpers | `src/modules/{feature}/utils/` |
| Colors/strings | `src/modules/{feature}/constants/` |

---

## 🔑 Key Patterns

### Pattern 1: Create Data Fetching Hook

```typescript
// 1. Create API function
// modules/food/api/productApi.ts
export const productApi = {
  getAll: () => apiClient.get('/products')
}

// 2. Create hook
// modules/food/hooks/useProducts.ts
export const useProducts = () => 
  useQuery({
    queryKey: ['products'],
    queryFn: () => productApi.getAll()
  })

// 3. Use in component
const { data, isLoading } = useProducts();
```

### Pattern 2: Create Module

```
modules/new-feature/
├── api/newFeatureApi.ts
├── hooks/useNewFeature.ts
├── components/
├── screens/
├── services/
├── types/index.ts
└── utils/
```

### Pattern 3: Global State with Zustand

```typescript
import { create } from 'zustand';

export const useNewStore = create((set) => ({
  items: [],
  addItem: (item) => set(state => ({ 
    items: [...state.items, item] 
  }))
}))

// Use it
const addItem = useNewStore(state => state.addItem);
```

---

## 📍 Common Tasks

### Find where component is used
```bash
grep -r "ComponentName" src/
```

### Find API endpoints
```
src/config/api.ts
```

### Find business logic
```
src/modules/{feature}/services/
```

### Find types/interfaces
```
src/modules/{feature}/types/ atau
src/types/
```

### Find styling/constants
```
src/modules/{feature}/constants/
```

---

## 🚀 File Creation Checklist

Ketika membuat module baru, buat files ini:

- [ ] `api/featureApi.ts` - API calls
- [ ] `hooks/useFeature.ts` - React Query hooks
- [ ] `types/index.ts` - TypeScript types
- [ ] `components/FeatureComponent.tsx` - UI
- [ ] `screens/FeatureScreen.tsx` - Full screen
- [ ] `services/featureService.ts` - Business logic
- [ ] `utils/helpers.ts` - Helper functions
- [ ] `constants/index.ts` - Constants
- [ ] Route di `app/(tabs)/_layout.tsx`

---

## 📚 Documentation Files

| File | Isi |
|------|-----|
| `README.md` | Project overview |
| `ARCHITECTURE.md` | Detailed architecture & best practices |
| `QUICK_START.md` | Setup cepat & usage examples |
| `INDEX.md` | File navigation guide (ini) |

---

## 💡 Navigation Tips

1. **Import with Alias**: Selalu gunakan `@/` path
   ```typescript
   import { useProducts } from '@/modules/food/hooks/useProducts';
   ```

2. **Follow Module Structure**: Setiap module punya pattern yang sama

3. **Centralized Config**: Semua config di folder `config/`

4. **Reusable Components**: Global components di folder `components/`

5. **Type Safety**: Selalu define types di folder `types/`

---

**Last Updated:** June 2, 2026  
**Framework:** Expo v56 + React Native + TypeScript  
**Architecture:** Modular Feature-Based
