export const MAX_ITEMS_PER_ORDER = 25;
export const ORDER_STATUS_PENDING = 'قيد الانتظار ⏳';
export const DELIVERY = 'توصيل دليفري';
export const ORDER_TYPES = [DELIVERY, 'استلام من الفرع', 'تناول في الصالة'];
export const ADDONS = {
  ketchup: [5, 'كاتشب'],
  mayo: [5, 'مايونيز'],
  mustard: [5, 'مستردة'],
  cheddar: [15, 'جبنة شيدر'],
  bbq: [10, 'باربيكيو'],
  jalapeno: [10, 'هالبينو'],
};

export function priceUnit(basePrice, addons) {
  return Object.entries(ADDONS).reduce(
    (price, [key, [extra]]) => price + (addons[key] ?? 0) * extra,
    basePrice,
  );
}

export function addonSummary(addons) {
  return Object.entries(ADDONS)
    .filter(([key]) => addons[key] > 0)
    .map(([key, [, label]]) => `${addons[key]}x ${label}`).join(' + ');
}

export function priceCart(rawSum, promo, orderType, deliverySpeed, wantsExtrasBox) {
  const promoCode = promo?.code ?? '';
  const rate = (promo?.discountPercent ?? 0) / 100;
  const promoPct = Math.round(rate * 100);
  const discountVal = rawSum >= (promo?.minOrder ?? 0) ? Math.round(rawSum * rate) : 0;
  const isDelivery = orderType === DELIVERY;
  const isTurbo = isDelivery && deliverySpeed === 'turbo';
  const deliveryExtra = isTurbo ? 25 : 0;
  const extrasIsFree = wantsExtrasBox && rawSum >= 600;
  const extrasExtra = wantsExtrasBox && !extrasIsFree ? 35 : 0;
  const totalAmount = Math.round(rawSum - discountVal + deliveryExtra + extrasExtra);
  const parts = [];
  if (isTurbo) parts.push('+25 VIP');
  if (wantsExtrasBox) parts.push(extrasIsFree ? 'بوكس صوصات مجاني' : '+35 بوكس صوصات');
  if (discountVal > 0) parts.push(`خصم ${promoPct}% (${promoCode})`);
  const label = `${totalAmount} ج.م${parts.length ? ` (${parts.join(' · ')})` : ''}`.slice(0, 120);

  return {
    rawSum, discountVal, promoPct, promoCode, orderType, isDelivery, isTurbo,
    deliveryExtra, wantsExtrasBox, extrasIsFree, extrasExtra, totalAmount, label,
  };
}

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

export function getAvailablePaymentMethods(p = DEFAULT_PAYMENT_SETTINGS) {
    const methods = [];
    if (p.codEnabled !== false) {
        methods.push({ key: 'cod', icon: '💵', label: 'كاش عند الاستلام', short: 'كاش عند الاستلام' });
    }
    if (p.instapayEnabled !== false) {
        methods.push({ key: 'instapay', icon: '⚡', label: 'إنستا باي (InstaPay)', short: 'إنستا باي InstaPay' });
    }
    if (p.walletsEnabled !== false) {
        methods.push({ key: 'wallet', icon: '📱', label: 'محافظ إلكترونية', short: 'محفظة إلكترونية' });
    }
    if (p.cardOnlineEnabled) {
        methods.push({ key: 'card', icon: '💳', label: p.cardGatewayLabel || 'فيزا / ماستركارد / Apple Pay', short: p.cardGatewayLabel || 'دفع ببطاقة أونلاين' });
    }
    if (p.fawryEnabled) {
        methods.push({ key: 'fawry', icon: '🧾', label: 'فوري / كود دفع', short: 'فوري' });
    }
    if (p.bnplEnabled) {
        methods.push({ key: 'bnpl', icon: '🗓️', label: p.bnplLabel || 'تقسيط إلكتروني', short: p.bnplLabel || 'تقسيط' });
    }
    if (p.bankEnabled) {
        methods.push({ key: 'bank', icon: '🏦', label: 'تحويل بنكي (IBAN)', short: 'تحويل بنكي' });
    }
    if (methods.length === 0) {
        methods.push({ key: 'cod', icon: '💵', label: 'كاش عند الاستلام', short: 'كاش عند الاستلام' });
    }
    return methods;
}

export function getAvailableWallets(p = DEFAULT_PAYMENT_SETTINGS) {
    const list = [
        { key: 'vodafoneCash', label: 'فودافون كاش', num: String(p.vodafoneCash || '').trim(), ussd: '*9*7*NUM*AMT#' },
        { key: 'orangeCash', label: 'أورنج كاش', num: String(p.orangeCash || '').trim(), ussd: '#7115#' },
        { key: 'etisalatCash', label: 'اتصالات كاش', num: String(p.etisalatCash || '').trim(), ussd: '*777#' },
        { key: 'wePay', label: 'WE Pay', num: String(p.wePay || '').trim(), ussd: '*322#' },
    ];
    const configured = list.filter((w) => w.num);
    return configured.length > 0 ? configured : list;
}

