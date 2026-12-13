'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, LogOut, Plus, RefreshCw, Search, Store } from 'lucide-react';
import { AdminRole } from '@/lib/admin-types';
import type { Branch } from '@/lib/data';
import type { CatalogOperation } from '@/lib/admin-data';
import { useLanguage } from '@/components/language-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  BranchForm,
  CategoryForm,
  ProductForm,
} from '@/components/admin/admin-forms';
import { formatPrice, type Category, type Product } from '@/lib/types';
import { getCategoryText, getProductText, type Language } from '@/lib/translations';

type CatalogResponse = {
  categories?: Category[];
  products: Product[];
  branches?: Branch[];
  sha: string;
};

type EditorTarget =
  | { entity: 'product'; mode: 'create' | 'edit'; value: Product }
  | { entity: 'category'; mode: 'create' | 'edit'; value: Category }
  | { entity: 'branch'; mode: 'create' | 'edit'; value: Branch };

type DeploymentState = {
  commitSha: string;
  commitUrl?: string;
  state: 'waiting' | 'in_progress' | 'successful' | 'failed' | 'unavailable';
  message: string;
  deploymentUrl?: string;
  inspectorUrl?: string;
};

const adminText: Record<Language, Record<string, string>> = {
  en: {
    title: 'Menu administration',
    overview: 'Overview',
    products: 'Products',
    categories: 'Categories',
    branches: 'Branches',
    owner: 'Owner',
    priceEditor: 'Price Editor',
    signOut: 'Sign out',
    backToSite: 'View public menu',
    loading: 'Loading catalog…',
    loadFailed: 'Could not load catalog.',
    reload: 'Reload',
    totalProducts: 'Products',
    totalCategories: 'Categories',
    totalBranches: 'Branches',
    search: 'Search products',
    addProduct: 'Add product',
    addCategory: 'Add category',
    addBranch: 'Add branch',
    edit: 'Edit',
    editPrice: 'Edit price',
    delete: 'Delete',
    noResults: 'No matching products.',
    save: 'Save',
    saving: 'Saving…',
    cancel: 'Cancel',
    id: 'ID',
    category: 'Category',
    chooseCategory: 'Choose a category',
    name: 'Name',
    nameAr: 'Arabic name',
    description: 'Description',
    descriptionAr: 'Arabic description',
    price: 'Price (EGP)',
    image: 'Image path in public/',
    calories: 'Calories',
    prepTime: 'Preparation time (minutes)',
    details: 'Details',
    detailsAr: 'Arabic details',
    city: 'City',
    cityAr: 'Arabic city',
    address: 'Address',
    addressAr: 'Arabic address',
    phone: 'Phone',
    phoneAr: 'Arabic phone',
    hours: 'Hours',
    hoursAr: 'Arabic hours',
    mapEmbedUrl: 'Google Maps embed URL',
    newProduct: 'New product',
    editProduct: 'Edit product',
    newCategory: 'New category',
    editCategory: 'Edit category',
    newBranch: 'New branch',
    editBranch: 'Edit branch',
    deleteConfirm: 'Delete this item? This cannot be undone.',
    saved: 'Saved to GitHub. Waiting for the Vercel deployment…',
    duplicateSaved: 'This save was already committed. Checking deployment status…',
    unchanged: 'No changes were needed.',
    deploymentInProgress: 'Vercel is building the production deployment.',
    deploymentSuccessful: 'Deployment succeeded. The public menu now has these changes.',
    deploymentFailed: 'Changes are saved to GitHub, but the Vercel deployment failed.',
    deploymentUnavailable: 'Changes are saved to GitHub. Deployment status could not be verified.',
    inspectDeployment: 'Inspect deployment',
    commit: 'View GitHub commit',
    forbidden: 'Your account cannot perform this action.',
  },
  ar: {
    title: 'إدارة القائمة',
    overview: 'نظرة عامة',
    products: 'المنتجات',
    categories: 'التصنيفات',
    branches: 'الفروع',
    owner: 'المالك',
    priceEditor: 'محرر الأسعار',
    signOut: 'تسجيل الخروج',
    backToSite: 'عرض القائمة العامة',
    loading: 'جارٍ تحميل القائمة…',
    loadFailed: 'تعذّر تحميل القائمة.',
    reload: 'إعادة التحميل',
    totalProducts: 'المنتجات',
    totalCategories: 'التصنيفات',
    totalBranches: 'الفروع',
    search: 'ابحث عن منتج',
    addProduct: 'إضافة منتج',
    addCategory: 'إضافة تصنيف',
    addBranch: 'إضافة فرع',
    edit: 'تعديل',
    editPrice: 'تعديل السعر',
    delete: 'حذف',
    noResults: 'لا توجد منتجات مطابقة.',
    save: 'حفظ',
    saving: 'جارٍ الحفظ…',
    cancel: 'إلغاء',
    id: 'المعرّف',
    category: 'التصنيف',
    chooseCategory: 'اختر تصنيفًا',
    name: 'الاسم',
    nameAr: 'الاسم بالعربية',
    description: 'الوصف',
    descriptionAr: 'الوصف بالعربية',
    price: 'السعر (جنيه)',
    image: 'مسار الصورة في public/',
    calories: 'السعرات الحرارية',
    prepTime: 'وقت التحضير (دقائق)',
    details: 'تفاصيل',
    detailsAr: 'التفاصيل بالعربية',
    city: 'المدينة',
    cityAr: 'المدينة بالعربية',
    address: 'العنوان',
    addressAr: 'العنوان بالعربية',
    phone: 'الهاتف',
    phoneAr: 'الهاتف بالعربية',
    hours: 'ساعات العمل',
    hoursAr: 'ساعات العمل بالعربية',
    mapEmbedUrl: 'رابط خريطة Google',
    newProduct: 'منتج جديد',
    editProduct: 'تعديل المنتج',
    newCategory: 'تصنيف جديد',
    editCategory: 'تعديل التصنيف',
    newBranch: 'فرع جديد',
    editBranch: 'تعديل الفرع',
    deleteConfirm: 'هل تريد حذف هذا العنصر؟ لا يمكن التراجع عن ذلك.',
    saved: 'تم الحفظ في GitHub. جارٍ انتظار نشر Vercel…',
    duplicateSaved: 'تم حفظ هذا الطلب مسبقًا. جارٍ التحقق من النشر…',
    unchanged: 'لا توجد تغييرات للحفظ.',
    deploymentInProgress: 'يجري Vercel بناء نسخة الإنتاج.',
    deploymentSuccessful: 'نجح النشر. أصبحت التغييرات متاحة في القائمة العامة.',
    deploymentFailed: 'حُفظت التغييرات في GitHub، لكن فشل نشر Vercel.',
    deploymentUnavailable: 'حُفظت التغييرات في GitHub. تعذّر التحقق من حالة النشر.',
    inspectDeployment: 'فحص النشر',
    commit: 'عرض تعديل GitHub',
    forbidden: 'لا يملك حسابك صلاحية تنفيذ هذا الإجراء.',
  },
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function newRequestId() {
  if (typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${crypto.getRandomValues(new Uint32Array(2)).join('-')}`;
}

function emptyProduct(categoryId: string): Product {
  return {
    id: '',
    categoryId,
    name: '',
    description: '',
    price: 0,
    image: '',
  };
}

function emptyBranch(): Branch {
  return {
    id: '',
    city: '',
    name: '',
  };
}

function ErrorNotice({ children }: { children: string }) {
  return (
    <p
      role="alert"
      className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
    >
      {children}
    </p>
  );
}

export function AdminDashboard({
  role,
  email,
}: {
  role: AdminRole;
  email: string;
}) {
  const { language } = useLanguage();
  const router = useRouter();
  const labels = adminText[language];
  const isOwner = role === 'owner';
  const [catalog, setCatalog] = useState<CatalogResponse | null>(null);
  const [revision, setRevision] = useState('');
  const [tab, setTab] = useState<'overview' | 'products' | 'categories' | 'branches'>(
    isOwner ? 'overview' : 'products',
  );
  const [search, setSearch] = useState('');
  const [editor, setEditor] = useState<EditorTarget | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [deployment, setDeployment] = useState<DeploymentState | null>(null);

  const loadCatalog = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/catalog', {
        cache: 'no-store',
      });
      const body: unknown = await response.json();
      if (response.status === 401) {
        router.replace('/admin/login');
        return;
      }
      if (!response.ok) {
        throw new Error(
          isRecord(body) && typeof body.error === 'string'
            ? body.error
            : labels.loadFailed,
        );
      }
      if (
        !isRecord(body) ||
        typeof body.sha !== 'string' ||
        !Array.isArray(body.products)
      ) {
        throw new Error(labels.loadFailed);
      }
      setCatalog(body as unknown as CatalogResponse);
      setRevision(body.sha);
    } catch (loadError) {
      setError(
        loadError instanceof Error ? loadError.message : labels.loadFailed,
      );
    } finally {
      setLoading(false);
    }
  }, [labels.loadFailed, router]);

  useEffect(() => {
    // The catalog request updates state only after its asynchronous response.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadCatalog();
  }, [loadCatalog]);

  const refreshCatalog = useCallback(() => {
    setLoading(true);
    setError('');
    void loadCatalog();
  }, [loadCatalog]);

  const deploymentSha = deployment?.commitSha;
  const deploymentStatus = deployment?.state;

  useEffect(() => {
    if (
      !deploymentSha ||
      (deploymentStatus !== 'waiting' &&
        deploymentStatus !== 'in_progress')
    ) {
      return;
    }
    const currentSha = deploymentSha;

    let active = true;
    let timeout: ReturnType<typeof setTimeout>;
    let checks = 0;
    async function checkStatus() {
      if (!active) {
        return;
      }
      checks += 1;
      try {
        const response = await fetch(
          `/api/admin/deployment?sha=${encodeURIComponent(currentSha)}`,
          { cache: 'no-store' },
        );
        const body: unknown = await response.json();
        if (!response.ok || !isRecord(body) || typeof body.status !== 'string') {
          throw new Error('Deployment status request failed.');
        }
        const status = body.status;
        const nextState: DeploymentState['state'] =
          status === 'successful' ||
          status === 'failed' ||
          status === 'unavailable'
            ? status
            : 'in_progress';
        const message =
          typeof body.message === 'string'
            ? body.message
            : labels.deploymentInProgress;
        setDeployment((current) =>
          current !== null && current.commitSha === currentSha
            ? {
                ...current,
                state: nextState,
                message,
                deploymentUrl:
                  typeof body.url === 'string' ? body.url : current.deploymentUrl,
                inspectorUrl:
                  typeof body.inspectorUrl === 'string'
                    ? body.inspectorUrl
                    : current.inspectorUrl,
              }
            : current,
        );
        if (nextState === 'in_progress' && checks < 36 && active) {
          timeout = setTimeout(checkStatus, 5000);
        } else if (nextState === 'in_progress') {
          setDeployment((current) =>
            current !== null && current.commitSha === currentSha
              ? {
                  ...current,
                  state: 'unavailable',
                  message: labels.deploymentUnavailable,
                }
              : current,
          );
        }
      } catch {
        if (active) {
          setDeployment((current) =>
            current !== null && current.commitSha === currentSha
              ? {
                  ...current,
                  state: 'unavailable',
                  message: labels.deploymentUnavailable,
                }
              : current,
          );
        }
      }
    }

    void checkStatus();
    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [deploymentSha, deploymentStatus, labels]);

  const filteredProducts = useMemo(() => {
    const products = catalog?.products ?? [];
    const needle = search.trim().toLocaleLowerCase();
    if (!needle) {
      return products;
    }
    return products.filter((product) => {
      const localized = getProductText(product, language);
      return [product.name, product.description, localized.name, localized.description]
        .some((value) => value.toLocaleLowerCase().includes(needle));
    });
  }, [catalog?.products, language, search]);

  async function saveOperation(operation: CatalogOperation) {
    if (saving || !revision) {
      return;
    }
    setSaving(true);
    setError('');
    setNotice('');
    setDeployment(null);
    try {
      const response = await fetch('/api/admin/catalog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          expectedSha: revision,
          requestId: newRequestId(),
          operation,
        }),
      });
      const body: unknown = await response.json();
      if (!response.ok) {
        throw new Error(
          isRecord(body) && typeof body.error === 'string'
            ? body.error
            : 'The update was not saved.',
        );
      }
      if (
        !isRecord(body) ||
        typeof body.sha !== 'string' ||
        !Array.isArray(body.products) ||
        typeof body.status !== 'string'
      ) {
        throw new Error('GitHub returned an unexpected save response.');
      }

      setRevision(body.sha);
      setCatalog((current) => ({
        categories:
          Array.isArray(body.categories)
            ? (body.categories as Category[])
            : current?.categories,
        products: body.products as Product[],
        branches:
          Array.isArray(body.branches)
            ? (body.branches as Branch[])
            : current?.branches,
        sha: body.sha as string,
      }));
      setEditor(null);

      if (body.status === 'unchanged') {
        setNotice(labels.unchanged);
      } else if (typeof body.commitSha === 'string') {
        setDeployment({
          commitSha: body.commitSha,
          commitUrl:
            typeof body.commitUrl === 'string' ? body.commitUrl : undefined,
          state: 'waiting',
          message:
            body.status === 'duplicate' ? labels.duplicateSaved : labels.saved,
        });
      } else {
        setNotice(labels.saved);
      }
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : 'The update was not saved. Please try again.',
      );
    } finally {
      setSaving(false);
    }
  }

  function deleteItem(entity: 'product' | 'category' | 'branch', id: string) {
    if (!window.confirm(labels.deleteConfirm)) {
      return;
    }
    void saveOperation({ entity, action: 'delete', id } as CatalogOperation);
  }

  const tabs = isOwner
    ? (['overview', 'products', 'categories', 'branches'] as const)
    : (['products'] as const);

  return (
    <main
      className="min-h-screen bg-secondary/20 px-3 py-5 sm:px-6 sm:py-8"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Store className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-xl font-semibold sm:text-2xl">
                {labels.title}
              </h1>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {email} · {isOwner ? labels.owner : labels.priceEditor}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href="/">
                <ArrowLeft className="me-2 h-4 w-4" />
                {labels.backToSite}
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => void signOut({ callbackUrl: '/admin/login' })}
            >
              <LogOut className="me-2 h-4 w-4" />
              {labels.signOut}
            </Button>
          </div>
        </header>

        <nav className="mb-5 flex flex-wrap gap-2" aria-label={labels.title}>
          {tabs.map((item) => (
            <Button
              key={item}
              type="button"
              variant={tab === item ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTab(item)}
            >
              {labels[item]}
            </Button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="ms-auto"
            onClick={refreshCatalog}
            disabled={loading || saving}
          >
            <RefreshCw className="me-2 h-4 w-4" />
            {labels.reload}
          </Button>
        </nav>

        {error ? (
          <div className="mb-4 space-y-3">
            <ErrorNotice>{error}</ErrorNotice>
            {error.includes('changed in GitHub') ? (
              <Button variant="outline" size="sm" onClick={refreshCatalog}>
                {labels.reload}
              </Button>
            ) : null}
          </div>
        ) : null}
        {notice ? (
          <p role="status" className="mb-4 rounded-xl border border-primary/20 bg-primary/5 p-3 text-sm">
            {notice}
          </p>
        ) : null}
        {deployment ? (
          <section
            role="status"
            className={
              'mb-5 rounded-xl border p-4 ' +
              (deployment.state === 'failed'
                ? 'border-destructive/30 bg-destructive/10'
                : deployment.state === 'successful'
                  ? 'border-green-600/30 bg-green-600/10'
                  : 'border-border bg-card')
            }
          >
            <p className="font-semibold">{deployment.message}</p>
            <div className="mt-2 flex flex-wrap gap-4 text-sm">
              {deployment.commitUrl ? (
                <a
                  href={deployment.commitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline"
                >
                  {labels.commit}
                </a>
              ) : null}
              {deployment.inspectorUrl ? (
                <a
                  href={deployment.inspectorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline"
                >
                  {labels.inspectDeployment}
                </a>
              ) : deployment.state === 'failed' ? (
                <a
                  href="https://vercel.com/dashboard/deployments"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline"
                >
                  {labels.inspectDeployment}
                </a>
              ) : null}
              {deployment.deploymentUrl &&
              deployment.state === 'successful' ? (
                <a
                  href={deployment.deploymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline"
                >
                  {deployment.deploymentUrl}
                </a>
              ) : null}
            </div>
          </section>
        ) : null}

        {loading ? (
          <div className="rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
            {labels.loading}
          </div>
        ) : catalog ? (
          <>
            {tab === 'overview' && isOwner ? (
              <section className="grid gap-4 sm:grid-cols-3">
                {[
                  [labels.totalProducts, catalog.products.length],
                  [labels.totalCategories, catalog.categories?.length ?? 0],
                  [labels.totalBranches, catalog.branches?.length ?? 0],
                ].map(([label, count]) => (
                  <article
                    key={label}
                    className="rounded-2xl border border-border bg-card p-6 shadow-sm"
                  >
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <p className="mt-2 font-display text-4xl font-semibold text-primary">
                      {count}
                    </p>
                  </article>
                ))}
              </section>
            ) : null}

            {tab === 'products' ? (
              <section className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative w-full sm:max-w-sm">
                    <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder={labels.search}
                      className="ps-9"
                    />
                  </div>
                  {isOwner ? (
                    <Button
                      onClick={() =>
                        setEditor({
                          entity: 'product',
                          mode: 'create',
                          value: emptyProduct(catalog.categories?.[0]?.id ?? ''),
                        })
                      }
                    >
                      <Plus className="me-2 h-4 w-4" />
                      {labels.addProduct}
                    </Button>
                  ) : null}
                </div>
                {filteredProducts.length === 0 ? (
                  <div className="rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">
                    {labels.noResults}
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredProducts.map((product) => {
                      const localized = getProductText(product, language);
                      const category = catalog.categories?.find(
                        (item) => item.id === product.categoryId,
                      );
                      return (
                        <article
                          key={product.id}
                          className="flex gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4"
                        >
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={product.image}
                              alt={localized.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h2 className="truncate font-semibold">
                              {localized.name}
                            </h2>
                            <p className="truncate text-xs text-muted-foreground">
                              {category
                                ? getCategoryText(
                                    language,
                                    category.id,
                                    category.name,
                                    category.nameAr,
                                  )
                                : product.categoryId}
                            </p>
                            <p className="mt-1 font-display text-lg font-semibold text-primary">
                              {formatPrice(product.price, language)}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={saving}
                                onClick={() =>
                                  setEditor({
                                    entity: 'product',
                                    mode: 'edit',
                                    value: product,
                                  })
                                }
                              >
                                {isOwner ? labels.edit : labels.editPrice}
                              </Button>
                              {isOwner ? (
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  disabled={saving}
                                  onClick={() =>
                                    deleteItem('product', product.id)
                                  }
                                >
                                  {labels.delete}
                                </Button>
                              ) : null}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            ) : null}

            {tab === 'categories' && isOwner ? (
              <section className="space-y-4">
                <div className="flex justify-end">
                  <Button
                    onClick={() =>
                      setEditor({
                        entity: 'category',
                        mode: 'create',
                        value: { id: '', name: '' },
                      })
                    }
                  >
                    <Plus className="me-2 h-4 w-4" />
                    {labels.addCategory}
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {(catalog.categories ?? []).map((category) => (
                    <article
                      key={category.id}
                      className="rounded-2xl border border-border bg-card p-4 shadow-sm"
                    >
                      <p className="font-semibold">{category.name}</p>
                      {category.nameAr ? (
                        <p className="mt-1 text-sm text-muted-foreground" dir="rtl">
                          {category.nameAr}
                        </p>
                      ) : null}
                      <p className="mt-1 text-xs text-muted-foreground">
                        {category.id}
                      </p>
                      <div className="mt-4 flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={saving}
                          onClick={() =>
                            setEditor({
                              entity: 'category',
                              mode: 'edit',
                              value: category,
                            })
                          }
                        >
                          {labels.edit}
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          disabled={saving}
                          onClick={() => deleteItem('category', category.id)}
                        >
                          {labels.delete}
                        </Button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}

            {tab === 'branches' && isOwner ? (
              <section className="space-y-4">
                <div className="flex justify-end">
                  <Button
                    onClick={() =>
                      setEditor({
                        entity: 'branch',
                        mode: 'create',
                        value: emptyBranch(),
                      })
                    }
                  >
                    <Plus className="me-2 h-4 w-4" />
                    {labels.addBranch}
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(catalog.branches ?? []).map((branch) => (
                    <article
                      key={branch.id}
                      className="rounded-2xl border border-border bg-card p-4 shadow-sm"
                    >
                      <p className="font-semibold">{branch.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {branch.city}
                      </p>
                      <p className="mt-2 text-sm">{branch.address}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {branch.id}
                      </p>
                      <div className="mt-4 flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={saving}
                          onClick={() =>
                            setEditor({
                              entity: 'branch',
                              mode: 'edit',
                              value: branch,
                            })
                          }
                        >
                          {labels.edit}
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          disabled={saving}
                          onClick={() => deleteItem('branch', branch.id)}
                        >
                          {labels.delete}
                        </Button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}
          </>
        ) : (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <ErrorNotice>{error || labels.loadFailed}</ErrorNotice>
            <Button className="mt-4" variant="outline" onClick={refreshCatalog}>
              {labels.reload}
            </Button>
          </div>
        )}
      </div>

      {editor ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-6"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving) {
              setEditor(null);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-editor-title"
            className="my-auto max-h-[95vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-card p-4 shadow-xl sm:p-6"
          >
            <h2 id="admin-editor-title" className="mb-5 font-display text-2xl font-semibold">
              {editor.entity === 'product'
                ? editor.mode === 'create'
                  ? labels.newProduct
                  : labels.editProduct
                : editor.entity === 'category'
                  ? editor.mode === 'create'
                    ? labels.newCategory
                    : labels.editCategory
                  : editor.mode === 'create'
                    ? labels.newBranch
                    : labels.editBranch}
            </h2>
            {editor.entity === 'product' ? (
              <ProductForm
                initial={editor.value}
                categories={catalog?.categories ?? []}
                priceOnly={!isOwner}
                saving={saving}
                labels={labels}
                onCancel={() => setEditor(null)}
                onSave={(product) => {
                  if (editor.mode === 'create') {
                    void saveOperation({
                      entity: 'product',
                      action: 'create',
                      value: product,
                    });
                    return;
                  }
                  if (!isOwner) {
                    void saveOperation({
                      entity: 'product',
                      action: 'update',
                      id: editor.value.id,
                      changes: { price: product.price },
                    });
                    return;
                  }
                  const { id, ...changes } = product;
                  void saveOperation({
                    entity: 'product',
                    action: 'update',
                    id,
                    changes,
                  });
                }}
              />
            ) : editor.entity === 'category' ? (
              <CategoryForm
                initial={editor.value}
                saving={saving}
                labels={labels}
                onCancel={() => setEditor(null)}
                onSave={(category) => {
                  if (editor.mode === 'create') {
                    void saveOperation({
                      entity: 'category',
                      action: 'create',
                      value: category,
                    });
                    return;
                  }
                  const { id, ...changes } = category;
                  void saveOperation({
                    entity: 'category',
                    action: 'update',
                    id,
                    changes,
                  });
                }}
              />
            ) : (
              <BranchForm
                initial={editor.value}
                saving={saving}
                labels={labels}
                onCancel={() => setEditor(null)}
                onSave={(branch) => {
                  if (editor.mode === 'create') {
                    void saveOperation({
                      entity: 'branch',
                      action: 'create',
                      value: branch,
                    });
                    return;
                  }
                  const { id, ...changes } = branch;
                  void saveOperation({
                    entity: 'branch',
                    action: 'update',
                    id,
                    changes,
                  });
                }}
              />
            )}
          </section>
        </div>
      ) : null}
    </main>
  );
}
