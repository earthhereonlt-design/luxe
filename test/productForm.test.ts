import assert from 'node:assert/strict';
import { test } from 'node:test';
import { prepareProduct } from '../src/lib/productForm.ts';

const draft = {
  title: '  Café Kettle  ',
  description: '  A kettle for the kitchen.  ',
  affiliate_link: ' https://example.com/kettle ',
};

test('a manually entered product saves without AI output', () => {
  const product = prepareProduct(draft, '12.50', ' kitchen, coffee, kitchen, ');
  assert.equal(product.title, 'Café Kettle');
  assert.equal(product.description, 'A kettle for the kitchen.');
  assert.equal(product.slug, 'cafe-kettle');
  assert.equal(product.affiliate_link, 'https://example.com/kettle');
  assert.equal(product.price, 12.5);
  assert.deepEqual(product.tags, ['kitchen', 'coffee']);
});

test('editing preserves an existing slug and clears removed tags', () => {
  const product = prepareProduct({ ...draft, slug: 'existing-product', tags: ['old'] }, '', '');
  assert.equal(product.slug, 'existing-product');
  assert.deepEqual(product.tags, []);
});

test('incomplete descriptions, malformed links, and negative prices cannot be saved', () => {
  assert.throws(() => prepareProduct({ ...draft, description: '  ' }, '10', ''), /description/i);
  assert.throws(() => prepareProduct({ ...draft, affiliate_link: 'invalid' }, '10', ''), /affiliate link/i);
  assert.throws(() => prepareProduct(draft, '-1', ''), /non-negative price/i);
});
