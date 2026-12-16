// صفحات برنامه — بر اساس نقشه مستندات (بازطراحی اصلی)
'use strict';
const {api, el, money, toast, todayJ, validJ, table, badge, STATUS_FA, pageCard, formRow, field, sel, txt, $} = window.__core;

// ---------- داشبورد ----------
ROUTES['#/panel/home'] = async (c) => {
  const d = await api('/dashboard');
  const stats = el('div',{class:'grid'},
    stat(d.sanads,'اسناد ثبت‌شده'), stat(d.balanced,'اسناد قطعی'), stat(d.unbalanced,'اسناد غیرقطعی'),
    stat(d.factors,'فاکتورها'), stat(d.transactions,'دریافت‌ها/پرداخت‌ها'), stat(d.cheques,'چک‌ها'));
  c.appendChild(stats);
  const rows = d.lastSanads.map(sn=>el('tr',{},
    el('td',{class:'num'},String(sn.number)),
    el('td',{},sn.date),
    el('td',{},sn.desc||'—'),
    el('td',{class:'num'},money(sumIt(sn,'debit'))),
    el('td',{class:'num'},money(sumIt(sn,'credit'))),
    el('td',{},badge(STATUS_FA[sn.status], sn.status))));
  c.appendChild(pageCard('آخرین اسناد', table(['شماره عطف','تاریخ','شرح','بدهکار','بستانکار','وضعیت'], rows)));
};

function stat(v,t){ return el('div',{class:'stat'}, el('div',{class:'v money'},money(v)), el('div',{class:'t'},t)); }
function sumIt(sn,k){ return sn.items.reduce((a,b)=>a+(b[k]||0),0); }

ROUTES['#/panel/dashboard'] = ROUTES['#/panel/home'];

// ---------- حساب‌ها ----------
ROUTES['#/panel/accounts/4'] = async (c) => {
  const accs = await api('/accounts');
  const l4 = accs.filter(a=>a.Level===4);
  const rows = l4.map(a=>{
    const tr = el('tr',{},
      el('td',{class:'num'},a.code||''),
      el('td',{},a.name),
      el('td',{}, accNameOf(accs, a.parentId)),
      el('td',{}, a.nature==='debit'?'بدهکار':'بستانکار'),
      el('td',{class:'actions'},
        el('button',{class:'btn danger sm', onclick:async()=>{ if(confirm('حذف حساب؟')){ await api('/accounts/'+a.id,{method:'DELETE'}); toast('حذف شد'); navigate(); } }},'حذف')));
    return tr;
  });
  const partyOpts = accs.filter(a=>a.Level===3).map(a=>({id:a.id,name:a.name}));
  const newCode = txt('naCode'), newName = txt('naName'), newParent = sel('naParent', partyOpts), newNature = sel('naNature',[{id:'debit',name:'بدهکار'},{id:'credit',name:'بستانکار'}]);
  c.appendChild(pageCard('حساب معین جدید',
    formRow(field('کد',newCode,true), field('نام',newName,true), field('حساب کل والد',newParent,true), field('ماهیت',newNature)),
    el('div',{class:'form-actions'},
      el('button',{class:'btn primary', onclick:async()=>{
        try{
          await api('/accounts',{method:'POST',body:JSON.stringify({code:newCode.value,name:newName.value,parentId:+newParent.value,nature:newNature.value,level:4,class: parentClass(accs,+newParent.value)})});
          toast('ثبت شد'); navigate();
        }catch(e){toast(e.message,true)}
      }},'ذخیره حساب'))));
  c.appendChild(pageCard('لیست حساب‌های معین', table(['کد','نام','کل والد','ماهیت',''], rows)));
};

function accNameOf(accs,id){ const a=accs.find(x=>x.id===id); return a?a.name:'—'; }
function parentClass(accs,pid){ const a=accs.find(x=>x.id===pid); return a?a.class:1; }

// ---------- تفصیلی‌ها ----------
ROUTES['#/panel/floatAccountGroups'] = async (c) => {
  const gs = await api('/float-groups');
  const name = txt('fgName');
  const cc = el('input',{type:'checkbox',id:'fgCC'});
  c.appendChild(pageCard('گروه تفصیلی جدید', formRow(field('نام',name,true), field('مرکز هزینه', cc)),
    el('div',{class:'form-actions'}, el('button',{class:'btn primary',onclick:async()=>{await api('/float-groups',{method:'POST',body:JSON.stringify({name:name.value,isCostCenter:cc.checked})});toast('ثبت شد');navigate();}},'ذخیره'))));
  c.appendChild(pageCard('لیست گروه‌ها', table(['نام','مرکز هزینه'], gs.map(g=>el('tr',{},el('td',{},g.name),el('td',{},g.isCostCenter?'بله':'خیر'))))));
};

ROUTES['#/panel/floatAccounts'] = async (c) => {
  const [fs, gs] = await Promise.all([api('/float-accounts'), api('/float-groups')]);
  const name = txt('faName'), grp = sel('faGroup', gs.map(g=>({id:g.id,name:g.name})));
  c.appendChild(pageCard('شناور جدید', formRow(field('نام',name,true), field('گروه',grp)),
    el('div',{class:'form-actions'}, el('button',{class:'btn primary',onclick:async()=>{await api('/float-accounts',{method:'POST',body:JSON.stringify({name:name.value,groupId:+grp.value})});toast('ثبت شد');navigate();}},'ذخیره'))));
  c.appendChild(pageCard('لیست شناورها', table(['نام','گروه'], fs.map(f=>el('tr',{},el('td',{},f.name),el('td',{},accNameOf(gs.map(g=>({id:g.id,name:g.name})),f.groupId)))))));
};

// ---------- سند حسابداری ----------
let sanadItems = [];
ROUTES['#/panel/sanad/form'] = async (c) => {
  const [accs, floats] = await Promise.all([api('/accounts'), api('/float-accounts')]);
  sanadItems = [newSanadRow()];
  const date = txt('snDate', todayJ());
  const desc = txt('snDesc');
  const itemsWrap = el('div');
  const renderItems = ()=>{
    itemsWrap.innerHTML='';
    const tbl = el('table',{class:'item-table'},
      el('thead',{},el('tr',{},...['حساب (معین)','تفصیلی','بدهکار','بستانکار','شرح',''].map(h=>el('th',{},h)))));
    const tb = el('tbody');
    sanadItems.forEach((it,idx)=>{
      const accSel = sel('ia'+idx, accs.filter(a=>a.Level===4).map(a=>({id:a.id,name:(a.code||'')+' — '+a.name})), it.accountId);
      accSel.addEventListener('change',()=>it.accountId=+accSel.value);
      const flSel = sel('if'+idx, [{id:0,name:'— بدون تفصیلی —'},...floats.map(f=>({id:f.id,name:f.name}))], it.floatId);
      flSel.addEventListener('change',()=>it.floatId=+flSel.value);
      const dIn = txt('id'+idx, it.debit?money(it.debit):'', 'text');
      dIn.className='money'; dIn.addEventListener('input',()=>{it.debit=num(dIn.value); it.credit=0; cIn.value=it.credit?money(it.credit):'';});
      const cIn = txt('ic'+idx, it.credit?money(it.credit):'', 'text');
      cIn.className='money'; cIn.addEventListener('input',()=>{it.credit=num(cIn.value); it.debit=0; dIn.value=it.debit?money(it.debit):'';});
      const dsc = txt('ids'+idx, it.desc); dsc.addEventListener('input',()=>it.desc=dsc.value);
      tb.appendChild(el('tr',{},el('td',{},accSel),el('td',{},flSel),el('td',{},dIn),el('td',{},cIn),el('td',{},dsc),
        el('td',{},el('button',{class:'btn danger sm',onclick:()=>{sanadItems.splice(idx,1); if(!sanadItems.length) sanadItems.push(newSanadRow()); renderItems(); updateSum();}},'حذف'))));
    });
    tbl.appendChild(tb);
    itemsWrap.appendChild(tbl);
  };
  const sumBox = el('div');
  const updateSum = ()=>{
    const d = sanadItems.reduce((a,b)=>a+(b.debit||0),0);
    const cr = sanadItems.reduce((a,b)=>a+(b.credit||0),0);
    sumBox.innerHTML='';
    sumBox.appendChild(el('div',{class:'sumline'},'جمع بدهکار: ', el('b',{class:'money'},money(d))));
    sumBox.appendChild(el('div',{class:'sumline'},'جمع بستانکار: ', el('b',{class:'money'},money(cr))));
    sumBox.appendChild(el('div',{class:'sumline'},'تفاضل: ', el('b',{class:'money',style: Math.abs(d-cr)<0.5?'color:#1f9d55':'color:#cf3d3d'},money(Math.abs(d-cr)))), el('span',{class:'muted'}, Math.abs(d-cr)<0.5?' (متوازن)':' (نا متوازن)'));
  };
  renderItems(); updateSum();
  c.appendChild(pageCard('سند حسابداری جدید',
    formRow(field('تاریخ',date,true), field('شرح سند',desc)),
    itemsWrap, sumBox,
    el('div',{class:'form-actions'},
      el('button',{class:'btn ghost',onclick:()=>{sanadItems.push(newSanadRow());renderItems();updateSum();}},'افزودن ردیف'),
      el('button',{class:'btn primary',onclick:async()=>{
        if(!validJ(date.value)){toast('تاریخ نامعتبر است',true);return;}
        try{
          const r = await api('/sanads',{method:'POST',body:JSON.stringify({date:date.value,desc:desc.value,items:sanadItems.filter(i=>i.accountId)})});
          toast('سند '+r.number+' ثبت شد — '+STATUS_FA[r.status]);
          sanadItems=[newSanadRow()]; navigate();
        }catch(e){toast(e.message,true)}
      }},'ثبت سند'))));
};

function newSanadRow(){ return {accountId:0,floatId:0,debit:0,credit:0,desc:''}; }
function num(s){ return parseFloat(String(s).replace(/,/g,''))||0; }

// ---------- لیست اسناد ----------
let sanadTab='final';
ROUTES['#/report/lists/sanads'] = async (c) => {
  const tabs = el('div',{class:'tabs'},...['final','draft','void'].map(st=>
    el('button',{class:'tab'+(sanadTab===st?' active':''),onclick:()=>{sanadTab=st;navigate();}}, STATUS_FA[st])));
  const sanads = (await api('/sanads?status='+sanadTab));
  const rows = sanads.map(sn=>el('tr',{},
    el('td',{class:'num'},String(sn.number)),
    el('td',{},sn.date), el('td',{},sn.desc||'—'),
    el('td',{class:'num'},money(sumIt(sn,'debit'))),
    el('td',{},badge(STATUS_FA[sn.status],sn.status)),
    el('td',{},sn.isAuto?badge('خودکار','pending'):''),
    el('td',{class:'actions'},
      sn.status!=='final'?el('button',{class:'btn ok sm',onclick:async()=>{await api('/sanads/'+sn.id+'/finalize',{method:'POST'});toast('قطعی شد');navigate();}},'قطعی‌کردن'):null,
      sn.status!=='void'?el('button',{class:'btn danger sm',onclick:async()=>{if(confirm('لغو سند؟')){await api('/sanads/'+sn.id+'/void',{method:'POST'});navigate();}}},'لغو'):null)));
  c.appendChild(tabs);
  c.appendChild(pageCard('اسناد', table(['شماره عطف','تاریخ','شرح','بدهکار','جمع','وضعیت','منشأ',''], rows)));
};

// ---------- فاکتورها ----------
let factorLines = [];
ROUTES['#/panel/factor/form/false/sale'] = ()=>factorForm(c => c, 'sale');
ROUTES['#/panel/factor/form/false/buy'] = ()=>factorForm(c=>c,'buy');
ROUTES['#/panel/factor/form/false/rc']  = ()=>factorForm(c=>c,'rc');
ROUTES['#/panel/factor/form/false/rs']  = ()=>factorForm(c=>c,'rs');
ROUTES['#/panel/factor/form/false/ia']  = ()=>factorForm(c=>c,'ia');
ROUTES['#/panel/factor/form/false/fpi'] = ()=>factorForm(c=>c,'fpi');
ROUTES['#/panel/factor/form/true/sale'] = ()=>factorForm(c=>c,'sale',true);

async function factorForm(_, type, isPre=false) {
  const c = $('#content'); c.innerHTML='';
  const [wares, parties, whs] = await Promise.all([
    api('/wares'+(type==='rc'||type==='rs'||type==='ia'||type==='fpi'?'?isService=false':'')),
    api('/accounts?level=4'),
    api('/warehouses')]);
  const isStock = ['rc','rs','ia','fpi'].includes(type);
  factorLines = [newLine()];
  const title = (isPre?'پیش‌فاکتور ':'')+factorTypeTitle(type);
  const date = txt('fDate', todayJ());
  const party = sel('fParty', [{id:0,name:'— انتخاب طرف حساب —'},...parties.filter(p=>!p.code||true).map(p=>({id:p.id,name:(p.code||'')+' — '+p.name}))]);
  const hasTax = el('input',{type:'checkbox',id:'fTax'});
  const desc = txt('fDesc');
  const visitor = txt('fVisitor');
  const itemsWrap = el('div'), sumBox = el('div');
  const renderItems = ()=>{
    itemsWrap.innerHTML='';
    const heads = ['#','کالا','واحد','انبار','تعداد','قیمت واحد','مبلغ تخفیف','جمع کل','توضیحات',''];
    const tbl = el('table',{class:'item-table'}, el('thead',{},el('tr',{},...heads.map(h=>el('th',{},h)))));
    const tb = el('tbody');
    factorLines.forEach((l,idx)=>{
      const wSel = sel('fw'+idx, wares.filter(x=>!x.isService || !isStock).map(x=>({id:x.id,name:x.name+(x.code?' ('+x.code+')':'')})), l.wareId);
      wSel.addEventListener('change',()=>{ l.wareId=+wSel.value; const w=wares.find(x=>x.id===l.wareId); if(w){ l.unitName = unitName(w.unitId); l.price = w.salePrice||w.buyPrice||0; renderItems(); updateSum(); }});
      const uIn = txt('fu'+idx, l.unitName); uIn.addEventListener('input',()=>l.unitName=uIn.value);
      const whSel = sel('fh'+idx, whs.map(w=>({id:w.id,name:w.name})), l.warehouseId||1);
      whSel.addEventListener('change',()=>l.warehouseId=+whSel.value);
      const qIn = txt('fq'+idx, l.qty?String(l.qty):'1','number'); qIn.addEventListener('input',()=>{l.qty=num(qIn.value);updateSum();});
      const pIn = txt('fp'+idx, l.price?money(l.price):'', 'text'); pIn.className='money';
      pIn.addEventListener('input',()=>{l.price=num(pIn.value);updateSum();});
      const discIn = txt('fd'+idx, l.discount?money(l.discount):'', 'text'); discIn.className='money';
      discIn.addEventListener('input',()=>{l.discount=num(discIn.value);updateSum();renderItems();});
      const dsc = txt('fx'+idx, l.desc); dsc.addEventListener('input',()=>l.desc=dsc.value);
      const after = l.qty*l.price - l.discount;
      tb.appendChild(el('tr',{},
        el('td',{},String(idx+1)),
        el('td',{},wSel),
        el('td',{},uIn),
        el('td',{},whSel),
        el('td',{},qIn),
        el('td',{},pIn),
        el('td',{},discIn),
        el('td',{class:'money num'},money(after)),
        el('td',{},dsc),
        el('td',{},el('button',{class:'btn danger sm',onclick:()=>{factorLines.splice(idx,1); if(!factorLines.length) factorLines=[newLine()]; renderItems(); updateSum();}},'حذف'))));
    });
    tbl.appendChild(tb);
    itemsWrap.appendChild(tbl);
  };
  const updateSum = ()=>{
    const total = factorLines.reduce((a,l)=>a+(l.qty*l.price-(l.discount||0)),0);
    const tax = hasTax.checked && type==='sale' ? total*0.10 : 0;
    sumBox.innerHTML='';
    sumBox.appendChild(el('div',{class:'sumline'},'جمع کل: ', el('b',{class:'money'},money(total))));
    if(type==='sale') sumBox.appendChild(el('div',{class:'sumline'},'مالیات و عوارض (10%): ', el('b',{class:'money'},money(tax))));
    sumBox.appendChild(el('div',{class:'sumline'},'مبلغ نهایی: ', el('b',{class:'money',style:'color:#1668b0;font-size:15px'},money(total+tax))));
  };
  hasTax.addEventListener('change', updateSum);
  renderItems(); updateSum();
  c.appendChild(pageCard(title,
    formRow(
      field('شماره', el('input',{value:'خودکار',disabled:true})),
      field('تاریخ',date,true),
      isStock?null:field('طرف حساب',party,true),
      isStock?null:field('ویزیتور',visitor),
      type==='sale'?field('فاکتور مالیات دارد',hasTax):null,
      field('شرح',desc)),
    itemsWrap, sumBox,
    el('div',{class:'form-actions'},
      el('button',{class:'btn ghost',onclick:()=>{factorLines.push(newLine());renderItems();updateSum();}},'افزودن ردیف'),
      el('button',{class:'btn danger ghost sm',onclick:()=>{factorLines=[newLine()];renderItems();updateSum();}},'حذف همه ردیف‌ها'),
      el('button',{class:'btn primary',onclick:async()=>{
        if(!validJ(date.value)){toast('تاریخ نامعتبر است',true);return;}
        if(!isStock && !party.value){toast('طرف حساب را انتخاب کنید',true);return;}
        try{
          const pl = factorLines.filter(l=>l.wareId && l.qty>0);
          if(!pl.length){toast('حداقل یک ردیف کامل کنید',true);return;}
          const p = parties.find(x=>x.id===+party.value);
          const r = await api('/factors',{method:'POST',body:JSON.stringify({
            type, isPre, date:date.value, partyId:+party.value, partyName:p?p.name:'',
            visitor:visitor.value, hasTax:hasTax.checked, desc:desc.value, lines:pl.map(l=>({...l, price:num(l.price), discount:num(l.discount)}))})});
          toast(factorTypeTitle(type)+' '+r.number+' ثبت شد' + (r.sanadId?' — سند '+r.number+' ایجاد شد':''));
          factorLines=[newLine()];
          location.hash = isPre ? '#/report/lists/factors/sale' : listRouteFor(type);
        }catch(e){toast(e.message,true)}
      }},'ثبت'))));
}

function newLine(){ return {wareId:0,wareName:'',unitName:'عدد',warehouseId:1,qty:1,price:0,discount:0,desc:''}; }
function unitName(id){ const m={1:'عدد',2:'کیلوگرم',3:'متر'}; return m[id]||'عدد'; }
function factorTypeTitle(t){ return {sale:'فاکتور فروش',buy:'فاکتور خرید',rc:'رسید انبار',rs:'حواله انبار',ia:'تعدیل انبار',fpi:'موجودی اول دوره'}[t]||'فاکتور'; }
function listRouteFor(t){ return {sale:'#/report/lists/factors/sale',buy:'#/report/lists/factors/buy',rc:'#/report/lists/inventory',rs:'#/report/lists/inventory',ia:'#/report/lists/inventory',fpi:'#/report/lists/inventory'}[t]||'#/panel/home'; }

// لیست فاکتورها
let factorTabType='sale';
ROUTES['#/report/lists/factors/sale'] = ()=>factorList('sale');
ROUTES['#/report/lists/factors/buy']  = ()=>factorList('buy');
async function factorList(type) {
  const c = $('#content'); c.innerHTML='';
  const factors = await api('/factors?type='+type+'&isPre=false');
  const rows = factors.map(f=>el('tr',{},
    el('td',{class:'num'},String(f.number)),
    el('td',{},f.date),
    el('td',{},f.partyName||'—'),
    el('td',{class:'num'},money(f.total)),
    el('td',{class:'num'},money(f.taxAmount)),
    el('td',{class:'num'},money(f.net)),
    el('td',{}, f.canceled?badge('لغو شده','void'): (f.sanadId?badge('سند ثبت شد','final'):badge('بدون سند','draft'))),
    el('td',{class:'actions'},
      !f.canceled?el('button',{class:'btn danger sm',onclick:async()=>{if(confirm('لغو فاکتور؟ (سند خودکار باطل می‌شود)')){await cancelFactor(f.id);navigate();}}},'لغو'):null)));
  c.appendChild(pageCard('لیست '+factorTypeTitle(type), table(['شماره','تاریخ','طرف حساب','جمع کل','مالیات','مبلغ نهایی','وضعیت',''], rows)));
}
async function cancelFactor(id){ try{ await api('/factors/'+id+'/cancel',{method:'POST'}); toast('لغو شد'); }catch(e){toast(e.message,true);} }

// ---------- دریافت/پرداخت ----------
function txnForm(type) { return async (c) => {
  const treasuries = await api('/accounts?level=4');
  const parties = await api('/accounts?level=4');
  const date = txt('tDate', todayJ());
  const amount = txt('tAmount', '', 'number');
  const trSel = sel('tTr', treasuries.filter(a=>a.code.startsWith('110')).map(a=>({id:a.id,name:a.name})));
  const pSel = sel('tParty', [{id:0,name:'— طرف حساب —'},...parties.map(a=>({id:a.id,name:(a.code||'')+' — '+a.name}))]);
  const method = sel('tMethod', [{id:'cash',name:'نقدی'},{id:'transfer',name:'انتقال بانکی'},{id:'cheque',name:'چک'}]);
  const desc = txt('tDesc');
  c.appendChild(pageCard(type==='receive'?'دریافت جدید':'پرداخت جدید',
    formRow(field('تاریخ',date,true), field('مبلغ (ریال)',amount,true), field('حساب خزانه',trSel,true), field('طرف حساب',pSel,true), field('روش',method), field('شرح',desc)),
    el('div',{class:'form-actions'},
      el('button',{class:'btn primary',onclick:async()=>{
        if(!validJ(date.value)){toast('تاریخ نامعتبر است',true);return;}
        if(num(amount.value)<=0){toast('مبلغ را وارد کنید',true);return;}
        try{
          const p = parties.find(x=>x.id===+pSel.value);
          const r = await api('/transactions',{method:'POST',body:JSON.stringify({type,date:date.value,treasuryId:+trSel.value,treasuryName:trSel.options[trSel.selectedIndex].text,partyId:+pSel.value,partyName:p?p.name:'',amount:num(amount.value),method:method.options[method.selectedIndex].text,desc:desc.value})});
          toast((type==='receive'?'دریافت':'پرداخت')+' '+r.number+' ثبت شد — سند خودکار ایجاد شد');
          amount.value=''; desc.value='';
        }catch(e){toast(e.message,true)}
      }},'ثبت'))));
  const list = await api('/transactions?type='+type);
  c.appendChild(pageCard('لیست', table(['شماره','تاریخ','خزانه','طرف حساب','مبلغ','روش','شرح'], list.map(t=>el('tr',{},
    el('td',{class:'num'},String(t.number)), el('td',{},t.date), el('td',{},t.treasuryName||''), el('td',{},t.partyName||''),
    el('td',{class:'num'},money(t.amount)), el('td',{},t.method||''), el('td',{},t.desc||''))))));
  };
}
ROUTES['#/panel/transaction/receive'] = txnForm('receive');
ROUTES['#/panel/transaction/pay'] = txnForm('pay');

ROUTES['#/report/lists/transactions'] = async (c) => {
  const list = await api('/transactions');
  c.appendChild(pageCard('دریافت‌ها و پرداخت‌ها', table(['نوع','شماره','تاریخ','طرف حساب','مبلغ','روش'],
    list.map(t=>el('tr',{},el('td',{},t.type==='receive'?'دریافت':'پرداخت'),el('td',{class:'num'},String(t.number)),el('td',{},t.date),el('td',{},t.partyName||''),el('td',{class:'num'},money(t.amount)),el('td',{},t.method||''))))));
};

// ---------- چک‌ها ----------
let chequeKind='c';
ROUTES['#/panel/cheque/form/c'] = ()=>chequeForm('c');
ROUTES['#/panel/cheque/form/d'] = ()=>chequeForm('d');
async function chequeForm(kind) {
  const c = $('#content'); c.innerHTML='';
  chequeKind = kind;
  const parties = await api('/accounts?level=4');
  const number = txt('cNum'), bank = txt('cBank','بانک ملت'), due = txt('cDue', todayJ()), amount = txt('cAmount','','number');
  const pSel = sel('cParty', [{id:0,name:'— طرف حساب —'},...parties.map(a=>({id:a.id,name:(a.code||'')+' — '+a.name}))]);
  c.appendChild(pageCard(kind==='c'?'چک دریافتی جدید':'چک پرداختی جدید',
    formRow(field('شماره چک',number,true), field('بانک',bank), field('سررسید',due,true), field('مبلغ (ریال)',amount,true), field('طرف حساب',pSel,true)),
    el('div',{class:'form-actions'},
      el('button',{class:'btn primary',onclick:async()=>{
        if(!validJ(due.value)){toast('سررسید نامعتبر است',true);return;}
        try{
          const p = parties.find(x=>x.id===+pSel.value);
          await api('/cheques',{method:'POST',body:JSON.stringify({kind,number:number.value,bank:bank.value,dueDate:due.value,amount:num(amount.value),partyId:+pSel.value,partyName:p?p.name:''})});
          toast('چک ثبت شد'); navigate();
        }catch(e){toast(e.message,true)}
      }},'ثبت چک'))));
  await chequeListSection(c, kind);
}
async function chequeListSection(c, kind) {
  const list = await api('/cheques?kind='+kind);
  const nextStatus = {in_progress:[['collected','وصول'],['bounced','برگشتی']], spent:[['collected','وصول'],['bounced','برگشتی']], bounced:[['dishonored','خلاف وعده'],['collected','وصول شد']], dishonored:[], collected:[]};
  const rows = list.map(ch=>el('tr',{},
    el('td',{class:'num'},ch.number), el('td',{},ch.bank||''), el('td',{},ch.dueDate),
    el('td',{class:'num'},money(ch.amount)), el('td',{},ch.partyName||''),
    el('td',{},badge(STATUS_FA[ch.status],ch.status)),
    el('td',{class:'actions'}, ...(nextStatus[ch.status]||[]).map(([st,lab])=>
      el('button',{class:'btn ok sm',onclick:async()=>{await api('/cheques/'+ch.id+'/status',{method:'POST',body:JSON.stringify({status:st})});toast('وضعیت تغییر کرد');navigate();}},lab)))));
  c.appendChild(pageCard('لیست چک‌ها', table(['شماره','بانک','سررسید','مبلغ','طرف حساب','وضعیت','عملیات'], rows)));
}
ROUTES['#/report/lists/cheques'] = async (c) => {
  const cD = el('div'), cC = el('div');
  c.appendChild(pageCard('چک‌های دریافتی', el('div')));
  c.lastChild.appendChild(el('div',{id:'ccw'}));
  await chequeListSection(c.lastChild, 'c');
  c.appendChild(pageCard('چک‌های پرداختی', el('div')));
  await chequeListSection(c.lastChild, 'd');
};
ROUTES['#/panel/chequebooks'] = async (c) => {
  const list = await api('/cheques');
  const bySeries = {};
  list.forEach(ch=>{ bySeries[ch.bank||'بدون بانک'] = (bySeries[ch.bank||'بدون بانک']||0)+1; });
  c.appendChild(pageCard('دسته‌چک‌ها', el('div',{class:'muted'},'دسته‌چک‌های تعریف‌شده در نسخه اول با ثبت چک‌ها ادغام شده است.')));
  c.appendChild(pageCard('چک‌ها به تفکیک بانک', table(['بانک','تعداد'], Object.entries(bySeries).map(([b,n])=>el('tr',{},el('td',{},b),el('td',{class:'num'},String(n)))))));
};

// ---------- کالا و خدمات ----------
async function wareForm(c, isService) {
  const units = await api('/units');
  const code = txt('wCode'), name = txt('wName'), bp = txt('wBuy','','number'), sp = txt('wSale','','number'), ms = txt('wMin','','number');
  const uSel = sel('wUnit', units.map(u=>({id:u.id,name:u.name})));
  c.appendChild(pageCard(isService?'خدمت جدید':'کالای جدید',
    formRow(field('کد',code), field('نام',name,true), field('واحد',uSel),
      isService?null:field('قیمت خرید (ریال)',bp), field('قیمت فروش (ریال)',sp), isService?null:field('حداقل موجودی',ms)),
    el('div',{class:'form-actions'}, el('button',{class:'btn primary',onclick:async()=>{
      try{
        await api('/wares',{method:'POST',body:JSON.stringify({code:code.value,name:name.value,isService,unitId:+uSel.value,buyPrice:num(bp.value),salePrice:num(sp.value),minStock:num(ms.value),level:4})});
        toast('ثبت شد'); navigate();
      }catch(e){toast(e.message,true)}
    }},'ذخیره'))));
  const list = await api('/wares'+(isService?'?isService=true':'?isService=false'));
  c.appendChild(pageCard('لیست', table(['کد','نام','واحد','قیمت خرید','قیمت فروش','حداقل موجودی',''], list.map(w=>el('tr',{},
    el('td',{},w.code||''), el('td',{},w.name), el('td',{},unitName(w.unitId)),
    el('td',{class:'num'},money(w.buyPrice)), el('td',{class:'num'},money(w.salePrice)), el('td',{class:'num'},money(w.minStock)),
    el('td',{},el('button',{class:'btn danger sm',onclick:async()=>{if(confirm('حذف؟')){await api('/wares/'+w.id,{method:'DELETE'});navigate();}}},'حذف')))))));
}
ROUTES['#/panel/wares/3'] = async (c)=>wareForm(c,false);
ROUTES['#/panel/services/3'] = async (c)=>wareForm(c,true);

ROUTES['#/panel/units'] = simpleDefPage('units','واحد');
ROUTES['#/panel/salePriceTypes'] = simpleDefPage('sale-price-types','نوع قیمت فروش');
function simpleDefPage(ep,title) {
  return async (c)=>{
    const list = await api('/'+ep);
    const name = txt('sdName');
    c.appendChild(pageCard(title+' جدید', formRow(field('نام',name,true)),
      el('div',{class:'form-actions'}, el('button',{class:'btn primary',onclick:async()=>{await api('/'+ep,{method:'POST',body:JSON.stringify({name:name.value})});navigate();}},'ذخیره'))));
    c.appendChild(pageCard('لیست', table(['نام'], list.map(x=>el('tr',{},el('td',{},x.name))))));
  };
}
ROUTES['#/panel/warehouses'] = async (c)=>{
  const list = await api('/warehouses');
  const name = txt('whName'), clerk = txt('whClerk');
  c.appendChild(pageCard('انبار جدید', formRow(field('نام',name,true), field('انبارگردان',clerk)),
    el('div',{class:'form-actions'}, el('button',{class:'btn primary',onclick:async()=>{await api('/warehouses',{method:'POST',body:JSON.stringify({name:name.value,clerk:clerk.value})});navigate();}},'ذخیره'))));
  c.appendChild(pageCard('لیست انبارها', table(['نام','انبارگردان'], list.map(x=>el('tr',{},el('td',{},x.name),el('td',{},x.clerk||'—'))))));
};

// ---------- گزارش‌ها ----------
ROUTES['#/report/balance/accounts'] = async (c) => {
  const rows = await api('/reports/balances');
  const l3 = rows.filter(r=>r.level===3||r.level===4);
  c.appendChild(pageCard('تراز حساب‌ها', table(['کد','نام','بدهکار','بستانکار','مانده'], l3.map(r=>el('tr',{},
    el('td',{class:'num'},r.code), el('td',{},r.name),
    el('td',{class:'num'},money(r.debit)), el('td',{class:'num'},money(r.credit)),
    el('td',{class:'num',style:r.balance>=0?'':'color:#cf3d3d'},money(r.balance)))))));
};
ROUTES['#/report/journal'] = async (c) => {
  const sanads = await api('/reports/journal');
  const tb = el('tbody');
  sanads.filter(s=>s.status!=='void').forEach(sn=>{
    tb.appendChild(el('tr',{style:'background:#f0f4fa'},el('td',{colspan:'7'},'سند '+sn.number+' — '+sn.date+' — '+(sn.desc||'')+' — '+STATUS_FA[sn.status])));
    sn.items.forEach(it=>tb.appendChild(el('tr',{},
      el('td',{},it.accountName), el('td',{},it.floatName||'—'), el('td',{class:'num'},money(it.debit)),
      el('td',{class:'num'},money(it.credit)), el('td',{},it.desc||''), el('td'), el('td'))));
  });
  const heads = ['حساب','تفصیلی','بدهکار','بستانکار','شرح','',''];
  const headRow = el('tr',{}, ...heads.map(h=>el('th',{},h)));
  const t = el('table',{class:'tbl'});
  t.appendChild(el('thead',{}, headRow));
  t.appendChild(tb);
  c.appendChild(pageCard('دفتر روزنامه', t));
};
ROUTES['#/report/ledger'] = async (c) => {
  const accs = await api('/accounts?level=4');
  const accSel = sel('lgAcc', accs.map(a=>({id:a.id,name:(a.code||'')+' — '+a.name})));
  const box = el('div');
  const run = async ()=>{
    const sanads = await api('/reports/journal');
    box.innerHTML='';
    let bal=0;
    const rows = [];
    sanads.filter(s=>s.status!=='void').forEach(sn=>sn.items.filter(i=>i.accountId===+accSel.value).forEach(it=>{
      bal += (it.debit||0)-(it.credit||0);
      rows.push(el('tr',{},el('td',{class:'num'},String(sn.number)),el('td',{},sn.date),el('td',{},sn.desc||''),
        el('td',{class:'num'},money(it.debit)),el('td',{class:'num'},money(it.credit)),el('td',{class:'num',style:bal>=0?'':'color:#cf3d3d'},money(bal))));
    }));
    box.appendChild(table(['شماره سند','تاریخ','شرح','بدهکار','بستانکار','مانده'], rows));
  };
  accSel.addEventListener('change',run);
  c.appendChild(pageCard('دفتر معین', formRow(field('حساب',accSel)), box));
  run();
};
function simpleReportTable(rowsData) {
  return table(['عنوان','مبلغ'], rowsData.map(x=>el('tr',{},el('td',{},x.name),el('td',{class:'num'},money(x.amount)))));
}
ROUTES['#/report/incomeStatement'] = async (c) => {
  const r = await api('/reports/income');
  const grid = el('div',{class:'grid'}, stat(r.totalIncome,'جمع درآمد'), stat(r.totalExpense,'جمع هزینه'), stat(r.profit,'سود (زیان) دوره'));
  const cardIn = pageCard('درآمدها', simpleReportTable(r.incomes));
  const cardEx = pageCard('هزینه‌ها', simpleReportTable(r.expenses));
  c.appendChild(pageCard('صورت سود و زیان', grid));
  c.appendChild(cardIn);
  c.appendChild(cardEx);
};
ROUTES['#/report/newBalanceSheet'] = async (c) => {
  const r = await api('/reports/balance-sheet');
  const grid = el('div',{class:'grid'}, stat(r.totalAssets,'جمع دارایی‌ها'), stat(r.totalLiabilities,'جمع بدهی‌ها'), stat(r.totalEquity,'جمع سرمایه'));
  c.appendChild(pageCard('ترازنامه', grid));
  c.appendChild(pageCard('دارایی‌ها', simpleReportTable(r.assets)));
  c.appendChild(pageCard('بدهی‌ها و سرمایه', simpleReportTable([...r.liabilities, ...r.equity])));
};
let invWh = 0;
ROUTES['#/report/lists/inventory'] = ROUTES['#/report/inventory/ware/detailed'] = async (c) => {
  const whs = await api('/warehouses');
  const wSel = sel('invWh', [{id:0,name:'همه انبارها'},...whs.map(w=>({id:w.id,name:w.name}))], String(invWh));
  wSel.addEventListener('change',()=>{invWh=+wSel.value;navigate();});
  const rows = await api('/reports/inventory?warehouseId='+invWh);
  const total = rows.reduce((a,b)=>a+b.value,0);
  const foot = el('tr',{style:'font-weight:800'},el('td',{colspan:'5'},'جمع ارزش موجودی'),el('td',{class:'num'},money(total)));
  const tbl = table(['کد','کالا','واحد','موجودی','قیمت فروش','ارزش'], rows.map(r=>el('tr',{},
      el('td',{},r.code||''), el('td',{},r.name), el('td',{},r.unit), el('td',{class:'num'},money(r.qty)),
      el('td',{class:'num'},money(r.salePrice)), el('td',{class:'num'},money(r.value)))));
  tbl.appendChild(el('tfoot',{}, foot));
  c.appendChild(pageCard('گزارش موجودی کالا', formRow(field('انبار',wSel))));
  c.appendChild(pageCard('کالاها', tbl));
};

// ---------- بستن/افتتاحیه ----------
ROUTES['#/panel/closing'] = async (c) => {
  c.appendChild(pageCard('عملیات بستن و انتقال', el('div',{class:'muted'},'در نسخه اول بازطراحی، عملیات بستن سال با تهیه گزارش‌های سود و زیان و ترازنامه قابل انجام است. بستن خودکار در نسخه بعد اضافه می‌شود.')));
};
ROUTES['#/panel/opening-balance'] = async (c) => {
  const parties = await api('/accounts?level=4');
  const accSel = sel('obAcc', parties.map(a=>({id:a.id,name:(a.code||'')+' — '+a.name})));
  const amt = txt('obAmt','','number');
  const isD = el('input',{type:'checkbox'});
  c.appendChild(pageCard('مانده اول دوره (سند افتتاحیه)',
    formRow(field('حساب',accSel,true), field('مبلغ',amt,true), field('بدهکار است',isD)),
    el('div',{class:'form-actions'}, el('button',{class:'btn primary',onclick:async()=>{
      const today = todayJ();
      const v = num(amt.value);
      const items = isD.checked ? [{accountId:+accSel.value,debit:v,credit:0,desc:'مانده اول دوره'},{accountId:9106,debit:0,credit:v,desc:'افتتاحیه'}] : [{accountId:+accSel.value,debit:0,credit:v,desc:'مانده اول دوره'},{accountId:9106,debit:v,credit:0,desc:'افتتاحیه'}];
      try{ const r = await api('/sanads',{method:'POST',body:JSON.stringify({date:today,desc:'سند افتتاحیه — مانده اول دوره',items})}); toast('سند افتتاحیه ثبت شد'); }catch(e){toast(e.message,true)}
    }},'ثبت سند افتتاحیه'))));
};

// ---------- تنظیمات ----------
ROUTES['#/panel/users'] = simpleDefPage('users','کاربر');
ROUTES['#/panel/companies'] = async (c) => {
  const list = await api('/companies');
  const name = txt('coName');
  c.appendChild(pageCard('کسب‌وکار جدید', formRow(field('نام',name,true)),
    el('div',{class:'form-actions'}, el('button',{class:'btn primary',onclick:async()=>{await api('/companies',{method:'POST',body:JSON.stringify({name:name.value})});navigate();}},'ذخیره'))));
  c.appendChild(pageCard('کسب‌وکارهای من', table(['نام'], list.map(x=>el('tr',{},el('td',{},x.name))))));
};
ROUTES['#/panel/financialYears'] = async (c) => {
  const me = await api('/me');
  const list = await api('/financial-years?companyId='+(me.active.companyId||0));
  const title = txt('fyTitle');
  const sd = txt('fyStart', todayJ());
  c.appendChild(pageCard('سال مالی جدید', formRow(field('عنوان',title,true), field('تاریخ شروع',sd)),
    el('div',{class:'form-actions'}, el('button',{class:'btn primary',onclick:async()=>{await api('/financial-years',{method:'POST',body:JSON.stringify({title:title.value,startDate:sd.value})});navigate();}},'ذخیره'))));
  c.appendChild(pageCard('سال‌های مالی', table(['عنوان','شروع',''], list.map(x=>el('tr',{},el('td',{},x.title),el('td',{},x.startDate),
    el('td',{}, el('button',{class:'btn ok sm',onclick:async()=>{await api('/activate',{method:'POST',body:JSON.stringify({fyId:x.id})});await loadContext();navigate();toast('سال فعال شد');}},'فعال‌سازی')))))));
};
ROUTES['#/panel/defaultAccounts'] = async (c) => {
  const accs = await api('/accounts?level=4');
  c.appendChild(pageCard('حساب‌های پیش‌فرض', el('div',{class:'muted'},'نگاشت رویدادها به حساب‌ها (فروش، خرید، دریافت، پرداخت) در فایل داده تنظیم شده است. ویرایش گرافیکی در نسخه بعد.')));
};

// ---------- پوسته‌های ماژول‌های بعدی ----------
ROUTES['#/panel/payrollHome'] = stubPage('ماژول حقوق و دستمزد','این ماژول طبق نقشه (کارگاه، پرسنل، حکم کارگزینی، کارکرد، لیست حقوق) در نسخه بعد پیاده‌سازی می‌شود.');
ROUTES['#/panel/moadian/factors'] = async (c) => {
  const factors = await api('/factors?type=sale&isPre=false');
  const queue = factors.filter(f=>f.sanadId);
  c.appendChild(pageCard('سامانه مودیان (شبیه‌سازی محلی)',
    el('div',{class:'muted'},'فاکتورهای فروش ثبت‌شده در صف ارسال قرار می‌گیرند. در نسخه آفلاین ارسال واقعی انجام نمی‌شود؛ ساختار رابط مطابق نقشه مستند شده است.')),
    pageCard('فاکتورهای فروش در صف', table(['شماره','تاریخ','طرف حساب','مبلغ نهایی','صف مودیان'],
      queue.map(f=>el('tr',{},el('td',{class:'num'},String(f.number)),el('td',{},f.date),el('td',{},f.partyName||''),el('td',{class:'num'},money(f.net)),el('td',{},badge('در انتظار ارسال','pending')))))));
};
ROUTES['#/panel/package'] = stubPage('بسته و افزونه‌ها','در نسخه آفلاین این صفحه نمایشی است.');
function stubPage(title, text) {
  return async (c)=>{ c.appendChild(pageCard(title, el('div',{class:'muted'},text))); };
}

// شروع
window.addEventListener('hashchange', navigate);
window.addEventListener('DOMContentLoaded', async ()=>{
  try { const me = await api('/me'); if (me.user) { window.__logged = me.user; await loadContext(); } } catch(e) {}
  navigate();
});
