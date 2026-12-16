'use client';

import React, { useRef, useState } from 'react';
import { useStore } from '@/lib/store';
import { RATES_1405 } from '@/lib/rules';
import { faNum } from '@/lib/format';
import { MetalButton, Panel, Field, TextInput, NumberInput, Select } from '@/components/ui';
import Icon from '@/components/Icon';

const BGS = [
  { id: 'dark', src: '/bg/dark.png', label: 'شبانه بنفش' },
  { id: 'light', src: '/bg/light.png', label: 'روشن مینیمال' },
  { id: 'emerald', src: '/bg/emerald.png', label: 'زمرد فلزی' },
];
const THEMES = [
  { id: 'dark', css: 'linear-gradient(180deg,#0b1226,#1b2b52)' },
  { id: 'light', css: 'linear-gradient(180deg,#e8eefc,#c6d5f2)' },
  { id: 'emerald', css: 'linear-gradient(180deg,#032018,#0a4a37)' },
];

export default function Settings() {
  const { settings, setSetting, data, setData, resetData, showToast } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const impRef = useRef<HTMLInputElement>(null);
  const [vat, setVat] = useState(settings.vatRate);

  const pickCustom = (f: File | undefined) => {
    if (!f) return;
    const img = new Image();
    const url = URL.createObjectURL(f);
    img.onload = () => {
      const maxW = 1600;
      const scale = Math.min(1, maxW / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
      setSetting({ customBg: dataUrl, bgId: 'custom' });
      URL.revokeObjectURL(url);
      showToast('پس‌زمینه سفارشی ثبت شد');
    };
    img.src = url;
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify({ settings, data }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `tarazman-er-backup-${Date.now()}.json`;
    a.click();
    showToast('خروجی گرفته شد');
  };

  const importJson = (f: File | undefined) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const j = JSON.parse(String(r.result));
        if (j.settings) setSetting(j.settings);
        if (j.data) setData(j.data);
        showToast('داده‌ها بازگردانی شد');
      } catch { showToast('فایل نامعتبر است', 'bad'); }
    };
    r.readAsText(f);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Panel icon="layers" title="نحوه باز شدن فرم‌ها و منوها">
        <div className="grid-2">
          {[
            { id: 'mdi', title: 'پنجره‌های چندگانه (شبیه ویندوز اکسپلورر)', desc: 'هر کلیک، فرم را در یک ویندوز شیشه‌ای جداگانه داخل برنامه باز می‌کند؛ با دکمه‌های بستن، کوچک‌نمایی و بزرگ‌نمایی؛ ویندوزها کشیدنی و تغییر اندازه هستند.' },
            { id: 'single', title: 'باز شدن در همان فرم قبلی', desc: 'هر کلیک، محتوای فرم قبلی را با فرم جدید جابه‌جا می‌کند — مناسب کار متمرکز و نمایشگرهای کوچک.' },
          ].map(o => (
            <button
              key={o.id}
              onClick={() => setSetting({ openMode: o.id as any })}
              className={`panel glass`}
              style={{ textAlign: 'right', cursor: 'pointer', border: settings.openMode === o.id ? '1.5px solid var(--accent)' : undefined, boxShadow: settings.openMode === o.id ? '0 0 0 3px rgba(110,231,216,.2)' : undefined }}
            >
              <b style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Icon name={o.id === 'mdi' ? 'maximize' : 'doc'} size={15} />
                {o.title}
                {settings.openMode === o.id && <span className="badge ok" style={{ marginInlineStart: 'auto' }}>فعال</span>}
              </b>
              <span className="muted" style={{ lineHeight: 2 }}>{o.desc}</span>
            </button>
          ))}
        </div>
      </Panel>

      <Panel icon="spark" title="پس‌زمینه برنامه — تغییر تصویر روی شیشه‌ها اثر می‌گذارد">
        <div className="toolbar">
          {BGS.map(b => (
            <button key={b.id} className={`thumb${settings.bgId === b.id ? ' sel' : ''}`} onClick={() => setSetting({ bgId: b.id })} title={b.label}>
              <img src={b.src} alt={b.label} />
            </button>
          ))}
          {settings.customBg && (
            <button className={`thumb${settings.bgId === 'custom' ? ' sel' : ''}`} onClick={() => setSetting({ bgId: 'custom' })} title="تصویر سفارشی">
              <img src={settings.customBg} alt="سفارشی" />
            </button>
          )}
          <MetalButton icon="plus" onClick={() => fileRef.current?.click()}>انتخاب تصویر از دستگاه</MetalButton>
          {settings.customBg && <MetalButton icon="trash" variant="danger" onClick={() => setSetting({ customBg: '', bgId: 'dark' })}>حذف تصویر سفارشی</MetalButton>}
          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={e => pickCustom(e.target.files?.[0])} />
        </div>
        <div className="toolbar">
          <span className="muted">شدت بلور شیشه:</span>
          <input type="range" min={0} max={30} value={settings.blur} onChange={e => setSetting({ blur: +e.target.value })} />
          <span className="mono">{faNum(settings.blur)}px</span>
          <span className="muted" style={{ marginInlineStart: 18 }}>تیرگی پس‌زمینه:</span>
          <input type="range" min={0} max={85} value={Math.round(settings.dim * 100)} onChange={e => setSetting({ dim: +e.target.value / 100 })} />
          <span className="mono">{faNum(Math.round(settings.dim * 100))}٪</span>
        </div>
        <div className="hint-box">تمام فرم‌ها با backdrop-filter شفاف ساخته شده‌اند؛ با تغییر تصویر پس‌زمینه، رنگ و نور شیشه‌ها واقعاً عوض می‌شود — مثل شیشه واقعی جلوی عکس.</div>
      </Panel>

      <div className="grid-2">
        <Panel icon="palette" title="تم برنامه">
          <div className="toolbar">
            {THEMES.map(t => (
              <button key={t.id} className={`theme-chip${settings.theme === t.id ? ' sel' : ''}`} style={{ background: t.css }} onClick={() => setSetting({ theme: t.id as any })} />
            ))}
            <span className="muted">شبانه / روشن / زمرد</span>
          </div>
          <div className="toolbar">
            <span className="muted">انیمیشن‌های حرکت موس و باز شدن فرم‌ها:</span>
            <button className={`switch${settings.animations ? ' on' : ''}`} onClick={() => setSetting({ animations: !settings.animations })} aria-label="انیمیشن" />
            <span>{settings.animations ? 'روشن' : 'خاموش'}</span>
          </div>
        </Panel>

        <Panel icon="scale" title="قوانین مالی ۱۴۰۵">
          <div className="form-row">
            <Field label="نرخ پیش‌فرض مالیات ارزش افزوده (٪)">
              <NumberInput value={vat} onChange={v => setVat(v)} />
            </Field>
            <Field label="حسابداری ۸ سطحی">
              <button className={`switch${settings.eightLevel ? ' on' : ''}`} onClick={() => setSetting({ eightLevel: !settings.eightLevel })} aria-label="هشت سطحی" />
            </Field>
          </div>
          <div className="toolbar">
            <MetalButton icon="save" variant="gold" size="sm" onClick={() => { setSetting({ vatRate: vat }); showToast('نرخ مالیات ذخیره شد'); }}>ذخیره نرخ</MetalButton>
            <span className="muted">پیش‌فرض قانونی ۱۴۰۵: ۱۰٪ (کالاهای خاص طبق ماده ۲۶: تا ۳۰٪)</span>
          </div>
          <div className="hint-box">
            سقف معافیت مالیات حقوق ۱۴۰۵: ماهانه {faNum(RATES_1405.salaryTaxExemptMonthly)} ریال — بیمه: سهم کارگر ۷٪، کارفرما ۲۰٪ + ۳٪ بیکاری — حداقل مزد: {faNum(RATES_1405.minMonthWage)} ریال
            <br />حسابداری ۸ سطحی = لایه «تفصیلی دوگانه» (کد ۸ رقمی) زیر تفصیلی‌ها — همان ویژگی سطح «قدرتمند».
          </div>
        </Panel>
      </div>

      <Panel icon="save" title="پشتیبان‌گیری داده‌ها">
        <div className="toolbar">
          <MetalButton icon="save" onClick={exportJson}>خروجی JSON</MetalButton>
          <MetalButton icon="doc" onClick={() => impRef.current?.click()}>بازگردانی از فایل</MetalButton>
          <input ref={impRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={e => importJson(e.target.files?.[0])} />
          <div className="spacer" />
          <MetalButton icon="trash" variant="danger" onClick={() => { if (window.confirm('همه داده‌ها پاک شود؟ (تنظیمات می‌ماند)')) { resetData(true); showToast('داده‌ها پاک شد'); } }}>پاک‌سازی کامل</MetalButton>
          <MetalButton icon="spark" variant="dark" onClick={() => { if (window.confirm('بازگشت به داده‌های نمونه اولیه؟')) { resetData(false); showToast('داده‌های نمونه بازنشانی شد'); } }}>بازنشانی به نمونه</MetalButton>
        </div>
        <div className="hint-box">داده‌ها در همین مرورگر ذخیره می‌شوند (localStorage)؛ برای جابه‌جایی بین دستگاه‌ها از خروجی/بازگردانی استفاده کنید.</div>
      </Panel>
    </div>
  );
}
