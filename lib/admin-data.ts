import ts from 'typescript';
import type { Branch } from '@/lib/data';
import type { Category, Product } from '@/lib/types';
import type { AdminRole } from '@/lib/admin-types';

export type AdminCatalog = {
  categories: Category[];
  products: Product[];
  branches: Branch[];
};

type CatalogKey = keyof AdminCatalog;
type AdminEntity = CatalogKey extends 'products'
  ? never
  : 'category' | 'product' | 'branch';

export type CatalogOperation =
  | { entity: 'product'; action: 'create'; value: Product }
  | {
      entity: 'product';
      action: 'update';
      id: string;
      changes: Partial<Product>;
    }
  | { entity: 'product'; action: 'delete'; id: string }
  | { entity: 'category'; action: 'create'; value: Category }
  | {
      entity: 'category';
      action: 'update';
      id: string;
      changes: Partial<Category>;
    }
  | { entity: 'category'; action: 'delete'; id: string }
  | { entity: 'branch'; action: 'create'; value: Branch }
  | {
      entity: 'branch';
      action: 'update';
      id: string;
      changes: Partial<Branch>;
    }
  | { entity: 'branch'; action: 'delete'; id: string };

export class CatalogDataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CatalogDataError';
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function requireRecord(value: unknown, label: string) {
  if (!isRecord(value)) {
    throw new CatalogDataError(`${label} must be an object.`);
  }
  return value;
}

function requireString(
  record: Record<string, unknown>,
  key: string,
  label: string,
) {
  const value = record[key];
  if (typeof value !== 'string' || value.trim() === '') {
    throw new CatalogDataError(`${label}.${key} must be a non-empty string.`);
  }
  return value;
}

function optionalString(
  record: Record<string, unknown>,
  key: string,
  label: string,
) {
  const value = record[key];
  if (value !== undefined && typeof value !== 'string') {
    throw new CatalogDataError(`${label}.${key} must be a string.`);
  }
}

function optionalNumber(
  record: Record<string, unknown>,
  key: string,
  label: string,
  allowNull = false,
) {
  const value = record[key];
  if (
    value !== undefined &&
    !(allowNull && value === null) &&
    (typeof value !== 'number' || !Number.isFinite(value))
  ) {
    throw new CatalogDataError(`${label}.${key} must be a finite number.`);
  }
}

function validateId(value: string, label: string) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9 _-]{0,99}$/.test(value)) {
    throw new CatalogDataError(`${label} has an invalid ID.`);
  }
}

function validateImagePath(value: string) {
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('..')) {
    throw new CatalogDataError(
      'Product images must use a safe path starting with one slash.',
    );
  }
}

function validateCategory(value: unknown): Category {
  const record = requireRecord(value, 'Category');
  const id = requireString(record, 'id', 'Category');
  requireString(record, 'name', 'Category');
  validateId(id, 'Category');
  optionalString(record, 'nameAr', 'Category');
  return record as unknown as Category;
}

function validateProduct(value: unknown): Product {
  const record = requireRecord(value, 'Product');
  const id = requireString(record, 'id', 'Product');
  requireString(record, 'categoryId', 'Product');
  requireString(record, 'name', 'Product');
  requireString(record, 'description', 'Product');
  const price = record.price;
  if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
    throw new CatalogDataError('Product.price must be a non-negative number.');
  }
  const image = requireString(record, 'image', 'Product');
  validateId(id, 'Product');
  validateImagePath(image);
  optionalString(record, 'nameAr', 'Product');
  optionalString(record, 'descriptionAr', 'Product');
  optionalString(record, 'details', 'Product');
  optionalString(record, 'detailsAr', 'Product');
  optionalNumber(record, 'calories', 'Product', true);
  optionalNumber(record, 'prepTime', 'Product');
  return record as unknown as Product;
}

function validateBranch(value: unknown): Branch {
  const record = requireRecord(value, 'Branch');
  const id = requireString(record, 'id', 'Branch');
  requireString(record, 'city', 'Branch');
  requireString(record, 'name', 'Branch');
  validateId(id, 'Branch');
  for (const key of [
    'cityAr',
    'nameAr',
    'address',
    'addressAr',
    'phone',
    'phoneAr',
    'hours',
    'hoursAr',
    'mapEmbedUrl',
  ]) {
    optionalString(record, key, 'Branch');
  }
  return record as unknown as Branch;
}

function validateUniqueIds<T extends { id: string }>(items: T[], label: string) {
  const ids = new Set<string>();
  for (const item of items) {
    if (ids.has(item.id)) {
      throw new CatalogDataError(`${label} IDs must be unique.`);
    }
    ids.add(item.id);
  }
}

function validateCatalog(catalog: AdminCatalog): AdminCatalog {
  validateUniqueIds(catalog.categories, 'Category');
  validateUniqueIds(catalog.products, 'Product');
  validateUniqueIds(catalog.branches, 'Branch');
  const categoryIds = new Set(catalog.categories.map((category) => category.id));
  for (const product of catalog.products) {
    if (!categoryIds.has(product.categoryId)) {
      throw new CatalogDataError(
        `Product "${product.id}" references a missing category.`,
      );
    }
  }
  return catalog;
}

function evaluateLiteral(node: ts.Expression): unknown {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }
  if (ts.isNumericLiteral(node)) {
    return Number(node.text);
  }
  if (node.kind === ts.SyntaxKind.TrueKeyword) {
    return true;
  }
  if (node.kind === ts.SyntaxKind.FalseKeyword) {
    return false;
  }
  if (node.kind === ts.SyntaxKind.NullKeyword) {
    return null;
  }
  if (ts.isPrefixUnaryExpression(node) && ts.isNumericLiteral(node.operand)) {
    if (node.operator === ts.SyntaxKind.MinusToken) {
      return -Number(node.operand.text);
    }
    if (node.operator === ts.SyntaxKind.PlusToken) {
      return Number(node.operand.text);
    }
  }
  if (ts.isArrayLiteralExpression(node)) {
    return node.elements.map((element) => {
      if (!ts.isExpression(element)) {
        throw new CatalogDataError('Unsupported value in data array.');
      }
      return evaluateLiteral(element);
    });
  }
  if (ts.isObjectLiteralExpression(node)) {
    const result = Object.create(null) as Record<string, unknown>;
    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) {
        throw new CatalogDataError(
          'Only static property assignments are supported in lib/data.ts.',
        );
      }
      const propertyName = property.name;
      const key =
        ts.isIdentifier(propertyName) ||
        ts.isStringLiteral(propertyName) ||
        ts.isNumericLiteral(propertyName)
          ? propertyName.text
          : undefined;
      if (!key) {
        throw new CatalogDataError(
          'Computed property names are not supported in lib/data.ts.',
        );
      }
      result[key] = evaluateLiteral(property.initializer);
    }
    return result;
  }
  throw new CatalogDataError(
    'Unsupported expression in lib/data.ts; no file changes were made.',
  );
}

function getArrayDeclaration(sourceFile: ts.SourceFile, key: CatalogKey) {
  for (const statement of sourceFile.statements) {
    if (!ts.isVariableStatement(statement)) {
      continue;
    }
    const declaration = statement.declarationList.declarations.find(
      (candidate) =>
        ts.isIdentifier(candidate.name) && candidate.name.text === key,
    );
    if (declaration && declaration.initializer) {
      if (!ts.isArrayLiteralExpression(declaration.initializer)) {
        throw new CatalogDataError(`${key} must be an array literal.`);
      }
      return declaration.initializer;
    }
  }
  throw new CatalogDataError(`Could not find the ${key} array in lib/data.ts.`);
}

function getCatalogArrays(sourceFile: ts.SourceFile): AdminCatalog {
  const categoryValues = evaluateLiteral(
    getArrayDeclaration(sourceFile, 'categories'),
  );
  const productValues = evaluateLiteral(
    getArrayDeclaration(sourceFile, 'products'),
  );
  const branchValues = evaluateLiteral(
    getArrayDeclaration(sourceFile, 'branches'),
  );
  if (
    !Array.isArray(categoryValues) ||
    !Array.isArray(productValues) ||
    !Array.isArray(branchValues)
  ) {
    throw new CatalogDataError('Catalog exports must be arrays.');
  }
  return validateCatalog({
    categories: categoryValues.map(validateCategory),
    products: productValues.map(validateProduct),
    branches: branchValues.map(validateBranch),
  });
}

export function parseCatalogSource(source: string) {
  const sourceFile = ts.createSourceFile(
    'lib/data.ts',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const diagnostics = (sourceFile as ts.SourceFile & {
    parseDiagnostics?: readonly ts.Diagnostic[];
  }).parseDiagnostics;
  if (diagnostics?.length) {
    throw new CatalogDataError('lib/data.ts could not be parsed safely.');
  }
  return getCatalogArrays(sourceFile);
}

export function replaceCatalogArray(
  source: string,
  key: CatalogKey,
  catalog: AdminCatalog,
) {
  const sourceFile = ts.createSourceFile(
    'lib/data.ts',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const array = getArrayDeclaration(sourceFile, key);
  const updatedItems = catalog[key];
  if (
    array.elements.length === updatedItems.length &&
    array.elements.every((element, index) => {
      if (!ts.isObjectLiteralExpression(element)) {
        return false;
      }
      const current = evaluateLiteral(element);
      return (
        isRecord(current) &&
        current.id === updatedItems[index]?.id
      );
    })
  ) {
    const edits: Array<{ start: number; end: number; replacement: string }> = [];
    array.elements.forEach((element, index) => {
      if (!ts.isObjectLiteralExpression(element)) {
        return;
      }
      const current = evaluateLiteral(element);
      const updated = updatedItems[index];
      if (!isRecord(current) || JSON.stringify(current) === JSON.stringify(updated)) {
        return;
      }

      const properties = new Map<string, ts.PropertyAssignment>();
      for (const property of element.properties) {
        if (!ts.isPropertyAssignment(property)) {
          throw new CatalogDataError(
            'Only static property assignments are supported in lib/data.ts.',
          );
        }
        const name = property.name;
        const propertyName =
          ts.isIdentifier(name) ||
          ts.isStringLiteral(name) ||
          ts.isNumericLiteral(name)
            ? name.text
            : undefined;
        if (!propertyName) {
          throw new CatalogDataError(
            'Computed property names are not supported in lib/data.ts.',
          );
        }
        properties.set(propertyName, property);
      }

      const updatedRecord = updated as Record<string, unknown>;
      const currentPropertyNames: string[] = [];
      properties.forEach((_property, propertyName) => {
        currentPropertyNames.push(propertyName);
      });
      if (
        properties.size !== Object.keys(updatedRecord).length ||
        currentPropertyNames.some(
          (propertyName) =>
            !Object.prototype.hasOwnProperty.call(updatedRecord, propertyName),
        )
      ) {
        const replacement = JSON.stringify(updated, null, 2)
          .split('\n')
          .map((line, lineIndex) => (lineIndex === 0 ? line : `  ${line}`))
          .join('\n');
        edits.push({
          start: element.getStart(sourceFile),
          end: element.end,
          replacement,
        });
        return;
      }

      properties.forEach((property, propertyName) => {
        if (
          JSON.stringify(current[propertyName]) ===
          JSON.stringify(updatedRecord[propertyName])
        ) {
          return;
        }
        const replacement = JSON.stringify(updatedRecord[propertyName]);
        if (replacement === undefined) {
          throw new CatalogDataError(
            `The ${propertyName} field cannot be serialized safely.`,
          );
        }
        edits.push({
          start: property.initializer.getStart(sourceFile),
          end: property.initializer.end,
          replacement,
        });
      });
    });

    return edits
      .sort((left, right) => right.start - left.start)
      .reduce(
        (updatedSource, edit) =>
          `${updatedSource.slice(0, edit.start)}${edit.replacement}${updatedSource.slice(edit.end)}`,
        source,
      );
  }

  const replacement = JSON.stringify(catalog[key], null, 2)
    .split('\n')
    .map((line, index) => (index === 0 ? line : `  ${line}`))
    .join('\n');
  return `${source.slice(0, array.getStart(sourceFile))}${replacement}${source.slice(array.end)}`;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return isRecord(value) && Object.getPrototypeOf(value) === Object.prototype;
}

function assertAllowedKeys(
  value: Record<string, unknown>,
  allowed: string[],
  label: string,
) {
  const invalid = Object.keys(value).find((key) => !allowed.includes(key));
  if (invalid) {
    throw new CatalogDataError(`${label} contains an unsupported field.`);
  }
}

function parseId(value: unknown) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new CatalogDataError('A record ID is required.');
  }
  validateId(value, 'Record');
  return value;
}

function parseCatalogValue<T>(
  value: unknown,
  validator: (item: unknown) => T,
  allowedKeys: string[],
  label: string,
) {
  const record = requireRecord(value, label);
  assertAllowedKeys(record, allowedKeys, label);
  return validator(record);
}

function assertUniqueId<T extends { id: string }>(
  items: T[],
  id: string,
  label: string,
) {
  if (items.some((item) => item.id === id)) {
    throw new CatalogDataError(`${label} ID already exists.`);
  }
}

function applyCreate<T extends { id: string }>(
  list: T[],
  value: T,
  label: string,
) {
  assertUniqueId(list, value.id, label);
  return [...list, value];
}

function applyUpdate<T extends { id: string }>(
  list: T[],
  id: string,
  changes: Record<string, unknown>,
  validator: (item: unknown) => T,
  label: string,
) {
  const index = list.findIndex((item) => item.id === id);
  if (index < 0) {
    throw new CatalogDataError(`${label} was not found.`);
  }
  const updated = validator({ ...list[index], ...changes, id });
  return list.map((item, currentIndex) =>
    currentIndex === index ? updated : item,
  );
}

function applyDelete<T extends { id: string }>(
  list: T[],
  id: string,
  label: string,
) {
  if (!list.some((item) => item.id === id)) {
    throw new CatalogDataError(`${label} was not found.`);
  }
  return list.filter((item) => item.id !== id);
}

const categoryFields = ['id', 'name', 'nameAr'];
const productFields = [
  'id',
  'categoryId',
  'name',
  'nameAr',
  'description',
  'descriptionAr',
  'price',
  'image',
  'calories',
  'prepTime',
  'details',
  'detailsAr',
];
const branchFields = [
  'id',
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

export function applyCatalogOperation(
  catalog: AdminCatalog,
  value: unknown,
  role: AdminRole,
) {
  if (!isPlainObject(value)) {
    throw new CatalogDataError('A valid catalog operation is required.');
  }
  const { entity, action } = value;
  if (
    !['product', 'category', 'branch'].includes(String(entity)) ||
    !['create', 'update', 'delete'].includes(String(action))
  ) {
    throw new CatalogDataError('The requested catalog operation is invalid.');
  }

  if (role === 'price_editor') {
    const changes = value.changes;
    if (
      entity !== 'product' ||
      action !== 'update' ||
      !isPlainObject(changes) ||
      Object.keys(changes).length !== 1 ||
      !Object.prototype.hasOwnProperty.call(changes, 'price')
    ) {
      throw new CatalogDataError(
        'Price Editors may only update a product price.',
      );
    }
  }

  let next: AdminCatalog;
  if (entity === 'product') {
    if (action === 'create') {
      const product = parseCatalogValue(
        value.value,
        validateProduct,
        productFields,
        'Product',
      );
      next = {
        ...catalog,
        products: applyCreate(catalog.products, product, 'Product'),
      };
    } else if (action === 'update') {
      const id = parseId(value.id);
      if (!isPlainObject(value.changes)) {
        throw new CatalogDataError('Product changes must be an object.');
      }
      assertAllowedKeys(value.changes, productFields.filter((field) => field !== 'id'), 'Product changes');
      const { id: _id, ...changes } = value.changes;
      next = {
        ...catalog,
        products: applyUpdate(
          catalog.products,
          id,
          changes,
          validateProduct,
          'Product',
        ),
      };
    } else {
      next = {
        ...catalog,
        products: applyDelete(catalog.products, parseId(value.id), 'Product'),
      };
    }
  } else if (entity === 'category') {
    if (action === 'create') {
      const category = parseCatalogValue(
        value.value,
        validateCategory,
        categoryFields,
        'Category',
      );
      next = {
        ...catalog,
        categories: applyCreate(catalog.categories, category, 'Category'),
      };
    } else if (action === 'update') {
      const id = parseId(value.id);
      if (!isPlainObject(value.changes)) {
        throw new CatalogDataError('Category changes must be an object.');
      }
      assertAllowedKeys(value.changes, ['name', 'nameAr'], 'Category changes');
      next = {
        ...catalog,
        categories: applyUpdate(
          catalog.categories,
          id,
          value.changes,
          validateCategory,
          'Category',
        ),
      };
    } else {
      const id = parseId(value.id);
      if (catalog.products.some((product) => product.categoryId === id)) {
        throw new CatalogDataError(
          'Move or delete this category’s products before deleting it.',
        );
      }
      next = {
        ...catalog,
        categories: applyDelete(catalog.categories, id, 'Category'),
      };
    }
  } else {
    if (action === 'create') {
      const branch = parseCatalogValue(
        value.value,
        validateBranch,
        branchFields,
        'Branch',
      );
      next = {
        ...catalog,
        branches: applyCreate(catalog.branches, branch, 'Branch'),
      };
    } else if (action === 'update') {
      const id = parseId(value.id);
      if (!isPlainObject(value.changes)) {
        throw new CatalogDataError('Branch changes must be an object.');
      }
      assertAllowedKeys(value.changes, branchFields.filter((field) => field !== 'id'), 'Branch changes');
      const { id: _id, ...changes } = value.changes;
      next = {
        ...catalog,
        branches: applyUpdate(
          catalog.branches,
          id,
          changes,
          validateBranch,
          'Branch',
        ),
      };
    } else {
      next = {
        ...catalog,
        branches: applyDelete(catalog.branches, parseId(value.id), 'Branch'),
      };
    }
  }

  return validateCatalog(next);
}

export function getCatalogKeyForOperation(value: unknown): CatalogKey {
  if (!isPlainObject(value)) {
    throw new CatalogDataError('A valid catalog operation is required.');
  }
  switch (value.entity as AdminEntity) {
    case 'product':
      return 'products';
    case 'category':
      return 'categories';
    case 'branch':
      return 'branches';
    default:
      throw new CatalogDataError('The requested catalog entity is invalid.');
  }
}
