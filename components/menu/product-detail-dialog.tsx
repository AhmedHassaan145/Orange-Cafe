'use client';

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Flame, Clock, Coffee, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatPrice, type Product } from '@/lib/types';
import { categories } from '@/lib/data';
import { useLanguage } from '@/components/language-provider';
import { getCategoryText, getProductText } from '@/lib/translations';

export function ProductDetailDialog({
  product,
  open,
  onOpenChange,
}: {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { language, t } = useLanguage();
  if (!product) return null;
  const localizedProduct = getProductText(product, language);
  const category = categories.find((c) => c.id === product.categoryId);
  const categoryName = category
    ? getCategoryText(language, category.id, category.name, category.nameAr)
    : undefined;
  const numberFormatter =
    language === 'ar' ? new Intl.NumberFormat('ar-EG') : undefined;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed left-[50%] top-[50%] z-50 max-h-[92vh] w-full max-w-lg translate-x-[-50%] translate-y-[-50%] overflow-y-auto rounded-2xl border border-border bg-card p-0 shadow-xl duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:max-w-lg"
        >
          <DialogPrimitive.Title className="sr-only">
            {localizedProduct.name}
          </DialogPrimitive.Title>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl bg-[#f4eddd] sm:aspect-[16/10]">
            {product.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.image}
                alt={localizedProduct.name}
                className="h-full w-full object-contain"
              />
            ) : null}
            <DialogPrimitive.Close
              aria-label={t('close')}
              className={
                'absolute top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm backdrop-blur transition-all hover:scale-105 hover:bg-background focus:outline-none focus:ring-2 focus:ring-ring ' +
                (language === 'ar' ? 'left-3' : 'right-3')
              }
            >
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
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

          <div className="flex flex-col gap-5 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                {localizedProduct.name}
              </h2>
              <span className="shrink-0 font-display text-2xl font-semibold text-primary">
                {formatPrice(product.price, language)}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {localizedProduct.description}
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Flame className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {t('calories')}
                  </p>
                  <p className="text-sm font-medium">
                    {product.calories
                      ? `${numberFormatter?.format(product.calories) ?? product.calories} kcal`
                      : '—'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {t('prepTime')}
                  </p>
                  <p className="text-sm font-medium">
                    {product.prepTime
                      ? `${numberFormatter?.format(product.prepTime) ?? product.prepTime} ${t('minutes')}`
                      : '—'}
                  </p>
                </div>
              </div>
            </div>

            {product.details ? (
              <div className="rounded-xl border border-border bg-background p-4">
                <div className="flex items-center gap-2">
                  <Coffee className="h-4 w-4 text-primary" />
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {t('moreDetails')}
                  </p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground">
                  {localizedProduct.details}
                </p>
              </div>
            ) : null}

            <DialogPrimitive.Close asChild>
              <button
                type="button"
                className="mt-1 inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {t('close')}
              </button>
            </DialogPrimitive.Close>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
