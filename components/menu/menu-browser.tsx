'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Coffee, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/menu/product-card';
import { categories, products } from '@/lib/data';
import { useLanguage } from '@/components/language-provider';
import { getCategoryText, getProductText } from '@/lib/translations';

const PRODUCTS_PER_PAGE = 8;

export function MenuBrowser() {
  const [activeSlug, setActiveSlug] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_PAGE);
  const { language, t } = useLanguage();

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCat =
        activeSlug === 'all' || p.categoryId === activeSlug;
      const normalizedQuery = query.trim().toLocaleLowerCase();
      const localizedProduct = getProductText(p, language);
      const matchesQuery =
        !normalizedQuery ||
        [p.name, p.description, localizedProduct.name, localizedProduct.description]
          .some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
      return matchesCat && matchesQuery;
    });
  }, [activeSlug, language, query]);

  const tabs = [
    { id: 'all', name: t('all') },
    ...categories.map((category) => ({
      ...category,
      name: getCategoryText(
        language,
        category.id,
        category.name,
        category.nameAr,
      ),
    })),
  ];
  const limitAllProducts = activeSlug === 'all' && !query.trim();
  const visibleProducts = limitAllProducts
    ? filtered.slice(0, visibleCount)
    : filtered;
  const canShowMore = limitAllProducts && visibleCount < filtered.length;
  const canShowLess = limitAllProducts && visibleCount > PRODUCTS_PER_PAGE;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {tabs.map((c) => (
            <Button
              key={c.id}
              variant={activeSlug === c.id ? 'default' : 'outline'}
              size="sm"
              className="rounded-full"
              onClick={() => {
                setActiveSlug(c.id);
                setVisibleCount(PRODUCTS_PER_PAGE);
              }}
            >
              {c.name}
            </Button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search
            className={
              'pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground ' +
              (language === 'ar' ? 'right-3' : 'left-3')
            }
          />
          <Input
            placeholder={t('searchDrinks')}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PRODUCTS_PER_PAGE);
            }}
            className={language === 'ar' ? 'pr-9' : 'pl-9'}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-20 text-center text-muted-foreground">
          <Coffee className="h-10 w-10" />
          <p>{t('noDrinks')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {visibleProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {canShowMore || canShowLess ? (
        <div className="flex justify-center gap-3">
          {canShowMore ? (
            <Button
              variant="outline"
              className="rounded-full px-6"
              onClick={() =>
                setVisibleCount((count) =>
                  Math.min(count + PRODUCTS_PER_PAGE, filtered.length)
                )
              }
            >
              {t('showMore')}
              <ChevronDown
                className={
                  (language === 'ar' ? 'mr-2' : 'ml-2') + ' h-4 w-4'
                }
              />
            </Button>
          ) : null}
          {canShowLess ? (
            <Button
              variant="ghost"
              className="rounded-full px-6"
              onClick={() => setVisibleCount(PRODUCTS_PER_PAGE)}
            >
              {t('showLess')}
              <ChevronUp
                className={
                  (language === 'ar' ? 'mr-2' : 'ml-2') + ' h-4 w-4'
                }
              />
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
