import { CreateProductPayload } from '@/types/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { productApi } from '../api/productApi';

const PRODUCTS_QUERY_KEY = ['products'];
const PRODUCT_DETAIL_QUERY_KEY = (id: number) => ['product', id];

// Hook untuk fetch semua products
export const useProducts = () => {
  return useQuery({
    queryKey: PRODUCTS_QUERY_KEY,
    queryFn: () => productApi.getAllProducts(),
  });
};

// Hook untuk fetch product by ID
export const useProductById = (id: number) => {
  return useQuery({
    queryKey: PRODUCT_DETAIL_QUERY_KEY(id),
    queryFn: () => productApi.getProductById(id),
    enabled: !!id, // Hanya fetch jika id tersedia
  });
};

// Hook untuk create product
export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateProductPayload) =>
      productApi.createProduct(payload),
    onSuccess: () => {
      // Invalidate products cache setelah create sukses
      queryClient.invalidateQueries({
        queryKey: PRODUCTS_QUERY_KEY,
      });
    },
  });
};

// Hook untuk update product
export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: Partial<CreateProductPayload> }) =>
      productApi.updateProduct(id, payload),
    onSuccess: (_, variables) => {
      // Invalidate both products list dan product detail
      queryClient.invalidateQueries({
        queryKey: PRODUCTS_QUERY_KEY,
      });
      queryClient.invalidateQueries({
        queryKey: PRODUCT_DETAIL_QUERY_KEY(variables.id),
      });
    },
  });
};

// Hook untuk delete product
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => productApi.deleteProduct(id),
    onSuccess: () => {
      // Invalidate products cache setelah delete sukses
      queryClient.invalidateQueries({
        queryKey: PRODUCTS_QUERY_KEY,
      });
    },
  });
};
