# 🍕 Food Order App - Dokumentasi Arsitektur

Aplikasi pemesanan makanan modern dengan arsitektur modular dan scalable menggunakan Expo v56, React Native, dan TanStack Query.

## 📋 Daftar Isi

- [Fitur Aplikasi](#fitur-aplikasi)
- [Struktur Folder](#struktur-folder)
- [Arsitektur Modular](#arsitektur-modular)
- [Dependencies](#dependencies)
- [Setup & Installation](#setup--installation)
- [Cara Penggunaan](#cara-penggunaan)
- [API Integration](#api-integration)
- [State Management](#state-management)
- [Best Practices](#best-practices)

## ✨ Fitur Aplikasi

### 1. **Home (Food List)**
- Menampilkan daftar makanan dari API
- Pencarian produk secara real-time
- Filter dan sorting produk
- Tambah ke keranjang dengan sekali klik
- Rating dan harga untuk setiap produk

### 2. **Cart (Keranjang Belanja)**
- Melihat semua item yang dipilih
- Update quantity item
- Hapus item dari keranjang
- Lihat total harga
- Checkout pesanan

### 3. **History (Riwayat Pesanan)**
- Melihat semua pesanan yang sudah dibuat
- Detail lengkap setiap pesanan
- Status pesanan (pending, processing, completed)
- Simpan dan retrieve dari local storage

### 4. **Profile (Profil Pengguna)**
- Edit informasi pribadi
- Pengaturan notifikasi
- Hubungi customer service
- Logout

## 📁 Struktur Folder

```
src/
├── app/                          # Routing (Expo Router)
│   └── (tabs)/
│       ├── _layout.tsx           # Bottom navigation layout
│       ├── index.tsx             # Home tab
│       ├── cart.tsx              # Cart tab
│       ├── history.tsx           # History tab
│       └── profile.tsx           # Profile tab
│
├── modules/                      # Feature-based modules
│   ├── food/                     # Product listing module
│   │   ├── api/                  # API calls
│   │   │   └── productApi.ts
│   │   ├── hooks/                # TanStack Query hooks
│   │   │   └── useProducts.ts
│   │   ├── components/           # Feature-specific components
│   │   │   └── ProductCard.tsx
│   │   ├── utils/                # Helper functions
│   │   ├── constants/            # Feature constants
│   │   ├── screens/              # Feature screens
│   │   │   └── FoodListScreen.tsx
│   │   ├── services/             # Business logic
│   │   │   └── productService.ts
│   │   └── types/                # TypeScript types
│   │       └── index.ts
│   │
│   ├── cart/                     # Cart module
│   │   ├── api/
│   │   ├── hooks/
│   │   ├── components/
│   │   │   └── CartItem.tsx
│   │   ├── screens/
│   │   │   └── CartScreen.tsx
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── history/                  # Order history module
│   │   ├── api/
│   │   ├── hooks/
│   │   ├── components/
│   │   │   └── OrderItem.tsx
│   │   ├── screens/
│   │   │   └── HistoryScreen.tsx
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   │
│   └── profile/                  # User profile module
│       ├── api/
│       ├── hooks/
│       ├── components/
│       ├── screens/
│       │   └── ProfileScreen.tsx
│       ├── services/
│       ├── types/
│       └── utils/
│
├── components/                   # Global reusable components
│   ├── LoadingSpinner.tsx
│   ├── ErrorMessage.tsx
│   ├── Button.tsx
│   └── ... (existing components)
│
├── config/                       # Global configuration
│   ├── axios.ts                  # Axios instance
│   ├── queryClient.ts            # TanStack Query config
│   └── api.ts                    # API endpoints
│
├── store/                        # Global state management
│   └── cartStore.ts              # Cart state (Zustand)
│
├── services/                     # Global services
│
├── utils/                        # Global utilities
│
├── types/                        # Global TypeScript types
│   └── api.ts                    # API types
│
└── constants/                    # Global constants
```

## 🏗️ Arsitektur Modular

### Prinsip Clean Architecture

1. **Separation of Concerns**: Setiap file memiliki tanggung jawab tunggal
2. **Dependency Injection**: Dependencies injected, bukan hardcoded
3. **Testability**: Mudah untuk di-test karena decoupled
4. **Scalability**: Mudah menambah fitur baru tanpa mengubah fitur lama

### Module Structure Pattern

Setiap module (`food`, `cart`, `history`, `profile`) mengikuti struktur ini:

```
module-name/
├── api/              # Network requests (Axios)
├── hooks/            # React hooks (TanStack Query)
├── components/       # UI components
├── screens/          # Full screen components
├── services/         # Business logic
├── utils/            # Helper functions
├── constants/        # Module-specific constants
└── types/            # TypeScript interfaces
```

### Data Flow

```
API Request
    ↓
productApi.ts (api/)
    ↓
useProducts() hook (hooks/)
    ↓
FoodListScreen.tsx (screens/)
    ↓
ProductCard.tsx (components/)
    ↓
Display UI
```

## 📦 Dependencies

### Production Dependencies

```json
{
  "@expo/ui": "~56.0.15",
  "@react-native-async-storage/async-storage": "^1.23.1",
  "@tanstack/react-query": "^5.28.0",
  "axios": "^1.6.2",
  "expo": "~56.0.8",
  "expo-router": "~56.2.8",
  "react": "19.2.3",
  "react-native": "0.85.3",
  "zustand": "^4.4.1"
}
```

### Mengapa Dependency Ini?

| Package | Alasan |
|---------|--------|
| **@tanstack/react-query** | State management untuk server-side data fetching |
| **axios** | HTTP client dengan interceptor support |
| **zustand** | Lightweight state management untuk cart |
| **@react-native-async-storage/async-storage** | Local storage untuk history dan profile |
| **expo-router** | File-based routing seperti Next.js |

## 🚀 Setup & Installation

### 1. Install Dependencies

```bash
npm install
# atau
yarn install
```

### 2. Install Native Modules

```bash
expo install
```

### 3. Run Development Server

```bash
npm start
# atau
expo start
```

Pilih:
- `a` untuk Android
- `i` untuk iOS
- `w` untuk Web

## 💻 Cara Penggunaan

### 1. Menggunakan API dalam Modul

**File: `modules/food/api/productApi.ts`**
```typescript
import apiClient from '@/config/axios';
import { API_ENDPOINTS } from '@/config/api';

export const productApi = {
  getAllProducts: async () => {
    const response = await apiClient.get(API_ENDPOINTS.PRODUCTS);
    return response.data;
  },
};
```

### 2. Membuat Custom Hook dengan TanStack Query

**File: `modules/food/hooks/useProducts.ts`**
```typescript
import { useQuery } from '@tanstack/react-query';
import { productApi } from '../api/productApi';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => productApi.getAllProducts(),
  });
};
```

### 3. Menggunakan Hook di Component

**File: `modules/food/screens/FoodListScreen.tsx`**
```typescript
import { useProducts } from '../hooks/useProducts';

export const FoodListScreen: React.FC = () => {
  const { data, isLoading, error } = useProducts();
  const products = data?.products || [];

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Gagal memuat" />;

  return (
    <FlatList
      data={products}
      renderItem={({ item }) => <ProductCard product={item} />}
    />
  );
};
```

### 4. Menggunakan Zustand untuk State Management

**File: `src/store/cartStore.ts`**
```typescript
import { useCartStore } from '@/store/cartStore';

// Di component:
const addToCart = useCartStore((state) => state.addItem);
const cartItems = useCartStore((state) => state.items);

addToCart(product, 1);
```

## 🔌 API Integration

### Axios Configuration

**File: `src/config/axios.ts`**
- Base URL: `https://dummyjson.com`
- Timeout: 10 detik
- Headers default: `application/json`

### API Endpoints

**File: `src/config/api.ts`**
```typescript
export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (id: number) => `/products/${id}`,
  PRODUCT_ADD: '/products/add',
  PRODUCT_UPDATE: (id: number) => `/products/${id}`,
  PRODUCT_DELETE: (id: number) => `/products/${id}`,
};
```

### Error Handling

Interceptor sudah setup untuk handle errors global:

```typescript
apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);
```

## 🎯 State Management

### Cart State (Zustand)

```typescript
const { 
  items,              // Array of cart items
  addItem,            // Add product to cart
  removeItem,         // Remove product
  updateQuantity,     // Update quantity
  clearCart,          // Clear all items
  getTotalPrice,      // Get total price
  getTotalItems       // Get total items count
} = useCartStore();
```

### Query Cache (TanStack Query)

- **Stale Time**: 5 minutes
- **Cache Time**: 10 minutes
- **Auto Refetch**: Ketika window focus

## 📋 Best Practices

### 1. Import Path Menggunakan Alias

✅ **BENAR:**
```typescript
import { useProducts } from '@/modules/food/hooks/useProducts';
import { apiClient } from '@/config/axios';
```

❌ **SALAH:**
```typescript
import { useProducts } from '../../../modules/food/hooks/useProducts';
```

### 2. Pisahkan API Calls

✅ **BENAR:** API calls di folder `api/`
```typescript
// modules/food/api/productApi.ts
export const productApi = { ... }
```

### 3. Gunakan Custom Hooks

✅ **BENAR:** Data fetching lewat hooks
```typescript
const { data } = useProducts();
```

❌ **SALAH:** Direct fetch di component
```typescript
useEffect(() => {
  apiClient.get('/products').then(...)
}, [])
```

### 4. Type Safety

✅ **BENAR:** Selalu gunakan TypeScript
```typescript
const { data }: { data: Product[] } = useProducts();
```

### 5. Component Reusability

Gunakan component global untuk UI yang dipakai berkali-kali:
```typescript
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage';
```

## 🔄 Menambah Fitur Baru

Untuk menambahkan fitur baru (misal: `wishlist`), ikuti langkah ini:

### 1. Buat Struktur Module

```bash
mkdir -p src/modules/wishlist/{api,hooks,components,screens,services,types}
```

### 2. Buat File di Folder Masing-masing

- `api/wishlistApi.ts` - API calls
- `hooks/useWishlist.ts` - TanStack Query hooks
- `types/index.ts` - TypeScript interfaces
- `components/WishlistItem.tsx` - Components
- `screens/WishlistScreen.tsx` - Full screen
- `services/wishlistService.ts` - Business logic

### 3. Add Route di `app/(tabs)/_layout.tsx`

```typescript
<Tabs.Screen
  name="wishlist"
  options={{
    title: 'Wishlist',
    tabBarIcon: ({ color }) => (
      <TabBarIcon name="wishlist" color={color} />
    ),
  }}
/>
```

### 4. Create Tab File

```bash
touch src/app/(tabs)/wishlist.tsx
```

## 🐛 Debugging Tips

### 1. React Query DevTools

```bash
npm install @tanstack/react-query-devtools
```

### 2. Enable Flipper

Untuk debugging network requests dan state di Flipper debugger.

### 3. Console Logs

```typescript
console.log('Products:', data);
console.log('Cart Items:', useCartStore.getState().items);
```

## 📱 Platform Support

- ✅ Android (via Expo Go atau APK)
- ✅ iOS (via Expo Go atau TestFlight)
- ✅ Web (via Expo Web)

## 📞 Support & Resources

- Expo Docs: https://docs.expo.dev/versions/v56.0.0/
- React Query Docs: https://tanstack.com/query/latest
- React Native Docs: https://reactnative.dev/

---

**Made with ❤️ untuk kemudahan maintenance dan scalability**
