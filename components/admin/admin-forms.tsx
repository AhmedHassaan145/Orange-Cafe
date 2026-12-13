'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Branch } from '@/lib/data';
import type { Category, Product } from '@/lib/types';

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-sm font-medium">
      <span>{label}</span>
      {children}
    </label>
  );
}

function FormActions({
  cancelLabel,
  saveLabel,
  savingLabel,
  saving,
  onCancel,
}: {
  cancelLabel: string;
  saveLabel: string;
  savingLabel: string;
  saving: boolean;
  onCancel: () => void;
}) {
  return (
    <div className="flex justify-end gap-2 border-t border-border pt-4">
      <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
        {cancelLabel}
      </Button>
      <Button type="submit" disabled={saving}>
        {saving ? savingLabel : saveLabel}
      </Button>
    </div>
  );
}

export function ProductForm({
  initial,
  categories,
  priceOnly,
  saving,
  labels,
  onSave,
  onCancel,
}: {
  initial: Product;
  categories: Category[];
  priceOnly: boolean;
  saving: boolean;
  labels: Record<string, string>;
  onSave: (value: Product) => void;
  onCancel: () => void;
}) {
  const [value, setValue] = useState(initial);
  function set<K extends keyof Product>(key: K, next: Product[K]) {
    setValue((current) => ({ ...current, [key]: next }));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(value);
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {priceOnly ? (
        <Field label={labels.price}>
          <Input
            type="number"
            min="0"
            step="0.01"
            required
            value={value.price}
            onChange={(event) => set('price', Number(event.target.value))}
          />
        </Field>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={labels.id}>
            <Input
              value={value.id}
              onChange={(event) => set('id', event.target.value)}
              disabled={initial.id !== ''}
              required
            />
          </Field>
          <Field label={labels.category}>
            <select
              value={value.categoryId}
              onChange={(event) => set('categoryId', event.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
              required
            >
              <option value="" disabled>
                {labels.chooseCategory}
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label={labels.name}>
            <Input
              value={value.name}
              onChange={(event) => set('name', event.target.value)}
              required
            />
          </Field>
          <Field label={labels.nameAr}>
            <Input
              value={value.nameAr ?? ''}
              onChange={(event) => set('nameAr', event.target.value)}
              dir="rtl"
            />
          </Field>
          <Field label={labels.price}>
            <Input
              type="number"
              min="0"
              step="0.01"
              value={value.price}
              onChange={(event) => set('price', Number(event.target.value))}
              required
            />
          </Field>
          <Field label={labels.image}>
            <Input
              value={value.image}
              onChange={(event) => set('image', event.target.value)}
              placeholder="/category/image.webp"
              required
            />
          </Field>
          <Field label={labels.description}>
            <textarea
              value={value.description}
              onChange={(event) => set('description', event.target.value)}
              className="min-h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              required
            />
          </Field>
          <Field label={labels.descriptionAr}>
            <textarea
              value={value.descriptionAr ?? ''}
              onChange={(event) => set('descriptionAr', event.target.value)}
              className="min-h-24 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              dir="rtl"
            />
          </Field>
          <Field label={labels.calories}>
            <Input
              type="number"
              min="0"
              value={value.calories ?? ''}
              onChange={(event) =>
                set(
                  'calories',
                  event.target.value === '' ? undefined : Number(event.target.value),
                )
              }
            />
          </Field>
          <Field label={labels.prepTime}>
            <Input
              type="number"
              min="0"
              value={value.prepTime ?? ''}
              onChange={(event) =>
                set(
                  'prepTime',
                  event.target.value === '' ? undefined : Number(event.target.value),
                )
              }
            />
          </Field>
          <Field label={labels.details}>
            <textarea
              value={value.details ?? ''}
              onChange={(event) => set('details', event.target.value)}
              className="min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </Field>
          <Field label={labels.detailsAr}>
            <textarea
              value={value.detailsAr ?? ''}
              onChange={(event) => set('detailsAr', event.target.value)}
              className="min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              dir="rtl"
            />
          </Field>
        </div>
      )}
      <FormActions
        cancelLabel={labels.cancel}
        saveLabel={labels.save}
        savingLabel={labels.saving}
        saving={saving}
        onCancel={onCancel}
      />
    </form>
  );
}

export function CategoryForm({
  initial,
  saving,
  labels,
  onSave,
  onCancel,
}: {
  initial: Category;
  saving: boolean;
  labels: Record<string, string>;
  onSave: (value: Category) => void;
  onCancel: () => void;
}) {
  const [value, setValue] = useState(initial);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(value);
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={labels.id}>
          <Input
            value={value.id}
            onChange={(event) =>
              setValue((current) => ({ ...current, id: event.target.value }))
            }
            disabled={initial.id !== ''}
            required
          />
        </Field>
        <Field label={labels.name}>
          <Input
            value={value.name}
            onChange={(event) =>
              setValue((current) => ({ ...current, name: event.target.value }))
            }
            required
          />
        </Field>
        <Field label={labels.nameAr}>
          <Input
            value={value.nameAr ?? ''}
            onChange={(event) =>
              setValue((current) => ({ ...current, nameAr: event.target.value }))
            }
            dir="rtl"
          />
        </Field>
      </div>
      <FormActions
        cancelLabel={labels.cancel}
        saveLabel={labels.save}
        savingLabel={labels.saving}
        saving={saving}
        onCancel={onCancel}
      />
    </form>
  );
}

const branchTextFields: Array<keyof Branch> = [
  'city',
  'cityAr',
  'name',
  'nameAr',
  'address',
  'addressAr',
  'phone',
  'phoneAr',
  'hours',
  'hoursAr',
  'mapEmbedUrl',
];

export function BranchForm({
  initial,
  saving,
  labels,
  onSave,
  onCancel,
}: {
  initial: Branch;
  saving: boolean;
  labels: Record<string, string>;
  onSave: (value: Branch) => void;
  onCancel: () => void;
}) {
  const [value, setValue] = useState(initial);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(value);
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={labels.id}>
          <Input
            value={value.id}
            onChange={(event) =>
              setValue((current) => ({ ...current, id: event.target.value }))
            }
            disabled={initial.id !== ''}
            required
          />
        </Field>
        {branchTextFields.map((key) => (
          <Field key={key} label={labels[key]}>
            {key === 'address' || key === 'addressAr' || key === 'mapEmbedUrl' ? (
              <textarea
                value={value[key] ?? ''}
                onChange={(event) =>
                  setValue((current) => ({
                    ...current,
                    [key]: event.target.value,
                  }))
                }
                className="min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                dir={key.endsWith('Ar') ? 'rtl' : undefined}
              />
            ) : (
              <Input
                value={value[key] ?? ''}
                onChange={(event) =>
                  setValue((current) => ({
                    ...current,
                    [key]: event.target.value,
                  }))
                }
                dir={key.endsWith('Ar') ? 'rtl' : undefined}
                required={key === 'city' || key === 'name'}
              />
            )}
          </Field>
        ))}
      </div>
      <FormActions
        cancelLabel={labels.cancel}
        saveLabel={labels.save}
        savingLabel={labels.saving}
        saving={saving}
        onCancel={onCancel}
      />
    </form>
  );
}
