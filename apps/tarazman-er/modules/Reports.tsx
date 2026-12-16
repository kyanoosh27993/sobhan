'use client';

import React, { useMemo, useState } from 'react';
import { useStore } from '@/lib/store';
import { trialBalance } from '@/lib/rules';
import { faNum } from '@/lib/format';
import { parseJ, fmtJDate, cmpDate } from '@/lib/jalali';
import { MetalButton, Panel, Select, Badge } from '@/components/ui';
import Icon from '@/components/Icon';

const TABS = [
  { id: 'trial', label: 'تراز آزمایشی', icon: 'scale' },
  { id: 'journal', label: 'دفتر روزنامه', icon: 'journal' },
  { id: 'ledger', label: 'گردش حساب', icon: 'tree' },
];

export default function Reports({ params }: { params?: any }) {
  const { data } = useStore();
  const [tab, setTab] = useState(params?.tab || 'trial');
  const [level, setLevel] = useState<'3' | '4' | '5'>('4');
  const [onlyFinal, setOnlyFinal] = useState(false);
  const [ledgerAcc, setLedgerAcc] = useState('');

  const accById = useMemo(() => new Map(data.accounts.map(a => [a.id, a])), [data.accounts]);

  const sortedSanads = useMemo(() => [...data.sanads].sort((a, b) => cmpDate(a.date, b.date) || a.no - b.no), [data.sanads]);

  const tb = useMemo(() => trialBalance(data.sanads, data.accounts, parseInt(level) as any, onlyFinal), [data.sanads, data.accounts, level, onlyFinal]);
  const tbTotals = tb.reduce((s, r) => ({ bed: s.bed + r.bed, bes: s.bes + r.bes, balBed: s.balBed + r.balBed, balBes: s.balBes + r.balBes }), { bed: 0, bes: 0, balBed: 0, balBes: 0 });

  const ledgerRows = useMemo(() => {
    if (!ledgerAcc) return [];
    const rows: { date: string; no: number; desc: string; bed: number; bes: number; bal: number }[] = [];
    let bal = 0;
    for (const s of sortedSanads) {
      for (const r of s.rows) {
        if (r.accountId !== ledgerAcc) continue;
        bal += r.bed - r.bes;
        rows.push({ date: s.date, no: s.no, desc: r.desc || s.desc, bed: r.bed, bes: r.bes, bal });
      }
    }
    return rows;
  }, [ledgerAcc, sortedSanads]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="tabbar">
        {TABS.map(t => (
          <button key={t.id} className={`tab${tab === t.id ? ' active' : ''}`} onClick={() => setTab(t.id)}>
            <Icon name={t.icon} size={13} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'trial' && (
        <Panel icon="scale" title="تراز آزمایشی"
          actions={
            <div className="toolbar">
              <Select value={level} onChange={v => setLevel(v as any)} options={[
                { value: '3', label: 'سطح کل' }, { value: '4', label: 'سطح معین' }, { value: '5', label: 'سطح تفصیلی' }]} />
              <MetalButton size="sm" variant={onlyFinal ? 'green' : 'silver'} onClick={() => setOnlyFinal(v => !v)}>{onlyFinal ? 'فقط اسناد قطعی' : 'همه اسناد'}</MetalButton>
            </div>
          }
        >
          <div className="scroll-y" style={{ maxHeight: '55vh' }}>
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: 90 }}>کد</th><th>عنوان حساب</th>
                  <th style={{ width: 130, textAlign: 'left' }}>گردش بدهکار</th>
                  <th style={{ width: 130, textAlign: 'left' }}>گردش بستانکار</th>
                  <th style={{ width: 130, textAlign: 'left' }}>مانده بدهکار</th>
                  <th style={{ width: 130, textAlign: 'left' }}>مانده بستانکار</th>
                </tr>
              </thead>
              <tbody>
                {tb.map(r => (
                  <tr key={r.accountId}>
                    <td className="mono">{r.code}</td>
                    <td>{r.title}</td>
                    <td className="num">{r.bed ? faNum(r.bed) : '—'}</td>
                    <td className="num">{r.bes ? faNum(r.bes) : '—'}</td>
                    <td className="num">{r.balBed ? faNum(r.balBed) : '—'}</td>
                    <td className="num">{r.balBes ? faNum(r.balBes) : '—'}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={2}>جمع کل</td>
                  <td className="num">{faNum(tbTotals.bed)}</td>
                  <td className="num">{faNum(tbTotals.bes)}</td>
                  <td className="num">{faNum(tbTotals.balBed)}</td>
                  <td className="num">{faNum(tbTotals.balBes)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className={tbTotals.bed === tbTotals.bes ? 'diff-ok' : 'diff-bad'}>
            {tbTotals.bed === tbTotals.bes ? 'سندبخشی: تراز است — جمع بدهکار و بستانکار برابر است' : `عدم تراز: اختلاف ${faNum(tbTotals.bed - tbTotals.bes)} ریال`}
          </div>
        </Panel>
      )}

      {tab === 'journal' && (
        <Panel icon="journal" title="دفتر روزنامه">
          <div className="scroll-y" style={{ maxHeight: '58vh' }}>
            <table className="table">
              <thead><tr><th style={{ width: 100 }}>تاریخ</th><th style={{ width: 60 }}>سند</th><th>حساب</th><th>شرح</th><th style={{ width: 130, textAlign: 'left' }}>بدهکار</th><th style={{ width: 130, textAlign: 'left' }}>بستانکار</th></tr></thead>
              <tbody>
                {sortedSanads.flatMap(s => s.rows.map((r, i) => {
                  const a = accById.get(r.accountId);
                  return (
                    <tr key={s.id + r.id}>
                      <td className="mono">{i === 0 ? s.date : ''}</td>
                      <td className="mono">{i === 0 ? s.no : ''}</td>
                      <td>{a ? `${a.code} — ${a.title}` : '؟'}</td>
                      <td>{r.desc}</td>
                      <td className="num">{r.bed ? faNum(r.bed) : ''}</td>
                      <td className="num">{r.bes ? faNum(r.bes) : ''}</td>
                    </tr>
                  );
                }))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {tab === 'ledger' && (
        <Panel icon="tree" title="گردش حساب">
          <div className="toolbar">
            <div style={{ flex: 1 }}>
              <Select value={ledgerAcc} onChange={setLedgerAcc}
                options={data.accounts.filter(a => a.isLeaf).map(a => ({ value: a.id, label: `${a.code} — ${a.title}` }))} />
            </div>
          </div>
          {ledgerAcc && (
            <div className="scroll-y" style={{ maxHeight: '50vh' }}>
              <table className="table">
                <thead><tr><th style={{ width: 100 }}>تاریخ</th><th style={{ width: 60 }}>سند</th><th>شرح</th><th style={{ width: 130, textAlign: 'left' }}>بدهکار</th><th style={{ width: 130, textAlign: 'left' }}>بستانکار</th><th style={{ width: 130, textAlign: 'left' }}>مانده</th></tr></thead>
                <tbody>
                  {ledgerRows.map((r, i) => (
                    <tr key={i}>
                      <td className="mono">{r.date}</td>
                      <td className="mono">{r.no}</td>
                      <td>{r.desc}</td>
                      <td className="num">{r.bed ? faNum(r.bed) : ''}</td>
                      <td className="num">{r.bes ? faNum(r.bes) : ''}</td>
                      <td className="num">{faNum(r.bal)}</td>
                    </tr>
                  ))}
                  {!ledgerRows.length && <tr><td colSpan={6} className="muted">گردشی ثبت نشده است</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      )}
    </div>
  );
}
