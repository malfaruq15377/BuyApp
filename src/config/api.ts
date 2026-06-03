// API Endpoints
export const API_ENDPOINTS = {
  // Products
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (id: number) => `/products/${id}`,
  PRODUCT_ADD: '/products/add',
  PRODUCT_UPDATE: (id: number) => `/products/${id}`,
  PRODUCT_DELETE: (id: number) => `/products/${id}`,
};
