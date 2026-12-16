// هسته SPA — روتینگ، منو، ابزارها (کد اصلی بازطراحی)
'use strict';
(function(){
const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => [...el.querySelectorAll(sel)];

async function api(path, opts={}) {
  const res = await fetch('/api' + path, {
    headers: {'Content-Type':'application/json'},
    ...opts
  });
  const data = await res.json().catch(()=>({}));
  if (!res.ok) throw new Error(data.error || 'خطای ناشناخته');
  return data;
}

function money(v) {
  if (v === null || v === undefined || isNaN(v)) return '0';
  return Number(v).toLocaleString('en-US');
}

function el(tag, attrs={}, ...children) {
  const e = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'value') e.value = v;
    else if (k === 'checked') e.checked = v;
    else e.setAttribute(k, v);
  }
  for (const c of children) {
    if (c === null || c === undefined) continue;
    e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return e;
}

let toastTimer = null;
function toast(msg, isError=false) {
  const t = $('#toast');
  t.textContent = msg;
  t.style.background = isError ? '#cf3d3d' : '#22304a';
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.add('hidden'), 2600);
}

function todayJ() {
  const d = new Date();
  // تبدیل میلادی به شمسی (الگوریتم استاندارد)
  let gy=d.getFullYear(), gm=d.getMonth()+1, gd=d.getDate();
  const g_d_m=[0,31,28,31,30,31,30,31,31,30,31,30,31];
  let gy2 = (gm>2)?(gy+1):gy;
  let days = 355666 + (365*gy) + ~~((gy2+3)/4) - ~~((gy2+99)/100) + ~~((gy2+399)/400) + gd + g_d_m.slice(0,gm).reduce((a,b)=>a+b,0);
  let jy=-1595+(33*~~(days/12053)); days%=12053;
  jy += 4*~~(days/1461); days%=1461;
  if (days>365){ jy+=~~((days-1)/365); days=(days%365); }
  if (days<186){ const jm=1+~~(days/31); const jd=1+(days%31); return `${jy}/${String(jm).padStart(2,'0')}/${String(jd).padStart(2,'0')}`; }
  else { const jm=7+~~((days-186)/30); const jd=1+((days-186)%30); return `${jy}/${String(jm).padStart(2,'0')}/${String(jd).padStart(2,'0')}`; }
}

function validJ(s) { return /^1[34]\d{2}\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|30)$/.test(s) || /^1[34]\d{2}\/(0[1-9]|1[0-2])\/31$/.test(s); }

function table(headers, rows, opts={}) {
  const t = el('table', {class:'tbl'});
  const thead = el('thead', {}, el('tr', {}, ...headers.map(h=>el('th',{},h))));
  const tbody = el('tbody');
  rows.forEach(r => tbody.appendChild(r));
  t.appendChild(thead); t.appendChild(tbody);
  return t;
}

function badge(text, cls) { return el('span', {class:'badge '+cls}, text); }

const STATUS_FA = {final:'قطعی', draft:'غیرقطعی', void:'خالی',
  in_progress:'در جریان وصول', spent:'خرج شده', collected:'وصول شده', bounced:'برگشتی', dishonored:'خلاف وعده',
  pending:'در انتظار ارسال', sent:'ارسال شده'};

// ---------- منو (بر اساس درخت مستندات) ----------
const MENU = [
  {title:'خانه و داشبورد', items:[
    {r:'#/panel/home', t:'صفحه اصلی'},
    {r:'#/panel/dashboard', t:'داشبورد اختصاصی'}]},
  {title:'مالی و حسابداری', items:[
    {r:'#/panel/accounts/4', t:'مدیریت حساب‌ها'},
    {r:'#/panel/floatAccountGroups', t:'گروه‌های تفصیلی'},
    {r:'#/panel/floatAccounts', t:'شناورهای تفصیلی'},
    {r:'#/panel/sanad/form', t:'سند حسابداری جدید'},
    {r:'#/report/lists/sanads', t:'لیست اسناد'},
    {r:'#/panel/closing', t:'عملیات بستن و انتقال'},
    {r:'#/panel/opening-balance', t:'مانده اول دوره'}]},
  {title:'خزانه‌داری و پرداخت‌ها', items:[
    {r:'#/panel/transaction/receive', t:'دریافت جدید'},
    {r:'#/panel/transaction/pay', t:'پرداخت جدید'},
    {r:'#/report/lists/transactions', t:'لیست دریافت‌ها و پرداخت‌ها'},
    {r:'#/panel/cheque/form/c', t:'چک دریافتی جدید'},
    {r:'#/panel/cheque/form/d', t:'چک پرداختی جدید'},
    {r:'#/report/lists/cheques', t:'مدیریت چک‌ها'},
    {r:'#/panel/chequebooks', t:'دسته‌چک‌ها'}]},
  {title:'کالا و خدمات', items:[
    {r:'#/panel/wares/3', t:'ایجاد و مدیریت کالا'},
    {r:'#/panel/services/3', t:'ایجاد و مدیریت خدمات'},
    {r:'#/panel/units', t:'واحدها'},
    {r:'#/panel/salePriceTypes', t:'انواع قیمت فروش'},
    {r:'#/panel/warehouses', t:'تعریف انبار'},
    {r:'#/panel/factor/form/false/fpi', t:'ثبت موجودی اول دوره'}]},
  {title:'فاکتورها', items:[
    {r:'#/panel/factor/form/false/sale', t:'ثبت فاکتور فروش'},
    {r:'#/report/lists/factors/sale', t:'لیست فاکتور فروش'},
    {r:'#/panel/factor/form/false/buy', t:'ثبت فاکتور خرید'},
    {r:'#/report/lists/factors/buy', t:'لیست فاکتور خرید'},
    {r:'#/panel/factor/form/true/sale', t:'ثبت پیش‌فاکتور'}]},
  {title:'انبار', items:[
    {r:'#/panel/factor/form/false/rc', t:'رسید انبار'},
    {r:'#/panel/factor/form/false/rs', t:'حواله انبار'},
    {r:'#/panel/factor/form/false/ia', t:'تعدیل انبار'},
    {r:'#/report/lists/inventory', t:'گزارش موجودی'}]},
  {title:'حقوق و دستمزد', items:[
    {r:'#/panel/payrollHome', t:'ماژول حقوق و دستمزد (در حال توسعه)'}]},
  {title:'گزارش‌ها', items:[
    {r:'#/report/balance/accounts', t:'تراز حساب‌ها'},
    {r:'#/report/journal', t:'دفتر روزنامه'},
    {r:'#/report/ledger', t:'دفتر معین'},
    {r:'#/report/incomeStatement', t:'سود و زیان'},
    {r:'#/report/newBalanceSheet', t:'ترازنامه'},
    {r:'#/report/inventory/ware/detailed', t:'گزارش موجودی کالا'}]},
  {title:'مودیان', items:[
    {r:'#/panel/moadian/factors', t:'مدیریت سامانه مودیان'}]},
  {title:'افزونه‌ها و بیزینس', items:[
    {r:'#/panel/package', t:'بسته فعلی و افزونه‌ها'}]},
  {title:'تنظیمات', items:[
    {r:'#/panel/users', t:'مدیریت کاربران'},
    {r:'#/panel/companies', t:'مدیریت کسب‌وکارها'},
    {r:'#/panel/financialYears', t:'سال‌های مالی'},
    {r:'#/panel/defaultAccounts', t:'حساب‌های پیش‌فرض'}]},
];

// ---------- روتینگ ----------
const ROUTES = {};

function renderMenu(active) {
  const sb = $('#sidebar');
  sb.innerHTML = '';
  sb.appendChild(el('div',{class:'brand'},'سامانه مالی لوکال'));
  MENU.forEach((grp, gi) => {
    const items = el('div',{class:'items'},
      ...grp.items.map(it=>el('a',{href:it.r, class: it.r===active?'active':''}, it.t)));
    const g = el('div',{class:'grp'},
      el('div',{class:'grp-title', onclick:()=>g.classList.toggle('open')},
        el('span',{},grp.title), el('span',{class:'arr'},'▼')),
      items);
    if (grp.items.some(it=>it.r===active)) g.classList.add('open');
    sb.appendChild(g);
  });
}

async function navigate() {
  const hash = location.hash || '#/panel/home';
  if (!localStorage.getItem('token') && !window.__logged) {
    showLogin();
    return;
  }
  $('#loginView').classList.add('hidden');
  $('#shell').classList.remove('hidden');
  renderMenu(hash);
  const view = ROUTES[hash];
  const c = $('#content');
  c.innerHTML = '';
  const crumbs = $('#crumbs');
  const title = findTitle(hash);
  crumbs.textContent = title;
  if (!view) { c.appendChild(el('div',{class:'card'}, el('h3',{},'صفحه یافت نشد'), el('div',{class:'muted'}, hash))); return; }
  try { await view(c); } catch (e) { c.appendChild(el('div',{class:'err',style:'display:block'}, e.message)); }
}

function findTitle(hash) {
  for (const g of MENU) for (const it of g.items) if (it.r===hash) return it.t;
  return hash;
}

// ---------- ورود ----------
function showLogin() {
  $('#loginView').classList.remove('hidden');
  $('#shell').classList.add('hidden');
}

$('#loginForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  try {
    const r = await api('/login', {method:'POST', body: JSON.stringify({username:$('#loginUser').value, password:$('#loginPass').value})});
    window.__logged = r.user;
    localStorage.setItem('token','1');
    toast('خوش آمدید، ' + r.user.fullName);
    $('#loginErr').classList.add('hidden');
    await loadContext();
    location.hash = '#/panel/home';
    navigate();
  } catch (err) {
    const box = $('#loginErr');
    box.textContent = err.message;
    box.classList.remove('hidden');
  }
});

$('#logoutBtn').addEventListener('click', async ()=>{
  await api('/logout');
  localStorage.removeItem('token');
  window.__logged = null;
  showLogin();
});

$('#menuToggle').addEventListener('click', ()=>$('#sidebar').classList.toggle('open'));

async function loadContext() {
  const me = await api('/me');
  window.__me = me;
  $('#whoAmI').textContent = (me.user ? me.user.fullName : '') + ' — ' + (me.company||'') + ' (' + (me.fy||'') + ')';
  const cs = await api('/companies');
  const fys = await api('/financial-years?companyId=' + (me.active.companyId||0));
  const cSel = $('#companySel'), fSel = $('#fySel');
  cSel.innerHTML = ''; fSel.innerHTML = '';
  cs.forEach(c=>cSel.appendChild(el('option',{value:c.id, selected: c.id===me.active.companyId}, c.name)));
  fys.forEach(f=>fSel.appendChild(el('option',{value:f.id, selected: f.id===me.active.fyId}, f.title)));
}

$('#companySel').addEventListener('change', async (e)=>{
  await api('/activate', {method:'POST', body: JSON.stringify({companyId:+e.target.value})});
  await loadContext(); navigate();
});
$('#fySel').addEventListener('change', async (e)=>{
  await api('/activate', {method:'POST', body: JSON.stringify({fyId:+e.target.value})});
  await loadContext(); navigate();
});

// ابزار صفحه‌ساز
function pageCard(title, ...children) {
  return el('div',{class:'card'}, el('h3',{},title), ...children);
}

function formRow(...fields) { return el('div',{class:'form-row'},...fields); }
function field(labelText, inputEl, required=false) {
  const l = el('label',{}, document.createTextNode(labelText), required?el('span',{class:'req'},' *'):'');
  const wrap = el('div',{}, l, inputEl);
  return wrap;
}
function sel(id, options, value) {
  const s = el('select',{id});
  options.forEach(o=>s.appendChild(el('option',{value:o.id}, o.name)));
  if (value) s.value = value;
  return s;
}
function txt(id, v='', type='text') { return el('input',{id, type, value: v}); }

window.__core = {api, el, money, toast, todayJ, validJ, table, badge, STATUS_FA, pageCard, formRow, field, sel, txt, $, $$};
window.ROUTES = ROUTES;
window.navigate = navigate;
window.loadContext = loadContext;
})();
