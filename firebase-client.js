import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

export const ADMIN_EMAIL = 'ahmed.adelgin@gmail.com';
export const MAX_ITEMS_PER_ORDER = 25;
export const ALLOWED_CATEGORIES = [
  'ساندوتشات برجر ولحوم',
  'دجاج ومقرمشات',
  'وجبات ومكس جريل',
  'بيتزا ومقبلات',
  'موهيتو ومنعشات',
  'عصائر وسموذي',
  'غازية وساخنة',
];
export const ORDER_STATUS_PENDING = 'قيد الانتظار ⏳';
export const ORDER_STATUS_COOKING = 'جاري التحضير في المطبخ 👨‍🍳';
export const ORDER_STATUS_DELIVERY = 'خرج مع الدليفري 🛵';
export const ORDER_STATUS_DONE = 'تم التسليم بنجاح ✅';
export const ORDER_STATUS_CANCELLED = 'ملغي ❌';
export const DELIVERY_FEE_STANDARD_CANCEL = 20;
export const DELIVERY_FEE_TURBO_CANCEL = 25;

// Older orders may contain malformed entries. Keep their usable items for display and repair.
export function getRenderableOrderItems(items) {
  if (!Array.isArray(items)) return [];
  return items.filter((item) => item !== null && typeof item === 'object' &&
    typeof item.id === 'string' && item.id.length > 0 &&
    typeof item.name === 'string' && item.name.length > 0 &&
    Number.isFinite(item.price) && item.price >= 0 && item.price <= 100000 &&
    typeof item.addonsText === 'string');
}

export function isPickupOrDineIn(order) {
  const addr = String(order?.customerAddress || '').trim();
  const pm = String(order?.paymentMethod || '').trim();
  return addr === 'استلام من الفرع' || addr === 'تناول في الصالة' ||
    pm.includes('استلام من الفرع') || pm.includes('تناول في الصالة');
}

export function calculateCancellationDetails(order) {
  const total = Math.max(0, Number(order?.totalAmount) || 0);
  if (isPickupOrDineIn(order)) {
    return { cancellationFee: 0, refundAmount: total, isDelivery: false };
  }
  const baseFee = order?.deliverySpeed === 'turbo'
    ? DELIVERY_FEE_TURBO_CANCEL
    : DELIVERY_FEE_STANDARD_CANCEL;
  const cancellationFee = Math.min(total, baseFee);
  return {
    cancellationFee,
    refundAmount: Math.max(0, total - cancellationFee),
    isDelivery: true,
  };
}

export const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
});

const cfg = await fetch('/firebase-applet-config.json').then((res) => {
  if (!res.ok) throw new Error('Failed to load firebase-applet-config.json');
  return res.json();
});

const app = getApps().length ? getApp() : initializeApp(cfg);
export const auth = getAuth(app);
export const db = getFirestore(app, cfg.firestoreDatabaseId);
export const googleProvider = new GoogleAuthProvider();

export function handleFirestoreError(error, operationType, path) {
  const user = auth.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user?.uid ?? null,
      email: user?.email ?? null,
      emailVerified: user?.emailVerified ?? null,
      isAnonymous: user?.isAnonymous ?? null,
      tenantId: user?.tenantId ?? null,
      providerInfo: (user?.providerData || []).map((provider) => ({
        providerId: provider.providerId,
        email: provider.email,
      })),
    },
    operationType,
    path: path ?? null,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export async function logOut() {
  return signOut(auth);
}

export async function checkIsAdmin(user) {
  if (!user || !user.emailVerified) return false;
  if (typeof user.email === 'string' && user.email.toLowerCase() === ADMIN_EMAIL) {
    return true;
  }
  try {
    const adminSnap = await getDoc(doc(db, 'admins', user.uid));
    return adminSnap.exists();
  } catch {
    return false;
  }
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const SAFE_DATA_IMAGE_RE = /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i;

export function safeImageUrl(url, fallback = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600') {
  const trimmed = String(url ?? '').trim();
  if (/^https?:\/\/.+/i.test(trimmed) && trimmed.length <= 500) {
    return trimmed;
  }
  if (trimmed.length >= 32 && trimmed.length <= 150000 && SAFE_DATA_IMAGE_RE.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

// Serve crisp resized thumbnails (~3x-15x smaller) for MealDB/CocktailDB images
export function optimizeFoodImageUrl(url, size = 'medium') {
  const safe = safeImageUrl(url, '');
  if (!safe) return '';
  if (safe.startsWith('data:image/')) return safe;
  const suffix = size === 'small' ? 'small' : 'medium';
  if (/^https:\/\/www\.(themealdb|thecocktaildb)\.com\/images\/media\/.+\.jpg$/i.test(safe)) {
    return `${safe}/${suffix}`;
  }
  return safe;
}

export function safeExternalUrl(url) {
  const trimmed = String(url ?? '').trim();
  if (/^https?:\/\/.+/i.test(trimmed) && trimmed.length <= 700) {
    return trimmed;
  }
  return '';
}

export function normalizeDigits(raw) {
  return String(raw ?? '').replace(/[^0-9]/g, '');
}

export function buildWhatsappUrl(rawPhone, message = 'مرحباً مطعم أبو كيان، أريد الاستفسار عن طلب') {
  let digits = normalizeDigits(rawPhone);
  if (!digits) return '';
  if (digits.startsWith('01') && digits.length === 11) {
    digits = `2${digits}`;
  } else if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildTelHref(rawPhone) {
  const cleaned = String(rawPhone ?? '').replace(/[^0-9+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

export const DEFAULT_STORE_SETTINGS = Object.freeze({
  storeName: 'مطعم أبو كيان',
  address: 'مدينة نصر، القاهرة، جمهورية مصر العربية',
  phonePrimary: '01000000000',
  phoneSecondary: '',
  whatsappNumber: '01000000000',
  email: 'info@abukayan.com',
  workingHours: 'يومياً من 12:00 ظهراً حتى 3:00 صباحاً',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Nasr+City+Cairo+Egypt',
  mapEmbedUrl: '',
  facebookUrl: '',
  instagramUrl: '',
  tiktokUrl: '',
});

export const DEFAULT_PAYMENT_SETTINGS = Object.freeze({
  codEnabled: true,
  instapayEnabled: true,
  instapayHandle: '',
  instapayLink: '',
  instapayQrImg: '',
  walletsEnabled: true,
  vodafoneCash: '',
  orangeCash: '',
  etisalatCash: '',
  wePay: '',
  walletQrImg: '',
  cardOnlineEnabled: false,
  cardGatewayLabel: 'فيزا / ماستركارد / ميزة / Apple Pay',
  cardPaymentLink: '',
  fawryEnabled: false,
  fawryCode: '',
  fawryLink: '',
  bnplEnabled: false,
  bnplLabel: 'تقسيط (ValU / Sympl / Tabby / Tamara)',
  bnplLink: '',
  bankEnabled: false,
  bankName: '',
  bankAccountHolder: '',
  bankIban: '',
  paymentNote: 'بعد إتمام التحويل يرجى كتابة رقم العملية أو إرفاق صورة الإيصال ليتم تأكيد طلبك سريعاً.',
});

export const PAYMENT_STATUS_META = Object.freeze({
  cod: { label: 'دفع عند الاستلام', color: '#475569', bg: '#F1F5F9' },
  pending_review: { label: 'بانتظار مراجعة التحويل', color: '#B45309', bg: '#FEF3C7' },
  paid: { label: 'مدفوع ومؤكد', color: '#047857', bg: '#ECFDF5' },
  rejected: { label: 'الإيصال مرفوض', color: '#DC2626', bg: '#FEF2F2' },
});

export const DEFAULT_PROMO_CODES = Object.freeze([]);

export {
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
  onAuthStateChanged,
};
