# ⚡ Quick Start Guide - Food Order App

Panduan cepat untuk memulai dan running aplikasi Food Order dengan arsitektur modular.

## 🚀 Langkah-Langkah Cepat

### 1. Install Dependencies

```bash
cd c:\Users\lkppe\Belajar EXPO\TugasApp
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

### 4. Pilih Platform

Tekan di terminal:
- `a` → Android Emulator
- `i` → iOS Simulator
- `w` → Web Browser
- `r` → Reload

---

## 📱 Fitur Utama yang Bisa Langsung Dicoba

### ✅ Home Tab
- Lihat daftar produk makanan dari DummyJSON API
- Cari produk dengan keyword
- Lihat harga, rating, dan gambar

### 🛒 Cart Tab
- Tambah produk ke keranjang
- Update jumlah item
- Lihat total harga
- Checkout pesanan

### 📋 History Tab
- Lihat riwayat pesanan
- Detail pesanan (status, harga, item)
- Disimpan di local storage

### 👤 Profile Tab
- Edit profil pribadi
- Pengaturan notifikasi
- Info aplikasi

---

## 🏗️ Struktur Folder Utama

```
src/
├── app/              ← Routing (Expo Router)
├── modules/          ← Feature modules (food, cart, history, profile)
├── config/           ← Konfigurasi (axios, queryClient, api endpoints)
├── store/            ← Global state (cart dengan Zustand)
├── types/            ← TypeScript types
├── components/       ← Global reusable components
└── constants/        ← Global constants
```

---

## 🔧 Tech Stack

| Teknologi | Versi | Tujuan |
|-----------|-------|--------|
| Expo | v56 | Framework React Native |
| React Native | 0.85.3 | Cross-platform mobile |
| TypeScript | 6.0.3 | Type safety |
| Expo Router | 56.2.8 | File-based routing |
| TanStack Query | 5.28.0 | Data fetching & caching |
| Axios | 1.6.2 | HTTP client |
| Zustand | 4.4.1 | State management |
| AsyncStorage | 1.23.1 | Local storage |

---

## 🎯 API yang Digunakan

**Base URL:** `https://dummyjson.com`

### Endpoints

```
GET    /products           ← Get semua produk
GET    /products/{id}      ← Get produk by ID
POST   /products/add       ← Create produk baru
PUT    /products/{id}      ← Update produk
DELETE /products/{id}      ← Delete produk
```

---

## 📝 Contoh Penggunaan Quick

### Ambil Data Products

```typescript
import { useProducts } from '@/modules/food/hooks/useProducts';

function MyComponent() {
  const { data, isLoading, error } = useProducts();
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Gagal load" />;
  
  return (
    <FlatList
      data={data?.products || []}
      renderItem={({ item }) => <ProductCard product={item} />}
    />
  );
}
```

### Tambah ke Cart

```typescript
import { useCartStore } from '@/store/cartStore';

function AddToCartButton({ product }) {
  const addItem = useCartStore((state) => state.addItem);
  
  return (
    <Button
      onPress={() => addItem(product, 1)}
      title="+ Keranjang"
    />
  );
}
```

### Lihat Cart Items

```typescript
import { useCartStore } from '@/store/cartStore';

function CartSummary() {
  const { items, getTotalPrice } = useCartStore();
  const total = getTotalPrice();
  
  return (
    <View>
      <Text>{items.length} item</Text>
      <Text>Total: Rp {total.toLocaleString('id-ID')}</Text>
    </View>
  );
}
```

---

## 🎨 Warna & Styling

Aplikasi menggunakan color scheme:

```typescript
Primary:   #FF6B6B (Red)      ← Button, accent
Success:   #2E7D32 (Green)    ← Price, success
Secondary: #2196F3 (Blue)     ← Info, status
Text:      #333 (Dark gray)   ← Main text
Light:     #f5f5f5            ← Background
Border:    #e0e0e0            ← Dividers
```

---

## 🗂️ File Structure Cheatsheet

### Menambah Produk

```typescript
// 1. API (modules/food/api/productApi.ts)
export const productApi = {
  createProduct: (payload) => 
    apiClient.post('/products/add', payload)
}

// 2. Hook (modules/food/hooks/useProducts.ts)
export const useCreateProduct = () => 
  useMutation({ mutationFn: productApi.createProduct })

// 3. Component (modules/food/components/AddProductForm.tsx)
const { mutate } = useCreateProduct();
mutate({ title: "Nasi Goreng", price: 25000 })
```

### Pattern: Feature Module

Setiap fitur baru ikuti struktur ini:

```
modules/new-feature/
├── api/
│   └── newFeatureApi.ts      # API calls
├── hooks/
│   └── useNewFeature.ts      # TanStack Query hooks
├── components/
│   └── FeatureComponent.tsx  # Reusable UI components
├── screens/
│   └── FeatureScreen.tsx     # Full screen
├── services/
│   └── featureService.ts     # Business logic
├── types/
│   └── index.ts              # TypeScript types
└── utils/
    └── helpers.ts            # Helper functions
```

---

## ⚙️ Configuration Files

### `config/axios.ts`
- Setup HTTP client dengan base URL DummyJSON
- Interceptor untuk request/response
- Timeout configuration

### `config/queryClient.ts`
- Setup TanStack Query dengan caching strategy
- Stale time: 5 menit
- Cache time: 10 menit

### `config/api.ts`
- Centralized API endpoints
- Type-safe endpoint definitions

### `store/cartStore.ts`
- Global cart state dengan Zustand
- Add, remove, update cart items
- Calculate total price & items

---

## 🐛 Troubleshooting

### Error: "Cannot find module '@/..'"

**Solusi:** Update `tsconfig.json` path aliases (sudah di-setup)

### Produk tidak tampil

**Solusi:** 
1. Cek internet connection
2. Check DummyJSON API status
3. Clear cache: `npm start -- --clear`

### Cart data hilang saat refresh

**Solusi:**
1. Cart state disimpan di Zustand memory (volatile)
2. Untuk persist, tambah ke AsyncStorage
3. History disimpan di AsyncStorage (checked di HistoryScreen.tsx)

---

## 📚 Dokumentasi Lengkap

Baca file **ARCHITECTURE.md** untuk dokumentasi lengkap mengenai:
- Module structure yang detail
- Best practices
- Penjelasan setiap dependency
- Cara menambah fitur baru

---

## 🎓 Learning Path

### Untuk Pemula

1. Baca QUICK_START.md (ini)
2. Jalankan `npm start` dan explore
3. Lihat struktur folder `src/modules/food`
4. Edit component sederhana (ProductCard.tsx)

### Untuk Developer

1. Baca ARCHITECTURE.md
2. Understand data flow (API → Hook → Component)
3. Buat module baru (misal: wishlist)
4. Implement custom business logic

### Untuk Senior/Tech Lead

1. Review arsitektur pattern
2. Customize untuk kebutuhan spesifik
3. Setup CI/CD pipeline
4. Performance optimization

---

## 💡 Tips & Tricks

### Hot Reload
Tekan `r` di terminal untuk reload
Tekan `R` untuk hard reload

### Debug di React Native Debugger
Tekan `d` di terminal untuk membuka debugger

### Check API Response
Lihat network tab di React Native Debugger
URL: `http://localhost:19000`

### Local Storage Data
Gunakan AsyncStorage untuk persisten data:
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Save
await AsyncStorage.setItem('key', JSON.stringify(data));

// Load
const data = await AsyncStorage.getItem('key');
```

---

## 🚀 Next Steps

- ✅ Run aplikasi dan test semua fitur
- ✅ Edit produk via API
- ✅ Tambahkan produk baru
- ✅ Test checkout flow
- ✅ Explore history & profile

**Selamat coding!** 🎉

---

**File ini dibuat untuk memandu setup cepat aplikasi Food Order.**
**Untuk detail lebih lanjut, baca ARCHITECTURE.md**
