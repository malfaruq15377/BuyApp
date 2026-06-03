import { Product } from '@/types/api';

export type FoodProduct = Product;

export interface FoodModule {
  products: FoodProduct[];
  isLoading: boolean;
  error: string | null;
}
