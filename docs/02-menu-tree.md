# درخت منوی کنار (Sidebar) — برچسب فارسی + مقصد

ساختار آکاردئونی سه‌سطحی. علامت `+` یعنی گروه قابل‌باز شدن، `-` یعنی آیتم قابل کلیک. مقصد با نام روتر و پارامتر.

```
+ خانه و داشبورد => 
  - خانه و داشبورد => 
  - صفحه اصلی => {"name":"Home"}
  - داشبوردهای اختصاصی => {"name":"AccountingHome"}
+ پنل کاربری => 
  - پنل کاربری => 
  - مشخصات کاربر => {"name":"Profile"}
  - گردش حساب کاربر => {"name":"UserTurnover"}
  - فاکتور ها => {"name":"SubscriptionFactorsList"}
  - کیف پول => {"name":"Wallet"}
  - مدیریت اقساط => {"name":"Installments"}
+ مالی و حسابداری => 
  - مالی و حسابداری => 
  - مدیریت حساب‌ها => {"name":"Accounts","params":{"level":3}}
  - اسناد => {"name":"SanadForm"}
  - عملیات بستن و انتقال => {"name":"Closing"}
  - مانده اول دوره => {"name":"OpeningBalance"}
+ خزانه‌داری و پرداخت‌ها => 
  - خزانه‌داری و پرداخت‌ها => 
  - دریافت‌ها و پرداخت‌ها => {"name":"TransactionForm","params":{"type":"receive"}}
  - مدیریت چک‌ها => {"name":"ChequeForm","params":{"type":"c","isPaid":false}}
  - تنخواه و حساب‌های جاری => {"name":"TransactionForm","params":{"type":"imprest"}}
+ کالا و خدمات => 
  - کالا و خدمات => 
  - ایجاد و مدیریت کالا => {"name":"Wares","params":{"level":3,"isService":true}}
  - ایجاد و مدیریت خدمات => {"name":"Services","params":{"level":3,"isService":false}}
  - گزارش فروش => {"name":"BuySaleReport","params":{"type":"sale"}}
  - ثبت موجودی اول دوره => {"name":"FactorForm","params":{"isPreFactor":false,"type":"fpi"}}
+ فاکتورها => 
  - فاکتورها => 
  - فاکتور خرید و برگشت از خرید => {"name":"FactorForm","params":{"isPreFactor":false,"type":"buy"}}
  - فاکتور فروش و برگشت از فروش => {"name":"FactorForm","params":{"isPreFactor":false,"type":"sale"}}
  - پیش فاکتور => {"name":"FactorForm","params":{"isPreFactor":true,"type":"sale"}}
+ انبار => 
  - انبار => 
  - تعریف انبار => {"name":"Warehouses"}
  - رسید و حواله => {"name":"FactorForm","params":{"type":"rc","isPreFactor":false}}
  - انتقال بین انبار ها => {"name":"TransferForm"}
  - تعدیل انبار => {"name":"AdjustmentForm","params":{"type":"ia"}}
  - انبارگردانی => {"name":"WarehouseHandlingForm"}
+ حقوق و دستمزد => 
  - حقوق و دستمزد => 
    + تنظیمات حقوق و دستمزد => 
      - تنظیمات حقوق و دستمزد => 
      - ثبت کارگاه و ردیف پیمان => {"name":"Workshop"}
      - قالب حکم کارگزینی و کسورات => {"name":"HRTemplate"}
      - معافیت مالیات حقوق => {"name":"TaxRow"}
      - حداقل های اداره کار => {"name":"MinDayPayment"}
    + اطلاعات پرسنلی و استخدامی => 
      - اطلاعات پرسنلی و استخدامی => 
      - ثبت اطلاعات پرسنلی => {"name":"Personnel"}
      - انتساب پرسنل به کارگاه => {"name":"WorkshopPersonnel"}
      - ورود پرسنل با اکسل => {"name":"ImportPersonnel"}
    + صدور حکم و قرارداد => 
      - صدور حکم و قرارداد => 
      - قرارداد => {"name":"WorkshopContract"}
      - حکم کارگزینی => {"name":"HRLetter"}
    + کارکردها و مرخصی ها => 
      - کارکردها و مرخصی ها => 
      - ثبت داده های پرسنل => {"name":"AddPersonnelData"}
    + حقوق و دستمزد ماهانه => 
      - حقوق و دستمزد ماهانه => 
      - محاسبه حقوق => {"name":"Payment"}
      - لیست حقوق => {"name":"PaymentList"}
      - لیست پرداخت => {"name":"PayList"}
    + گزارش حقوق و دستمزد => 
      - گزارش حقوق و دستمزد => 
      - گزارش کارکرد پرسنل => {"name":"PersonnelOperationTabs"}
      - گزارشات حقوق و دستمزد => {"name":"PayrollReportTabs"}
      - گزارشات مزایای پایان دوره => {"name":"EndOfSessionBenefitTabs"}
      - گزارشات  جامع پرسنل => {"name":"PersonnelReport"}
      - لیست جامع پرسنل => {"name":"PersonnelInfoList"}
+ گزارش ها => 
  - گزارش ها => 
  - گزارشات حسابداری => {"name":"AccountsCoding"}
  - تراز حساب ها => {"name":"AccountsBalanceReport"}
  - گزارش کالا و انبارها => {"name":"DetailedWareInventoryReport"}
  - سود و زیان => {"name":"IncomeStatementReport"}
  - ترازنامه => {"name":"NewBalanceSheet"}
+ افزونه‌ها و بیزینس => 
  - افزونه‌ها و بیزینس => 
  - مشاهده بسته فعلی => {"name":"UserPackage"}
  - بسته و افزونه ها => {"name":"UserUpgrade"}
+ تنظیمات => 
  - تنظیمات => 
  - مدیریت کاربران و نقش ها => {"name":"Users"}
  - مدیریت کسب و کارها => {"name":"Companies"}
  - تنظیمات مالی حسابداری => {"name":"DefaultAccounts","params":{"usage":"factor"}}
  - تنظیمات کالا و خدمات => {"name":"ConfigForm","params":{"module":"wares"}}
  - تنظیمات سیستمی و عمومی => {"name":"ConfigForm","params":{"module":"helpers"}}
  - اتصال به API => {"name":"StoreConfig"}
+ مودیان => 
  - مودیان => 
  - مدیریت سامانه مودیان => {"name":"MoadianConfig"}
```
---

## پیوست Session 3 — دسترسی سریع و آیتم‌های شرطی (از سورس)

### منوی «دسترسی سریع» نوار بالا (۱۳ لینک)
`/panel/sanad/form` · `/panel/transaction/receive` · `/panel/transaction/payment` · `/panel/factor/form/false/sale` · `/panel/factor/form/false/buy` · `/panel/cheque/form/c/false` · `/report/ledger/level3` · `/report/bill` · `/report/balance/accounts` · `/panel/accounts/3` · `/panel/accounts/3/p?showForm=true` · `/panel/accounts/tree` · `/report/inventory/ware/detailed`

### رفتارهای نوار بالا
- کلیک روی «۱۴۰۵» → صفحه `/panel/financialYears`
- کلیک روی نام کسب‌وکار → دیالوگ پروفایل کاربر (مشخصات کاربری / تغییر کلمه عبور / لیست دعوت ها / کد معرف)
- دکمه پشتیبانی → `/panel/support`

### آیتم‌های منوی شرطی (فقط با افزونه/perm — در DOM پیش‌فرض دیده نمی‌شوند)
از سورس: توزیع/بازرگانی (CommissionRanges، Visitors 0-3، Paths 0-4، Drivers، Distributors، Cars، DistributionForm)، تولید (type:"p")، داشتباشی و حمل‌ونقل (DashtbashiCars/Drivers، Drivings، Associations، LadingBillSeries، RevokeLadingBillNumber، Remittance، Lading، OilCompanyLading، LadingsReportForContractor/Driver، TransportationCommissionReport، OtherDriverPayment)، میزبان (dashboardMizban، rooms، reservation، guests، reservationsList، checkIn، checkOut) — جدول کامل با perm ها: `docs/13-extensions-permissions.md`
