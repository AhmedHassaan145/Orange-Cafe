'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { formatPrice, type Product } from '@/lib/types';
import { ProductDetailDialog } from '@/components/menu/product-detail-dialog';
import { categories } from '@/lib/data';
import { useLanguage } from '@/components/language-provider';
import { getCategoryText, getProductText } from '@/lib/translations';

export function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const { language, t } = useLanguage();
  const localizedProduct = getProductText(product, language);
  const category = categories.find((c) => c.id === product.categoryId);
  const categoryName = category
    ? getCategoryText(language, category.id, category.name, category.nameAr)
    : undefined;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          'group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ' +
          (language === 'ar' ? 'text-right' : 'text-left')
        }
        aria-label={t('viewProduct').replace('{name}', localizedProduct.name)}
      >
        <div className="relative aspect-square overflow-hidden bg-[#f4eddd]">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.image}
              alt={localizedProduct.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:group-hover:scale-100"
            />
          ) : null}
          {categoryName ? (
            <Badge
              variant="secondary"
              className={
                'absolute top-3 bg-background/90 backdrop-blur ' +
                (language === 'ar' ? 'right-3' : 'left-3')
              }
            >
              {categoryName}
            </Badge>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-5">
          <h3 className="font-display text-base font-semibold leading-tight sm:text-lg">
            {localizedProduct.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs text-muted-foreground sm:mt-1.5 sm:text-sm">
            {localizedProduct.description}
          </p>

          <div className="mt-3 flex items-center justify-between sm:mt-4">
            <span className="font-display text-lg font-semibold text-primary sm:text-xl">
              {formatPrice(product.price, language)}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-primary sm:hidden">
              {t('details')}
            </span>
            <span className="hidden text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-primary sm:inline">
              {t('viewDetails')}
            </span>
          </div>
        </div>
      </button>

      <ProductDetailDialog
        product={product}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}
