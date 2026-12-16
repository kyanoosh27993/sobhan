/* ============================================================
   قوانین مالی و مالیاتی ۱۴۰۵ — مبنای: docs/11-official-rates-1405.md
   (مصوبات بودجه ۱۴۰۵، شورای عالی کار، قانون تامین اجتماعی و
   قانون مالیات‌های مستقیم — همان ارقامی که از سبحان استخراج شد)
   ============================================================ */

export const RATES_1405 = {
  /** نرخ عمومی مالیات و عوارض ارزش افزوده ۱۴۰۵ = ۱۰٪ */
  vat: 10,
  /** بیمه تامین اجتماعی */
  insurance: { worker: 7, employer: 20, unemployment: 3, capMultiplier: 7 },
  /** حداقل مزد روزانه ۱۴۰۵ (ریال) */
  minDayWage: 5541850,
  /** حداقل مزد ماهانه ۱۴۰۵ (ریال) */
  minMonthWage: 166255500,
  /** پایه سنوات روزانه */
  baseSeniors: 166666,
  /** حق مسکن ماهانه */
  housing: 30000000,
  /** بن کارگری ماهانه */
  basket: 22000000,
  /** حق تاهل ماهانه */
  marriage: 5000000,
  /** حق اولاد هر فرزند */
  child: 16625550,
  /** سقف معافیت مالیات حقوق ماهانه (ریال) */
  salaryTaxExemptMonthly: 400000000,
} as const;

/** پله‌های مالیات حقوق ۱۴۰۵ — ماهانه، ریال (ماده ۸۴ + بودجه ۱۴۰۵) */
export const SALARY_TAX_BRACKETS_1405 = [
  { from: 0, to: 400_000_000, rate: 0, label: 'معاف' },
  { from: 400_000_000, to: 800_000_000, rate: 10 },
  { from: 800_000_000, to: 1_000_000_000, rate: 15 },
  { from: 1_000_000_000, to: 1_200_000_000, rate: 20 },
  { from: 1_200_000_000, to: 1_400_000_000, rate: 25 },
  { from: 1_400_000_001, to: Infinity, rate: 30 },
];

export function calcSalaryTax(monthlyIncome: number): number {
  let tax = 0;
  for (const b of SALARY_TAX_BRACKETS_1405) {
    if (monthlyIncome > b.from) {
      const upper = Math.min(monthlyIncome, b.to);
      tax += (upper - b.from) * (b.rate / 100);
    }
    if (monthlyIncome <= b.to) break;
  }
  return Math.round(tax);
}

/* ---------------- حساب‌ها ---------------- */

export type Account = {
  id: string;
  code: string;
  title: string;
  level: number; // 1 گروه، 2 کل، 3 معین، 4 تفصیلی، 5 تفصیلی دوگانه (حسابداری ۸ سطحی)
  parentId: string | null;
  kind: 'debtor' | 'creditor' | 'both';
  group: 'asset' | 'liability' | 'equity' | 'income' | 'expense';
  isLeaf: boolean;
};

export type SanadRow = {
  id: string;
  accountId: string;
  desc: string;
  bed: number; // بدهکار
  bes: number; // بستانکار
};

export type SanadStatus = 'draft' | 'final' | 'locked';
export type Sanad = {
  id: string; no: number; date: string; desc: string;
  rows: SanadRow[]; status: SanadStatus; auto: boolean; ref?: string;
};

export type TreasuryDoc = {
  id: string; no: number; date: string;
  type: 'receive' | 'pay';
  method: 'cash' | 'bank' | 'pos' | 'petty';
  treasuryAccId: string; // حساب خزانه (صندوق/بانک/تنخواه)
  counterAccId: string;  // طرف حساب
  amount: number; desc: string; sanadId?: string;
};

export type Item = {
  id: string; code: string; title: string; unit: string;
  buyPrice: number; sellPrice: number; vatable: boolean;
};

export type Partner = {
  id: string; code: string; title: string;
  type: 'customer' | 'supplier' | 'both';
  phone: string; nationalId: string;
};

export type InvoiceRow = {
  id: string; itemId: string; qty: number; price: number;
  discount: number; vatRate: number; vatable: boolean;
};

export type Invoice = {
  id: string; no: number; date: string; kind: 'sell' | 'buy';
  partnerId: string; rows: InvoiceRow[]; desc: string; sanadId?: string;
};

export type CheckStatus = 'flow' | 'collected' | 'bounced' | 'spent' | 'canceled';
export type CheckDoc = {
  id: string; no: number; checkNo: string; date: string; dueDate: string;
  kind: 'incoming' | 'outgoing'; bank: string; amount: number;
  partnerId: string; desc: string; status: CheckStatus; sanadId?: string;
};

export type PettyDoc = {
  id: string; no: number; date: string;
  type: 'allocate' | 'spend' | 'settle';
  accountId: string; // حساب مبدأ/مقصد (هزینه برای spend)
  amount: number; desc: string; sanadId?: string;
};

/* ---------------- محاسبات فاکتور ---------------- */

export function rowCalc(r: InvoiceRow) {
  const gross = r.qty * r.price;
  const net = gross - r.discount;
  const vat = r.vatable ? Math.round(net * r.vatRate / 100) : 0;
  return { gross, net, vat, total: net + vat };
}

export function invoiceTotals(inv: { rows: InvoiceRow[] }) {
  let gross = 0, discount = 0, net = 0, vat = 0;
  for (const r of inv.rows) {
    const c = rowCalc(r);
    gross += c.gross; discount += r.discount; net += c.net; vat += c.vat;
  }
  return { gross, discount, net, vat, total: net + vat };
}

/* ---------------- توليد سند خودکار ---------------- */

export function newSanadNo(sanads: Sanad[]): number {
  return sanads.reduce((m, s) => Math.max(m, s.no), 0) + 1;
}

export type RowDraft = { accountId: string; desc: string; bed?: number; bes?: number };

export function sanadFromDraft(no: number, date: string, desc: string, drafts: RowDraft[], auto: boolean, ref?: string): Sanad {
  return {
    id: uid(), no, date, desc,
    rows: drafts.filter(d => d.bed || d.bes).map(d => ({ id: uid(), accountId: d.accountId, desc: d.desc, bed: d.bed || 0, bes: d.bes || 0 })),
    status: 'final', auto, ref,
  };
}

/** سند فاکتور فروش: بدهکار دریافتنی (کل) / بستانکار فروش (خالص) + مالیات فروش */
export function sanadRowsInvoiceSell(inv: Invoice, acc: AccMap): RowDraft[] {
  const t = invoiceTotals(inv);
  const p = inv.rows.length ? inv : inv;
  return [
    { accountId: acc.ar, desc: `فاکتور فروش شماره ${inv.no}`, bed: t.total },
    { accountId: acc.sales, desc: `فروش فاکتور شماره ${inv.no}`, bes: t.net },
    ...(t.vat ? [{ accountId: acc.vatOut, desc: `مالیات ارزش افزوده فروش فاکتور ${inv.no}`, bes: t.vat }] : []),
  ].map(r => ({ ...r, desc: r.desc || '' })) as RowDraft[];
}

/** سند فاکتور خرید: بدهکار خرید (خالص) + مالیات خرید / بستانکار پرداختنی (کل) */
export function sanadRowsInvoiceBuy(inv: Invoice, acc: AccMap): RowDraft[] {
  const t = invoiceTotals(inv);
  return [
    { accountId: acc.purchases, desc: `خرید فاکتور شماره ${inv.no}`, bed: t.net },
    ...(t.vat ? [{ accountId: acc.vatIn, desc: `مالیات ارزش افزوده خرید فاکتور ${inv.no}`, bed: t.vat }] : []),
    { accountId: acc.ap, desc: `فاکتور خرید شماره ${inv.no}`, bes: t.total },
  ];
}

/** سند دریافت/پرداخت خزانه‌داری */
export function sanadRowsTreasury(t: TreasuryDoc): RowDraft[] {
  if (t.type === 'receive') {
    return [
      { accountId: t.treasuryAccId, desc: `دریافت شماره ${t.no}`, bed: t.amount },
      { accountId: t.counterAccId, desc: t.desc || `طرف حساب دریافت ${t.no}`, bes: t.amount },
    ];
  }
  return [
    { accountId: t.counterAccId, desc: t.desc || `طرف حساب پرداخت ${t.no}`, bed: t.amount },
    { accountId: t.treasuryAccId, desc: `پرداخت شماره ${t.no}`, bes: t.amount },
  ];
}

/** سند چک دریافتی در جریان وصول */
export function sanadRowsCheck(c: CheckDoc, kind: 'issue' | 'collect' | 'bounce', acc: AccMap): RowDraft[] {
  if (c.kind === 'incoming') {
    if (kind === 'issue') return [
      { accountId: acc.checksIn, desc: `چک دریافتی شماره ${c.checkNo}`, bed: c.amount },
      { accountId: acc.ar, desc: `طرف حساب چک دریافتی`, bes: c.amount },
    ];
    if (kind === 'collect') return [
      { accountId: acc.bank, desc: `وصول چک شماره ${c.checkNo}`, bed: c.amount },
      { accountId: acc.checksIn, desc: `چک دریافتی وصول شد`, bes: c.amount },
    ];
    return [ // bounce
      { accountId: acc.ar, desc: `برگشت چک شماره ${c.checkNo}`, bed: c.amount },
      { accountId: acc.checksIn, desc: `چک دریافتی برگشت خورد`, bes: c.amount },
    ];
  }
  // outgoing
  if (kind === 'issue') return [
    { accountId: acc.ap, desc: `طرف حساب چک پرداختی`, bed: c.amount },
    { accountId: acc.checksOut, desc: `چک پرداختی شماره ${c.checkNo}`, bes: c.amount },
  ];
  if (kind === 'collect') return [ // پرداخت چک (خرج/وصول از بانک)
    { accountId: acc.checksOut, desc: `پرداخت چک شماره ${c.checkNo}`, bed: c.amount },
    { accountId: acc.bank, desc: `چک پرداختی از بانک خارج شد`, bes: c.amount },
  ];
  return [
    { accountId: acc.checksOut, desc: `برگشت چک پرداختی شماره ${c.checkNo}`, bed: c.amount },
    { accountId: acc.ap, desc: `برگشت چک پرداختی`, bes: c.amount },
  ];
}

/** سند تنخواه */
export function sanadRowsPetty(p: PettyDoc, acc: AccMap): RowDraft[] {
  if (p.type === 'allocate') return [
    { accountId: acc.petty, desc: `تخصیص تنخواه شماره ${p.no}`, bed: p.amount },
    { accountId: acc.cash, desc: `پرداخت تنخواه از صندوق`, bes: p.amount },
  ];
  if (p.type === 'spend') return [
    { accountId: p.accountId, desc: `هزینه تنخواه شماره ${p.no}`, bed: p.amount },
    { accountId: acc.petty, desc: `هزینه تنخواه`, bes: p.amount },
  ];
  return [ // تسویه/برگشت مابقی
    { accountId: acc.cash, desc: `برگشت مابقی تنخواه`, bed: p.amount },
    { accountId: acc.petty, desc: `تسویه تنخواه شماره ${p.no}`, bes: p.amount },
  ];
}

/* ---------------- تراز آزمایشی ---------------- */

export type BalRow = { accountId: string; code: string; title: string; bed: number; bes: number; balBed: number; balBes: number };

export function trialBalance(sanads: Sanad[], accounts: Account[], level: 3 | 4 | 5 = 4, onlyFinal = false): BalRow[] {
  const byId = new Map(accounts.map(a => [a.id, a]));
  // roll-up: aggregate at chosen level
  const agg = new Map<string, { bed: number; bes: number }>();
  for (const s of sanads) {
    if (onlyFinal && s.status !== 'final' && s.status !== 'locked') continue;
    for (const r of s.rows) {
      let a = byId.get(r.accountId);
      if (!a) continue;
      while (a && a.level > level) {
        const parent = byId.get(a.parentId || '');
        if (!parent) break;
        a = parent;
      }
      if (!a) continue;
      const cur = agg.get(a.id) || { bed: 0, bes: 0 };
      cur.bed += r.bed; cur.bes += r.bes;
      agg.set(a.id, cur);
    }
  }
  const out: BalRow[] = [];
  for (const [id, v] of agg) {
    const a = byId.get(id)!;
    const bal = v.bed - v.bes;
    out.push({
      accountId: id, code: a.code, title: a.title,
      bed: v.bed, bes: v.bes,
      balBed: bal > 0 ? bal : 0, balBes: bal < 0 ? -bal : 0,
    });
  }
  out.sort((x, y) => x.code.localeCompare(y.code));
  return out;
}

export function accountBalance(sanads: Sanad[], accountId: string): number {
  let bed = 0, bes = 0;
  for (const s of sanads) for (const r of s.rows) {
    if (r.accountId === accountId) { bed += r.bed; bes += r.bes; }
  }
  return bed - bes;
}

/* ---------------- utility ---------------- */

export function uid(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export type AccMap = {
  cash: string; bank: string; petty: string; ar: string; ap: string;
  sales: string; purchases: string; vatIn: string; vatOut: string;
  checksIn: string; checksOut: string;
};

/** پیدا کردن حساب پیش‌فرض بر اساس کد معین (ساختار کدینگ سبحان) */
export function findAccByCode(accounts: Account[], code: string): string {
  const a = accounts.find(x => x.code === code && x.isLeaf);
  return a ? a.id : '';
}

export const DEFAULT_CODES = {
  cash: '1101', bank: '1102', petty: '1103',
  ar: '1104', checksIn: '1105', ap: '2101', checksOut: '2102',
  vatIn: '2103', vatOut: '2104',
  sales: '4101', purchases: '5101',
} as const;
