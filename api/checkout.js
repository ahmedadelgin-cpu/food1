import { randomInt } from 'node:crypto';
import { applicationDefault, cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import config from '../firebase-applet-config.json' with { type: 'json' };
import { BASE_MENU_ITEMS } from '../catalog-data.js';
import {
  ADDONS, DEFAULT_PAYMENT_SETTINGS, DELIVERY, MAX_ITEMS_PER_ORDER, ORDER_STATUS_PENDING,
  ORDER_TYPES, addonSummary, getAvailablePaymentMethods, getAvailableWallets, priceCart, priceUnit,
} from '../checkout-pricing.js';

const baseMenu = new Map(BASE_MENU_ITEMS.map((item) => [String(item.id), item]));
const itemId = /^[A-Za-z0-9_-]{1,64}$/;
const receiptImage = /^(https?:\/\/.{1,492}|data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+)$/;
const MAX_BODY = 180_000;

class CheckoutError extends Error {
  constructor(status) {
    super('Checkout rejected');
    this.status = status;
  }
}

function requireValid(condition, status = 400) {
  if (!condition) throw new CheckoutError(status);
}

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const textWithin = (value, min, max) => typeof value === 'string' && value.length >= min && value.length <= max;
const intWithin = (value, min, max) => Number.isSafeInteger(value) && value >= min && value <= max;

async function readCheckout(req) {
  requireValid(/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] ?? ''), 415);
  requireValid(!(Number(req.headers['content-length']) > MAX_BODY), 413);
  const chunks = [];
  let size = 0;
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    requireValid(size <= MAX_BODY, 413);
    chunks.push(chunk);
  }
  let input;
  try {
    input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new CheckoutError(400);
  }

  requireValid(isObject(input));
  const {
    items, extrasBox, promoCode, customerName, customerPhone, customerAddress,
    orderType, deliverySpeed, paymentKey, walletKey, paymentReference, paymentReceiptImg,
    note, expectedTotal,
  } = input;
  requireValid(Array.isArray(items) && items.length >= 1 && typeof extrasBox === 'boolean' &&
    items.length + Number(extrasBox) <= MAX_ITEMS_PER_ORDER);
  for (const item of items) {
    requireValid(isObject(item) && typeof item.id === 'string' && itemId.test(item.id) &&
      intWithin(item.qty, 1, 20) && isObject(item.addons) && textWithin(item.instructions, 0, 200));
    requireValid(Object.entries(item.addons).every(([key, qty]) =>
      Object.hasOwn(ADDONS, key) && intWithin(qty, 0, 100000)));
  }
  requireValid(promoCode === '' || (typeof promoCode === 'string' && /^[A-Z0-9_-]{2,24}$/.test(promoCode)));
  requireValid(ORDER_TYPES.includes(orderType) &&
    (deliverySpeed === 'standard' || (deliverySpeed === 'turbo' && orderType === DELIVERY)));
  requireValid(textWithin(customerName, 2, 80) && customerName.trim().length >= 2 &&
    textWithin(customerPhone, 7, 20) && /^[0-9+\-\s]+$/.test(customerPhone) &&
    textWithin(customerAddress, 1, 200) &&
    (orderType !== DELIVERY || !ORDER_TYPES.includes(customerAddress.trim())));
  requireValid(textWithin(paymentKey, 1, 10) && textWithin(walletKey, 0, 20) &&
    textWithin(paymentReference, 0, 120) && textWithin(paymentReceiptImg, 0, 150000) &&
    (!paymentReceiptImg || receiptImage.test(paymentReceiptImg)) &&
    textWithin(note, 0, 200) && intWithin(expectedTotal, 0, 1000000));
  return input;
}

async function createOrder(db, uid, input) {
  const order = db.collection('orders').doc();
  const ids = [...new Set(input.items.map(({ id }) => id))];
  const ref = (collection, id) => db.collection(collection).doc(id);
  const settingsRef = ref('paymentSettings', 'main');
  const promoRef = input.promoCode ? ref('promoCodes', input.promoCode) : null;
  const catalogRefs = ids.map((id) => ref('menuItems', id));
  const hiddenRefs = ids.filter((id) => baseMenu.has(id)).map((id) => ref('menuHidden', id));
  const orderNo = String(randomInt(1000, 10000));

  await db.runTransaction(async (tx) => {
    const snapshots = await tx.getAll(settingsRef, ...catalogRefs, ...hiddenRefs, ...(promoRef ? [promoRef] : []));
    const entries = new Map(snapshots.map((snap) => [snap.ref.path, snap.data()]));
    const settings = { ...DEFAULT_PAYMENT_SETTINGS, ...entries.get(settingsRef.path) };
    const method = getAvailablePaymentMethods(settings).find(({ key }) => key === input.paymentKey);
    requireValid(method, 409);
    const wallet = method.key === 'wallet' && getAvailableWallets(settings).find(({ key }) => key === input.walletKey);
    requireValid(method.key !== 'wallet' || wallet, 409);

    const promo = promoRef ? entries.get(promoRef.path) : null;
    requireValid(!promoRef || (promo?.active === true && promo.code === input.promoCode &&
      Number.isFinite(promo.discountPercent) && promo.discountPercent >= 1 && promo.discountPercent <= 90 &&
      Number.isFinite(promo.minOrder) && promo.minOrder >= 0), 409);

    let subtotal = 0;
    const items = input.items.map(({ id, qty, addons, instructions }) => {
      const menuItem = entries.get(`menuItems/${id}`);
      const hidden = baseMenu.has(id) && entries.get(`menuHidden/${id}`)?.hidden === true;
      const item = menuItem?.active === true ? menuItem : baseMenu.get(id);
      requireValid(!hidden && item && textWithin(item.name, 1, 120) &&
        Number.isFinite(item.price) && item.price >= 0, 409);
      const lineTotal = priceUnit(item.price, addons) * qty;
      requireValid(lineTotal <= 100000);
      subtotal += lineTotal;
      const summary = addonSummary(addons);
      return {
        id,
        name: `${item.name}${qty > 1 ? ` (×${qty})` : ''}`.slice(0, 120),
        price: Math.round(lineTotal),
        addonsText: [summary && `(${summary})`, instructions].filter(Boolean).join(' · ').slice(0, 200),
      };
    });
    const totals = priceCart(subtotal, promo, input.orderType, input.deliverySpeed, input.extrasBox);
    requireValid(totals.totalAmount <= 1000000);
    requireValid(totals.totalAmount === input.expectedTotal, 409);
    if (input.extrasBox) {
      items.push({
        id: 'extras-box',
        name: 'بوكس صوصات ومخللات ومشروب بارد',
        price: totals.extrasExtra,
        addonsText: totals.extrasIsFree ? 'مجاني (طلب فوق 600 ج.م)' : 'إضافة اختيارية',
      });
    }
    if (input.note && items.length < MAX_ITEMS_PER_ORDER) {
      items.push({ id: 'kitchen-note', name: 'ملاحظات المطبخ', price: 0, addonsText: input.note });
    }

    const electronic = method.key !== 'cod';
    const timestamp = FieldValue.serverTimestamp();
    tx.create(order, {
      userId: uid,
      orderNo,
      timeText: new Date().toLocaleTimeString('ar-EG', {
        hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo',
      }),
      customerName: input.customerName,
      customerPhone: input.customerPhone,
      customerAddress: totals.isDelivery ? input.customerAddress : input.orderType,
      paymentMethod: `${input.orderType} · ${wallet ? wallet.label : method.short}${totals.isTurbo ? ' [صاروخي VIP]' : ''}`.slice(0, 100),
      deliverySpeed: input.deliverySpeed,
      totalAmount: totals.totalAmount,
      amountLabel: totals.label,
      status: ORDER_STATUS_PENDING,
      paymentStatus: electronic ? 'pending_review' : 'cod',
      paymentReference: electronic ? input.paymentReference : '',
      paymentReceiptImg: electronic ? input.paymentReceiptImg : '',
      items,
      cancellationFee: 0,
      refundAmount: 0,
      createdAt: timestamp,
      updatedAt: timestamp,
    });
  });
  return orderNo;
}

function firebase() {
  let app = getApps().find(({ name }) => name === 'checkout');
  if (!app) {
    const secret = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    app = initializeApp({
      projectId: config.projectId,
      credential: secret ? cert(JSON.parse(secret)) : applicationDefault(),
    }, 'checkout');
  }
  return { auth: getAuth(app), db: getFirestore(app, config.firestoreDatabaseId) };
}

export function checkoutHandler(getFirebase = firebase) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      requireValid(req.method === 'POST', 405);
      const token = /^Bearer ([^\s]+)$/.exec(req.headers.authorization ?? '')?.[1];
      requireValid(token, 401);
      const { auth, db } = getFirebase();
      let identity;
      try {
        identity = await auth.verifyIdToken(token);
      } catch (err) {
        if (['auth/argument-error', 'auth/invalid-id-token', 'auth/id-token-expired'].includes(err.code)) {
          throw new CheckoutError(401);
        }
        throw err;
      }
      requireValid(identity.email_verified === true && /^[A-Za-z0-9_-]{1,128}$/.test(identity.uid), 403);

      const input = await readCheckout(req);
      const orderNo = await createOrder(db, identity.uid, input);
      res.status(201).json({ orderNo });
    } catch (err) {
      if (!(err instanceof CheckoutError)) console.error('Checkout service error', err.code ?? err.name);
      const status = err instanceof CheckoutError ? err.status : 503;
      if (status === 405) res.setHeader('Allow', 'POST');
      res.status(status).json({ error: 'Checkout failed' });
    }
  };
}

export default checkoutHandler();
