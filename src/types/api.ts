// Global API Response Types

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface CreateProductPayload {
  title: string;
  price: number;
  description?: string;
}

export interface UpdateProductPayload extends Partial<CreateProductPayload> {
  id?: number;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface PaginatedResponse<T> {
  products: T[];
  total: number;
  skip: number;
  limit: number;
}
