import { CartItem } from '@/store/cartStore';

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createdAt: Date;
  estimatedDelivery?: Date;
}
