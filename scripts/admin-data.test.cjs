const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');

const projectRoot = path.resolve(__dirname, '..');
const sourcePath = path.join(projectRoot, 'lib', 'data.ts');
const adminDataPath = path.join(projectRoot, 'lib', 'admin-data.ts');
const compiled = ts.transpileModule(fs.readFileSync(adminDataPath, 'utf8'), {
  compilerOptions: {
    esModuleInterop: true,
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;
const adminDataModule = new Module(adminDataPath, module);
adminDataModule.filename = adminDataPath;
adminDataModule.paths = Module._nodeModulePaths(path.dirname(adminDataPath));
adminDataModule._compile(compiled, adminDataPath);
const { applyCatalogOperation, parseCatalogSource, replaceCatalogArray } =
  adminDataModule.exports;

function readCatalog() {
  return parseCatalogSource(fs.readFileSync(sourcePath, 'utf8'));
}

test('parses all existing menu and branch records', () => {
  const catalog = readCatalog();

  assert.equal(catalog.categories.length, 11);
  assert.equal(catalog.products.length, 87);
  assert.equal(catalog.branches.length, 4);
});

test('price editor can update only a product price', () => {
  const catalog = readCatalog();
  const product = catalog.products[0];
  const updated = applyCatalogOperation(
    catalog,
    {
      entity: 'product',
      action: 'update',
      id: product.id,
      changes: { price: product.price + 1 },
    },
    'price_editor',
  );

  assert.equal(updated.products[0].price, product.price + 1);
  assert.equal(updated.products[0].name, product.name);
});

test('price editor cannot change other product fields or perform CRUD', () => {
  const catalog = readCatalog();
  const product = catalog.products[0];

  assert.throws(
    () =>
      applyCatalogOperation(
        catalog,
        {
          entity: 'product',
          action: 'update',
          id: product.id,
          changes: { price: product.price + 1, name: 'Changed' },
        },
        'price_editor',
      ),
    /only update a product price/,
  );
  assert.throws(
    () =>
      applyCatalogOperation(
        catalog,
        { entity: 'product', action: 'delete', id: product.id },
        'price_editor',
      ),
    /only update a product price/,
  );
});

test('cannot delete a category while products still reference it', () => {
  const catalog = readCatalog();
  const categoryId = catalog.products[0].categoryId;

  assert.throws(
    () =>
      applyCatalogOperation(
        catalog,
        { entity: 'category', action: 'delete', id: categoryId },
        'owner',
      ),
    /Move or delete this category/,
  );
});

test('updates only the selected source array and preserves parseable data', () => {
  const source = fs.readFileSync(sourcePath, 'utf8');
  const catalog = parseCatalogSource(source);
  const product = catalog.products[0];
  const updated = applyCatalogOperation(
    catalog,
    {
      entity: 'product',
      action: 'update',
      id: product.id,
      changes: { price: product.price + 2 },
    },
    'owner',
  );
  const changedSource = replaceCatalogArray(source, 'products', updated);
  const reparsed = parseCatalogSource(changedSource);

  assert.equal(reparsed.products[0].price, product.price + 2);
  assert.deepEqual(reparsed.categories, catalog.categories);
  assert.deepEqual(reparsed.branches, catalog.branches);
});

test('edits one product property without rewriting the surrounding source', () => {
  const source = fs.readFileSync(sourcePath, 'utf8');
  const catalog = parseCatalogSource(source);
  const product = catalog.products[0];
  const updatedName = `${product.name} test`;
  const updated = applyCatalogOperation(
    catalog,
    {
      entity: 'product',
      action: 'update',
      id: product.id,
      changes: { name: updatedName },
    },
    'owner',
  );
  const changedSource = replaceCatalogArray(source, 'products', updated);

  assert.match(changedSource, /\/\/ ===== JUICES =====/);
  assert.ok(changedSource.includes(`name: ${JSON.stringify(updatedName)}`));
  assert.equal(changedSource.split('\n').length, source.split('\n').length);
  assert.ok(Math.abs(changedSource.length - source.length) < 10);
});

test('rejects unsafe image paths', () => {
  const catalog = readCatalog();
  const product = catalog.products[0];

  assert.throws(
    () =>
      applyCatalogOperation(
        catalog,
        {
          entity: 'product',
          action: 'update',
          id: product.id,
          changes: { image: '/../private.png' },
        },
        'owner',
      ),
    /safe path/,
  );
});
