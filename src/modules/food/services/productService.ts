import { Product } from '@/types/api';

export const foodService = {
  // Format harga rupiah
  formatPrice: (price: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  },

  // Get rating stars
  getStarRating: (rating: number): string => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '½';
    return stars;
  },

  // Filter products by keyword
  filterProducts: (products: Product[], keyword: string): Product[] => {
    if (!keyword) return products;
    return products.filter((product) =>
      product.title.toLowerCase().includes(keyword.toLowerCase())
    );
  },

  // Sort products
  sortProducts: (
    products: Product[],
    sortBy: 'price-asc' | 'price-desc' | 'rating'
  ): Product[] => {
    switch (sortBy) {
      case 'price-asc':
        return [...products].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...products].sort((a, b) => b.price - a.price);
      case 'rating':
        return [...products].sort((a, b) => b.rating - a.rating);
      default:
        return products;
    }
  },
};
