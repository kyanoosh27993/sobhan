'use client';

import React from 'react';
import Dashboard from './Dashboard';
import ChartOfAccounts from './ChartOfAccounts';
import SanadModule from './Sanad';
import Treasury from './Treasury';
import Checks from './Checks';
import PettyCash from './PettyCash';
import Items from './Items';
import Partners from './Partners';
import Invoices from './Invoices';
import Reports from './Reports';
import Settings from './Settings';
import ComingSoon from './ComingSoon';

export type ModuleComp = (props: { params?: any }) => React.ReactNode;

export const MODULES: Record<string, ModuleComp> = {
  dashboard: () => <Dashboard />,
  accounts: () => <ChartOfAccounts />,
  sanad: (p) => <SanadModule params={p} />,
  treasury: (p) => <Treasury params={p} />,
  checks: (p) => <Checks params={p} />,
  petty: (p) => <PettyCash params={p} />,
  items: () => <Items />,
  partners: () => <Partners />,
  invoice: (p) => <Invoices params={p} />,
  reports: (p) => <Reports params={p} />,
  settings: () => <Settings />,
  soon: (p) => <ComingSoon params={p} />,
};

export type MenuItem = { label: string; module: string; title: string; icon: string; params?: any; soon?: boolean };
export type MenuGroup = { label: string; icon: string; items: MenuItem[] };

export const MENU: MenuGroup[] = [
  {
    label: 'میز کار', icon: 'dashboard',
    items: [
      { label: 'داشبورد', module: 'dashboard', title: 'داشبورد', icon: 'dashboard' },
    ],
  },
  {
    label: 'حسابداری', icon: 'doc',
    items: [
      { label: 'کدینگ حساب‌ها', module: 'accounts', title: 'کدینگ حساب‌ها', icon: 'tree' },
      { label: 'سند دستی', module: 'sanad', title: 'سند دستی', icon: 'doc' },
      { label: 'دفتر روزنامه', module: 'reports', title: 'دفتر روزنامه', icon: 'journal', params: { tab: 'journal' } },
      { label: 'تراز آزمایشی', module: 'reports', title: 'تراز آزمایشی', icon: 'scale', params: { tab: 'trial' } },
    ],
  },
  {
    label: 'خزانه‌داری', icon: 'wallet',
    items: [
      { label: 'دریافت', module: 'treasury', title: 'دریافت', icon: 'receive', params: { kind: 'receive' } },
      { label: 'پرداخت', module: 'treasury', title: 'پرداخت', icon: 'pay', params: { kind: 'pay' } },
      { label: 'چک‌های دریافتی', module: 'checks', title: 'چک‌های دریافتی', icon: 'check', params: { kind: 'incoming' } },
      { label: 'چک‌های پرداختی', module: 'checks', title: 'چک‌های پرداختی', icon: 'check', params: { kind: 'outgoing' } },
      { label: 'تنخواه', module: 'petty', title: 'تنخواه', icon: 'wallet' },
    ],
  },
  {
    label: 'خرید و فروش', icon: 'cart',
    items: [
      { label: 'کالا و خدمات', module: 'items', title: 'کالا و خدمات', icon: 'box' },
      { label: 'طرف حساب‌ها', module: 'partners', title: 'طرف حساب‌ها', icon: 'users' },
      { label: 'فاکتور فروش', module: 'invoice', title: 'فاکتور فروش', icon: 'cart', params: { kind: 'sell' } },
      { label: 'فاکتور خرید', module: 'invoice', title: 'فاکتور خرید', icon: 'box', params: { kind: 'buy' } },
      { label: 'پیش‌فاکتور', module: 'soon', title: 'پیش‌فاکتور', icon: 'doc', soon: true, params: { title: 'پیش‌فاکتور', icon: 'doc', bullets: ['صدور پیش‌فاکتور و تبدیل به فاکتور فروش با یک کلیک', 'اعتبار زمانی و پیگیری وضعیت — مطابق فرم سبحان'] } },
    ],
  },
  {
    label: 'گزارش‌ها', icon: 'chart',
    items: [
      { label: 'گردش حساب', module: 'reports', title: 'گردش حساب', icon: 'tree', params: { tab: 'ledger' } },
    ],
  },
  {
    label: 'ماژول‌های سطح قدرتمند', icon: 'spark',
    items: [
      { label: 'حقوق و دستمزد', module: 'soon', title: 'حقوق و دستمزد', icon: 'building', soon: true, params: { title: 'حقوق و دستمزد', icon: 'building', bullets: ['کارکرد، اضافه‌کاری (×۱.۴)، شب‌کاری و نوبت‌کاری ۱۴۰۵', 'مالیات حقوق با پله‌های ۱۴۰۵ (معاف تا ۴۰۰ میلیون ریال ماهانه)', 'بیمه ۷٪ کارگر / ۲۰٪ کارفرما + ۳٪ بیکاری', 'فیش حقوقی، لیست بیمه و فایل wp/wh سامانه مالیات حقوق'] } },
      { label: 'سامانه مودیان', module: 'soon', title: 'سامانه مودیان', icon: 'globe', soon: true, params: { title: 'سامانه مودیان', icon: 'globe', bullets: ['صدور صورتحساب نوع اول/دوم/سوم با الگوی ۷.۹', 'اصلی/اصلاحی/ابطالی/برگشت از فروش', 'کارپوشه و مهلت ۳۰ روزه واکنش خریدار'] } },
      { label: 'پیامک', module: 'soon', title: 'پیامک', icon: 'sms', soon: true, params: { title: 'پیامک', icon: 'sms' } },
      { label: 'ووکامرس', module: 'soon', title: 'ووکامرس', icon: 'plug', soon: true, params: { title: 'ووکامرس', icon: 'plug' } },
      { label: 'انبارگردانی', module: 'soon', title: 'انبارگردانی', icon: 'layers', soon: true, params: { title: 'انبارگردانی', icon: 'layers' } },
      { label: 'یادآوری', module: 'soon', title: 'یادآوری', icon: 'bell', soon: true, params: { title: 'یادآوری', icon: 'bell' } },
    ],
  },
  {
    label: 'سیستم', icon: 'gear',
    items: [
      { label: 'تنظیمات', module: 'settings', title: 'تنظیمات', icon: 'gear' },
    ],
  },
];
