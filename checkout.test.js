import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import express from 'express';
import { checkoutHandler } from './api/checkout.js';

const order = {
  customerName: 'Test Customer',
  customerPhone: '+20 1000000000',
  customerAddress: 'Test Address',
  orderType: 'توصيل دليفري',
  deliverySpeed: 'turbo',
  paymentKey: 'instapay',
  walletKey: '',
  paymentReference: 'test reference',
  paymentReceiptImg: '',
  items: [
    { id: '1', qty: 2, addons: { cheddar: 1 }, instructions: 'No onion' },
    { id: 'custom', qty: 1, addons: {}, instructions: '' },
  ],
  extrasBox: true,
  promoCode: 'TEST10',
  expectedTotal: 448,
  note: '',
};

test('checkout authorizes and prices orders from current restaurant settings', async (t) => {
  const records = new Map([
    ['menuItems/1', { name: 'Current override', price: 175, active: true }],
    ['menuItems/custom', { name: 'Custom dish', price: 50.5, active: true }],
    ['promoCodes/TEST10', { code: 'TEST10', active: true, minOrder: 300, discountPercent: 10 }],
  ]);
  const writes = [];
  const app = express();
  app.all('/api/checkout', checkoutHandler(() => ({
    auth: {
      verifyIdToken: async (token) => {
        if (token === 'invalid') throw Object.assign(new Error(), { code: 'auth/invalid-id-token' });
        return { uid: 'verified_owner', email_verified: token === 'verified' };
      },
    },
    db: {
      collection: (name) => ({ doc: (id = 'new-order') => ({ path: `${name}/${id}` }) }),
      runTransaction: async (run) => run({
        getAll: async (...refs) => refs.map((ref) => ({ ref, data: () => records.get(ref.path) })),
        create: (ref, data) => writes.push({ ref, data }),
      }),
    },
  })));
  const server = createServer(app);
  await new Promise((resolve, reject) => server.listen(0, '127.0.0.1', resolve).once('error', reject));
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const url = `http://127.0.0.1:${server.address().port}/api/checkout`;
  const submit = (input, token = 'verified') => fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify(input),
  });

  await t.test('auth and input failures never write an order', async () => {
    assert.equal((await submit(order, 'invalid')).status, 401);
    assert.equal((await submit(order, 'unverified')).status, 403);
    assert.equal((await submit({ ...order, expectedTotal: 447 })).status, 409);
    assert.equal((await submit({ ...order, items: [{ ...order.items[0], addons: { unknown: 1 } }] })).status, 400);
    assert.equal((await submit({ ...order, items: [{ ...order.items[0], qty: 0 }] })).status, 400);
    assert.equal(writes.length, 0);
  });

  await t.test('hidden base items and inactive promotions are unavailable', async () => {
    records.set('menuHidden/1', { hidden: true });
    assert.equal((await submit(order)).status, 409);
    records.delete('menuHidden/1');
    const promo = records.get('promoCodes/TEST10');
    records.set('promoCodes/TEST10', { ...promo, active: false });
    assert.equal((await submit(order)).status, 409);
    records.set('promoCodes/TEST10', promo);
    assert.equal(writes.length, 0);
  });

  await t.test('server generates all billing and state fields from verified inputs', async () => {
    const res = await submit({
      ...order,
      userId: 'ignored',
      totalAmount: 900,
      amountLabel: 'ignored',
      paymentStatus: 'paid',
      items: [{ ...order.items[0], price: 10, name: 'ignored' }, order.items[1]],
    });
    assert.equal(res.status, 201);
    const { orderNo } = await res.json();
    assert.equal(writes.length, 1);
    const { data } = writes[0];
    assert.equal(writes[0].ref.path, 'orders/new-order');
    assert.equal(data.orderNo, orderNo);
    assert.equal(data.userId, 'verified_owner');
    assert.equal(data.totalAmount, 448);
    assert.equal(data.amountLabel, '448 ج.م (+25 VIP · +35 بوكس صوصات · خصم 10% (TEST10))');
    assert.deepEqual(data.items.map(({ name, price }) => [name, price]), [
      ['Current override (×2)', 380], ['Custom dish', 51], ['بوكس صوصات ومخللات ومشروب بارد', 35],
    ]);
    assert.equal(data.items[0].addonsText, '(1x جبنة شيدر) · No onion');
    assert.equal(data.paymentStatus, 'pending_review');
    assert.equal(data.paymentReference, 'test reference');
    assert.equal(data.cancellationFee, 0);
    assert.equal(data.refundAmount, 0);
    assert.ok(data.createdAt && data.updatedAt);
  });

  await t.test('built-in items, pickup, free extras, and a minimum order promotion', async () => {
    records.set('promoCodes/TEST10', { ...records.get('promoCodes/TEST10'), minOrder: 700 });
    records.delete('menuItems/1');
    const res = await submit({
      ...order,
      items: [{ id: '1', qty: 4, addons: {}, instructions: '' }],
      orderType: 'استلام من الفرع',
      deliverySpeed: 'standard',
      paymentKey: 'cod',
      expectedTotal: 620,
    });
    assert.equal(res.status, 201);
    assert.equal(writes.length, 2);
    const { data } = writes[1];
    assert.equal(data.customerAddress, 'استلام من الفرع');
    assert.equal(data.totalAmount, 620);
    assert.equal(data.amountLabel, '620 ج.م (بوكس صوصات مجاني)');
    assert.equal(data.items[1].price, 0);
    assert.equal(data.paymentStatus, 'cod');
    assert.equal(data.paymentReference, '');
  });
});
