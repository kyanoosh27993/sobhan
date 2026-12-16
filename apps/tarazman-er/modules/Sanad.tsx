'use client';

import React, { useMemo, useState } from 'react';
import { useStore } from '@/lib/store';
import { Sanad, SanadRow, SanadStatus, uid, newSanadNo } from '@/lib/rules';
import { faNum } from '@/lib/format';
import { parseJ, fmtJDate, todayStr, longDate, cmpDate } from '@/lib/jalali';
import { MetalButton, Panel, Field, TextInput, DateInput, Select, Badge, Modal } from '@/components/ui';
import Icon from '@/components/Icon';

const STATUS_LABEL: Record<SanadStatus, string> = { draft: 'پیش‌نویس', final: 'قطعی', locked: 'قفل شده' };
const STATUS_KIND: Record<SanadStatus, 'warn' | 'ok' | 'bad'> = { draft: 'warn', final: 'ok', locked: 'bad' };

type Draft = { id: string; accountId: string; desc: string; bed: number; bes: number };

export default function SanadModule({ params }: { params?: any }) {
  const { data, setData, showToast, openModule, settings } = useStore();
  const [editing, setEditing] = useState<Sanad | null>(null);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [head, setHead] = useState({ date: todayStr(), desc: '' });
  const [filter, setFilter] = useState('');
  const [viewSanad, setViewSanad] = useState<Sanad | null>(null);

  const leafAccounts = useMemo(() => data.accounts.filter(a => a.isLeaf), [data.accounts]);
  const accById = useMemo(() => new Map(data.accounts.map(a => [a.id, a])), [data.accounts]);

  const startNew = () => {
    setEditing({ id: '', no: newSanadNo(data.sanads), date: todayStr(), desc: '', rows: [], status: 'draft', auto: false });
    setDrafts([{ id: uid(), accountId: '', desc: '', bed: 0, bes: 0 }, { id: uid(), accountId: '', desc: '', bed: 0, bes: 0 }]);
    setHead({ date: todayStr(), desc: '' });
  };
  const startEdit = (s: Sanad) => {
    if (s.status === 'locked') { showToast('سند قفل شده است و قابل ویرایش نیست', 'bad'); return; }
    setEditing(s);
    setDrafts(s.rows.map(r => ({ ...r })));
    setHead({ date: s.date, desc: s.desc });
  };

  const totals = () => {
    const bed = drafts.reduce((s, r) => s + r.bed, 0);
    const bes = drafts.reduce((s, r) => s + r.bes, 0);
    return { bed, bes, diff: bed - bes };
  };
  const t = totals();

  const validate = () => {
    if (!head.desc.trim()) { showToast('شرح سند الزامی است', 'bad'); return false; }
    const j = parseJ(head.date);
    if (!j) { showToast('تاریخ نامعتبر است (نمونه: ۱۴۰۵/۰۹/۲۴)', 'bad'); return false; }
    const valid = drafts.filter(r => (r.bed || r.bes) && r.accountId);
    if (valid.length < 2) { showToast('حداقل دو ردیف با حساب و مبلغ لازم است', 'bad'); return false; }
    if (valid.some(r => r.bed && r.bes)) { showToast('در هر ردیف فقط بدهکار یا بستانکار مجاز است', 'bad'); return false; }
    if (t.diff !== 0) { showToast(`سند تراز نیست — اختلاف: ${faNum(t.diff)} ریال`, 'bad'); return false; }
    return true;
  };

  const save = (status: SanadStatus) => {
    if (!validate()) return;
    const rows: SanadRow[] = drafts.filter(r => (r.bed || r.bes) && r.accountId)
      .map(r => ({ id: r.id || uid(), accountId: r.accountId, desc: r.desc, bed: r.bed, bes: r.bes }));
    if (editing?.id) {
      setData({ sanads: data.sanads.map(s => s.id === editing.id ? { ...s, date: head.date, desc: head.desc, rows, status } : s) });
      showToast('سند ویرایش شد');
    } else {
      const no = newSanadNo(data.sanads);
      const s: Sanad = { id: uid(), no, date: head.date, desc: head.desc, rows, status, auto: false };
      setData({ sanads: [...data.sanads, s], counters: { ...data.counters, sanad: no + 1 } });
      showToast(`سند شماره ${no} ثبت شد`);
    }
    setEditing(null);
  };

  const setStatus = (s: Sanad, status: SanadStatus) => {
    if (status === 'locked' && !window.confirm('سند قفل شود؟ پس از قفل، هیچ ویرایشی ممکن نیست.')) return;
    setData({ sanads: data.sanads.map(x => x.id === s.id ? { ...x, status } : x) });
    showToast(status === 'locked' ? 'سند قفل شد (قفل اسناد)' : 'سند قطعی شد');
    if (viewSanad?.id === s.id) setViewSanad({ ...s, status });
  };

  const delSanad = (s: Sanad) => {
    if (s.auto) { showToast('سند خودکار — حذف آن فقط با حذف سند مبدأ امکان‌پذیر است', 'bad'); return; }
    if (s.status === 'locked') { showToast('سند قفل شده است', 'bad'); return; }
    if (!window.confirm(`سند شماره ${s.no} حذف شود؟`)) return;
    setData({ sanads: data.sanads.filter(x => x.id !== s.id) });
    showToast('سند حذف شد');
  };

  const list = useMemo(() => {
    const f = filter.trim();
    let arr = [...data.sanads].sort((a, b) => cmpDate(b.date, a.date) || b.no - a.no);
    if (f) arr = arr.filter(s => s.desc.includes(f) || String(s.no).includes(f) || s.date.includes(f));
    return arr;
  }, [data.sanads, filter]);

  /* ---------- لیست اسناد ---------- */
  if (!editing) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Panel
          icon="doc"
          title="اسناد حسابداری (سند دستی)"
          actions={
            <div className="toolbar">
              <input className="input" style={{ width: 180 }} placeholder="جستجو..." value={filter} onChange={e => setFilter(e.target.value)} />
              <MetalButton icon="docplus" variant="gold" onClick={startNew}>سند جدید</MetalButton>
            </div>
          }
        >
          <div className="scroll-y" style={{ maxHeight: '56vh' }}>
            <table className="table">
              <thead>
                <tr><th style={{ width: 60 }}>شماره</th><th style={{ width: 100 }}>تاریخ</th><th>شرح</th><th style={{ width: 130, textAlign: 'left' }}>جمع بدهکار</th><th style={{ width: 90 }}>وضعیت</th><th style={{ width: 130 }}>عملیات</th></tr>
              </thead>
              <tbody>
                {list.map(s => (
                  <tr key={s.id}>
                    <td className="mono">{s.no}</td>
                    <td className="mono">{s.date}</td>
                    <td>{s.desc}</td>
                    <td className="num">{faNum(s.rows.reduce((x, r) => x + r.bed, 0))}</td>
                    <td><Badge kind={STATUS_KIND[s.status]}>{STATUS_LABEL[s.status]}</Badge></td>
                    <td>
                      <div className="toolbar" style={{ gap: 5 }}>
                        <MetalButton size="icon" icon="search" title="مشاهده" onClick={() => setViewSanad(s)} />
                        <MetalButton size="icon" icon="edit" title="ویرایش" disabled={s.auto || s.status === 'locked'} onClick={() => startEdit(s)} />
                        {s.status === 'draft' && <MetalButton size="sm" variant="green" onClick={() => setStatus(s, 'final')}>قطعی</MetalButton>}
                        {s.status === 'final' && <MetalButton size="sm" icon="lock" title="قفل سند" onClick={() => setStatus(s, 'locked')} />}
                        <MetalButton size="icon" icon="trash" variant="danger" title="حذف" onClick={() => delSanad(s)} />
                      </div>
                    </td>
                  </tr>
                ))}
                {!list.length && <tr><td colSpan={6} className="muted">سندی یافت نشد</td></tr>}
              </tbody>
            </table>
          </div>
        </Panel>

        {viewSanad && (
          <Modal title={`سند شماره ${viewSanad.no}`} onClose={() => setViewSanad(null)} wide>
            <div className="muted" style={{ marginBottom: 8 }}>
              {longDate(parseJ(viewSanad.date)!)} — {STATUS_LABEL[viewSanad.status]} {viewSanad.auto ? '— سند خودکار از ' + (viewSanad.ref || '') : ''}
            </div>
            <table className="table">
              <thead><tr><th>کد حساب</th><th>عنوان حساب</th><th>شرح ردیف</th><th style={{ textAlign: 'left' }}>بدهکار</th><th style={{ textAlign: 'left' }}>بستانکار</th></tr></thead>
              <tbody>
                {viewSanad.rows.map(r => {
                  const a = accById.get(r.accountId);
                  return (
                    <tr key={r.id}>
                      <td className="mono">{a?.code}</td>
                      <td>{a?.title}</td>
                      <td>{r.desc}</td>
                      <td className="num">{r.bed ? faNum(r.bed) : ''}</td>
                      <td className="num">{r.bes ? faNum(r.bes) : ''}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3}>جمع</td>
                  <td className="num">{faNum(viewSanad.rows.reduce((x, r) => x + r.bed, 0))}</td>
                  <td className="num">{faNum(viewSanad.rows.reduce((x, r) => x + r.bes, 0))}</td>
                </tr>
              </tfoot>
            </table>
            <div className="toolbar" style={{ marginTop: 12 }}>
              {viewSanad.status === 'draft' && <MetalButton variant="green" icon="check" onClick={() => setStatus(viewSanad, 'final')}>ثبت قطعی</MetalButton>}
              {viewSanad.status === 'final' && <MetalButton variant="dark" icon="lock" onClick={() => setStatus(viewSanad, 'locked')}>قفل سند</MetalButton>}
            </div>
          </Modal>
        )}
      </div>
    );
  }

  /* ---------- ویرایشگر سند ---------- */
  return (
    <Panel icon="docplus" title={`سند حسابداری — شماره ${editing.no}`}>
      <div className="form-row">
        <Field label="شماره سند">
          <TextInput className="input mono" value={String(editing.no)} disabled style={{ background: 'rgba(255,255,255,.04)' }} />
        </Field>
        <Field label="تاریخ سند">
          <DateInput value={head.date} onChange={v => setHead({ ...head, date: v })} />
        </Field>
        <div style={{ gridColumn: 'span 2' }}>
          <Field label="شرح سند">
            <TextInput value={head.desc} onChange={e => setHead({ ...head, desc: e.target.value })} placeholder="مثال: پرداخت حقوق آبان ۱۴۰۵" />
          </Field>
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th style={{ width: 40 }}>#</th>
            <th style={{ width: 240 }}>حساب (کد — عنوان)</th>
            <th>شرح ردیف</th>
            <th style={{ width: 140, textAlign: 'left' }}>بدهکار</th>
            <th style={{ width: 140, textAlign: 'left' }}>بستانکار</th>
            <th style={{ width: 40 }}></th>
          </tr>
        </thead>
        <tbody>
          {drafts.map((r, i) => (
            <tr key={r.id}>
              <td className="muted">{i + 1}</td>
              <td>
                <Select value={r.accountId} onChange={v => setDrafts(ds => ds.map(x => x.id === r.id ? { ...x, accountId: v } : x))}
                  options={leafAccounts.map(a => ({ value: a.id, label: `${a.code} — ${a.title}` }))} />
              </td>
              <td>
                <TextInput value={r.desc} onChange={e => setDrafts(ds => ds.map(x => x.id === r.id ? { ...x, desc: e.target.value } : x))} />
              </td>
              <td>
                <NumberCell value={r.bed} other={r.bes} side="bed" onChange={v => setDrafts(ds => ds.map(x => x.id === r.id ? { ...x, bed: v, bes: v ? 0 : x.bes } : x))} />
              </td>
              <td>
                <NumberCell value={r.bes} other={r.bed} side="bes" onChange={v => setDrafts(ds => ds.map(x => x.id === r.id ? { ...x, bes: v, bed: v ? 0 : x.bed } : x))} />
              </td>
              <td>
                {drafts.length > 2 && <MetalButton size="icon" icon="x" variant="danger" onClick={() => setDrafts(ds => ds.filter(x => x.id !== r.id))} />}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3}>جمع کل</td>
            <td className="num">{faNum(t.bed)}</td>
            <td className="num">{faNum(t.bes)}</td>
            <td />
          </tr>
          <tr>
            <td colSpan={3}>اختلاف (باید صفر باشد)</td>
            <td colSpan={2} className={t.diff === 0 ? 'diff-ok' : 'diff-bad'} style={{ textAlign: 'left', direction: 'ltr' }}>
              {faNum(t.diff)} {t.diff === 0 ? '— تراز است' : '— تراز نیست'}
            </td>
            <td />
          </tr>
        </tfoot>
      </table>

      <div className="toolbar">
        <MetalButton icon="plus" onClick={() => setDrafts(ds => [...ds, { id: uid(), accountId: '', desc: '', bed: 0, bes: 0 }])}>افزودن ردیف</MetalButton>
        <div className="spacer" />
        <MetalButton icon="save" variant="green" onClick={() => save('final')}>ذخیره و ثبت قطعی</MetalButton>
        <MetalButton icon="save" onClick={() => save('draft')}>ذخیره پیش‌نویس</MetalButton>
        <MetalButton icon="x" variant="dark" onClick={() => setEditing(null)}>انصراف</MetalButton>
      </div>
      {settings.eightLevel && <div className="hint-box">حسابداری ۸ سطحی فعال است؛ حساب‌های تفصیلی دوگانه (کد ۸ رقمی) هم در فهرست بالا دیده می‌شوند.</div>}
    </Panel>
  );
}

function NumberCell({ value, other, side, onChange }: { value: number; other: number; side: 'bed' | 'bes'; onChange: (v: number) => void }) {
  const [txt, setTxt] = useState('');
  const [focus, setFocus] = useState(false);
  return (
    <input
      className="input mono"
      style={{ direction: 'ltr', textAlign: 'left', background: focus ? 'rgba(255,255,255,.12)' : undefined }}
      placeholder="0"
      value={focus ? txt : (value ? faNum(value) : '')}
      onFocus={() => { setFocus(true); setTxt(value ? String(value) : ''); }}
      onBlur={() => setFocus(false)}
      onChange={e => {
        const raw = e.target.value.replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[,،\s]/g, '');
        if (raw && !/^\d*\.?\d*$/.test(raw)) return;
        setTxt(raw);
        onChange(raw ? parseFloat(raw) : 0);
      }}
      disabled={!!other}
    />
  );
}
