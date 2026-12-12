// Single source of truth for every number on both pages.
// Rules taken from meeticulous.com/host-fees (last updated 8 Dec 2026).

export const RULES = {
  platformFee: 10, // ₹, GST included, paid by the guest
  platformFeeBase: 8.47,
  platformFeeGst: 1.53,
  platformFeeThreshold: 300, // appointments priced ₹300+ only
  minPaidPrice: 100,
  gatewayRate: 0.02, // indicative; actual varies by method
  tdsRate: 0.001, // 194-O with PAN
  tdsRateNoPan: 0.05, // 206AA without PAN
  tcsRate: 0.005, // §52 CGST, only if GST-registered
  commission: {
    starter: { appointment: 0.09, product: 0.12 },
    pro: { appointment: 0, product: 0.06 },
  },
  proMonthly: 199,
  proYearly: 1199,
};

const r2 = (n) => Math.round(n * 100) / 100;

/**
 * @param {object} o
 * @param {number} o.price           host's listed price (₹)
 * @param {'starter'|'pro'} o.plan
 * @param {'appointment'|'product'} [o.kind]
 * @param {boolean} [o.gstRegistered]
 * @param {boolean} [o.panOnFile]
 */
export function computePayout({ price, plan, kind = 'appointment', gstRegistered = false, panOnFile = true }) {
  const p = Math.max(0, Number(price) || 0);
  const free = p === 0;
  const appt = kind === 'appointment';
  const rate = RULES.commission[plan][kind];

  const platformFee = appt && p >= RULES.platformFeeThreshold ? RULES.platformFee : 0;
  const guestPays = r2(p + platformFee);
  const commission = free ? 0 : r2(p * rate);

  // Products/courses/memberships: commission is all-in (covers gateway + TDS/TCS).
  const gateway = free || !appt ? 0 : r2(guestPays * RULES.gatewayRate);
  const tds = free || !appt ? 0 : r2(p * (panOnFile ? RULES.tdsRate : RULES.tdsRateNoPan));
  const tcs = free || !appt || !gstRegistered ? 0 : r2(p * RULES.tcsRate);

  const payout = r2(p - commission - gateway - tds - tcs);
  const keepPct = p ? (payout / p) * 100 : 100;

  return { price: p, platformFee, guestPays, commission, commissionRate: rate, gateway, tds, tcs, payout, keepPct, free, appt };
}

/** Monthly paid bookings (₹) above which Pro beats Starter's 9% appointment commission. */
export function breakEven(billing = 'monthly') {
  const perMonth = billing === 'monthly' ? RULES.proMonthly : RULES.proYearly / 12;
  return Math.ceil(perMonth / RULES.commission.starter.appointment);
}

export const inr = (n, { decimals = 2 } = {}) =>
  '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
