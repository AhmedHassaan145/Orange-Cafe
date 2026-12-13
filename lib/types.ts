export type Category = {
  id: string;
  name: string;
  nameAr?: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  nameAr?: string;
  description: string;
  descriptionAr?: string;
  price: number;
  image: string;
  calories?: number | null;
  prepTime?: number;
  details?: string;
  detailsAr?: string;
};

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export function formatPrice(price: number, language: 'en' | 'ar' = 'en'): string {
  if (language === 'ar') {
    return `${new Intl.NumberFormat('ar-EG', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price)} ج.م`;
  }

  return `L.E ${price.toFixed(2)}`;
}
