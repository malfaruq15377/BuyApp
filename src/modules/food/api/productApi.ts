import { API_ENDPOINTS } from '@/config/api';
import apiClient from '@/config/axios';
import { CreateProductPayload } from '@/types/api';

export const productApi = {
  // GET - Fetch all products
  getAllProducts: async () => {
    const response = await apiClient.get(API_ENDPOINTS.PRODUCTS);
    return response.data;
  },

  // GET - Fetch product by ID
  getProductById: async (id: number) => {
    const response = await apiClient.get(API_ENDPOINTS.PRODUCT_DETAIL(id));
    return response.data;
  },

  // POST - Create new product
  createProduct: async (payload: CreateProductPayload) => {
    const response = await apiClient.post(API_ENDPOINTS.PRODUCT_ADD, payload);
    return response.data;
  },

  // PUT - Update product
  updateProduct: async (id: number, payload: Partial<CreateProductPayload>) => {
    const response = await apiClient.put(
      API_ENDPOINTS.PRODUCT_UPDATE(id),
      payload
    );
    return response.data;
  },

  // DELETE - Delete product
  deleteProduct: async (id: number) => {
    const response = await apiClient.delete(API_ENDPOINTS.PRODUCT_DELETE(id));
    return response.data;
  },
};
