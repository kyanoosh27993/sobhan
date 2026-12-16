# ۱۳ — افزونه‌ها، دسترسی‌ها و روابط سورس (نقشه کامل برای بازسازی)

> منبع این سند: تحلیل باندل اصلی `app.js` (۲.۹۷MB — همه صفحات داخل آن هستند) + ۸۴ chunk + vendors.
> فایل‌های خام: `raw/menu_source_assoc.json`، `raw/route_chunk_map.json`، `raw/chunk_routes.json`، `raw/source_endpoint_paths.json`، `raw/source_mining_api_nav.json`، `raw/source_permissions_list.json`، `raw/route_module_relations.json`، `raw/route_module_relations.json`، `raw/js/*` (هر ۸۷ فایل).

---

## ۱) لیست کامل افزونه‌ها (extensionName) — ۳۹ مورد

دسترسی به هر صفحه/گروه منو ممکن است مشروط به افزونه باشد. کدهای افزونه که در سورس به `extensionName` چسبیده‌اند:

```
ACCOUNTING_DASHBOARD, ACCOUNTS_TREE, ACCOUNT_BALANCE, ALL_WAREHOUSES_INVENTORY,
ALL_WARES_INVENTORY, BAZARGANI_DASHBOARD, BUY_REPORT, CONSUMPTION_WARE_FACTOR,
CONTRARY_NATURE_ACCOUNTS, CREATE_NEW_CHEQUE, CREATE_NEW_IMPREST, DASHTEBASHI,
DONT_SHOW, EIGHT_LEVEL_ACCOUNTING, FORM_VERIFIERS, GENERAL_INCOME_STATEMENT,
GROUP_PRICE_CHANGE, INVENTORY_CLERK, JOURNAL_REPORT, MIZBAN, MOADIAN, PAYROLL,
PRE_FACTOR, PROFESSIONAL_REPORT, RECEIPT_AND_REMITTANCE, REMINDER,
REPORT_DASHBOARD, ROLES, SALE_REPORT, SEND_MESSAGE, SORATHESAB_TAFSILI,
TRANSACTION, WAREHOUSE_DASHBOARD, WAREHOUSE_INVENTORY, WAREHOUSE_RECEIPT_AND_REMITTANCE,
WAREHOUSE_TRANSFER, WARE_IMPORT, WARE_TREE, WOOCOMMERCE_API
```

مپ فارسی (از UI): MIZBAN = میزبان (هتل‌داری)، MOADIAN = مودیان، PAYROLL = حقوق و دستمزد، WARE_TREE/WARE_IMPORT = درخت/ورود کالا، PRE_FACTOR = پیش‌فاکتور، TRANSACTION = دریافت/پرداخت، ROLES = نقش‌ها، BAZARGANI_DASHBOARD = داشبورد بازرگانی، DASHTEBASHI = داشتباشی (حمل‌ونقل شهری)، WOOCOMMERCE_API = اتصال ووکامرس، INVENTORY_CLERK = انبارگردان، REMINDER = یادآور، SEND_MESSAGE = ارسال پیام، FORM_VERIFIERS = تاییدکننده‌های فرم، EIGHT_LEVEL_ACCOUNTING = حسابداری ۸ سطحی، SORATHESAB_TAFSILI = صورت حساب تفصیلی.

## ۲) کلیدهای دسترسی (perm) — ۷۶ مورد

همه صفحه‌های منو با `perm` محافظت می‌شوند. لیست کامل با تعداد تکرار در سورس (فایل خام: `raw/source_permissions_list.json`):

| حوزه | کلیدها |
|---|---|
| مالی | `account3`, `sanad`, `financialYear`, `openingBalance`, `defaultAccount`(×10), `bankingOperation` |
| خزانه | `receiveTransaction`, `receivedCheque`, `imprestTransaction` |
| کالا/انبار | `ware`, `warehouse`, `receipt`, `transfer`, `inputAdjustment`, `firstPeriodInventory`, `consumptionWareFactor`, `wareInventoryReport`, `allWaresInventoryReport`, `warehouseInventoryReport`, `allWarehousesInventoryReport` |
| فاکتور | `buyFactor`, `saleFactor`, `saleReport`(×3), `buyReport`, `saleVisitorReport`, `buyFactorsAggregatedSanad`(×2), `saleFactorsAggregatedSanad`(×2) |
| توزیع/حمل‌ونقل | `commissionRange`, `visitor`(×4), `path0..path4`, `driver`(×2), `distributor`, `car`(×2), `distribution`, `distributionReceivablesReport`, `driving`, `lading`(×9), `ladingBillSeries`(×2), `ladingBillNumber`, `remittance`(×2), `oilCompanyLading`(×3), `otherDriverPayment`(×3), `production`(×2), `option`, `association` |
| حقوق و دستمزد | `workshop`(×5), `hr_letter`(×2), `personnel`(×4), `workshop_personnel`, `contract`, `list_of_pay`(×3), `list_of_pay_item`(×5), `contract_row`(×2), `personnel_family`(×2), `loan`, `deductions`, `leave_or_absence`, `mission` |
| مودیان | `keysan_company`(×2), `keysan_factor`(×3) |
| گزارش‌ها | `accountBalanceReport`(×4), `incomeStatementReport`, `balanceSheetReport`, `accountsCodingReport`, `sanadItemsReport`(×3), `floatAccountBalanceByGroupReport`(×2) |
| تنظیمات | `role`, `user`, `city`, `defaultText`(×2), `exportVerifier`, `notification`(×2) |

## ۳) جدول منوها با دسترسی‌ها (۱۱۲ برگ از سورس — دقیق‌تر از برداشت DOM)

فایل کامل: `raw/menu_source_assoc.json` (هر ردیف: route، title، extension، perm، params).
نمونه قالب مهم — ردیف‌هایی که افزونه یا پارامتر دارند:

| مقصد (route) | عنوان فارسی | افزونه | perm | params |
|---|---|---|---|---|
| AccountingHome | داشبوردهای اختصاصی | BAZARGANI_DASHBOARD | — | — |
| Accounts | مدیریت حساب‌ها | — | account3 | level:3 |
| ChequeForm | مدیریت چک‌ها | CREATE_NEW_CHEQUE | receivedCheque | type:"c",isPaid:!1 |
| TransactionForm | تنخواه و حساب‌های جاری | CREATE_NEW_IMPREST | imprestTransaction | type:"imprest" |
| FactorForm | پیش فاکتور | PRE_FACTOR | saleFactor | isPreFactor:!0,type:"sale" |
| TransferForm | انتقال بین انبار ها | WAREHOUSE_TRANSFER | transfer | — |
| AdjustmentForm | تعدیل انبار | WAREHOUSE_RECEIPT_AND_REMITTANCE | inputAdjustment | type:"ia" |
| BuySaleReport | گزارش فروش | SALE_REPORT | saleReport | type:"sale" |
| DefaultAccounts | تنظیمات مالی | — | defaultAccount | usage:"costAccounting" |
| FactorsAggregatedSanadForm | ثبت سند تجمیعی فاکتور خرید/فروش | — | ...AggregatedSanad | type:"buy"/"sale" |
| Workshop | ثبت کارگاه و ردیف پیمان | — | workshop | — |
| MoadianConfig | مدیریت سامانه مودیان | — | [keysan_company,keysan_factor] | — |
| StoreConfig | اتصال به API | WOOCOMMERCE_API | accountsCodingReport | — |
| IncomeStatementReport | سود و زیان | GENERAL_INCOME_STATEMENT | incomeStatementReport | — |
| AccountsBalanceReport | تراز حساب ها | ACCOUNT_BALANCE | — | — |
| DetailedWareInventoryReport | گزارش کالا و انبارها | — | wareInventoryReport | — |

### صفحه‌های پنهان منو (فقط در سورس — با افزونه/دسترسی ظاهر می‌شوند)

- **توزیع و بازرگانی**: CommissionRanges (بازه پورسانت)، Visitors level 0-3 (ویزیتور)، Paths level 0-4 (مسیرها)، Drivers (راننده)، Distributors (موزع)، Cars (ماشین)، DistributionForm (تحویل فاکتورها جهت توزیع)
- **تولید**: FactorForm type:"p" (ثبت تولید)، FactorsList type:"p" (لیست تولیدها) — perm `production`
- **حمل‌ونقل (داشتباشی/سببار)**: DashtbashiCars، DashtbashiDrivers، Drivings (انتصاب راننده به ماشین)، Associations (انجمن)، LadingBillSeries(+List)، RevokeLadingBillNumber (ابطال شماره بارنامه)، Remittance(+List) (حواله)، Lading(+List) (بارگیری)، OilCompanyLading(+List، detailed:!0)، LadingsReportForContractor/ForDriver، TransportationCommissionReport، OtherDriverPayment(+List/Report)
- **حسابداری ۸ سطحی** (EIGHT_LEVEL_ACCOUNTING) و صورت حساب تفصیلی (SORATHESAB_TAFSILI)
- **میزبان (هتل)**: dashboardMizban، rooms، reservation، guests، reservationsList، checkIn، checkOut

## ۴) نقشه مسیر → باندل (chunk)

- **۲۵۹ مسیر** به کامپوننت‌های sync داخل `app.js` اشاره می‌کنند (فرمت: `component:VAR` → `VAR=normalize(SCRIPT,...).exports`).
- چند مسیر lazy: SupportCenter/SupportNewTicket/SupportTicket و OfficialInvoiceInformation و Installments → باندل `support.js`؛ MoadianConfig/MoadianFactorsList/MoadianSubmitFactors → `chunk-2d2378e3` (سورس کامپوننت‌های مودیان جدا است).
- فایل کامل: `raw/chunk_routes.json` + `raw/route_chunk_map.json`.

## ۵) کاتالوگ کامل اندپوینت‌های API (از سورس)

۳۳۹ مسیر اندپوینت از هر ۸۷ باندل استخراج شد: `raw/source_endpoint_paths.json` (هر مسیر + نام فایل‌های باندلی که در آن استفاده شده).
گروه‌های اصلی:

| گروه | نمونه مسیرها |
|---|---|
| accounts/* | accounts/accounts, accounts/tree, accounts/defaultAccounts, accounts/cashAndBankReport, accounts/accountTypes, accounts/shareholders, accounts/floatAccounts(+Groups) |
| balance/* | balance/accounts, balance/review |
| cheques/* | cheques/cheques(+meta), cheques/chequebooks, cheques/cheques/changeStatus/, cheques/cheques/submit/, cheques/cheques/revertInFlowStatus/, cheques/statusChange/, cheques/getChequeByPosition |
| companies/* | companies/list, companies/companyUsers(+Invitations), companies/financialYears, companies/config, companies/closeFinancialYear, companies/cancelFinancialYearClosing, companies/closeAccounts |
| payroll/* | (۱۷۳ اندپوینت — سند ۱۰ و فایل raw/payroll_api_endpoints.txt) |
| moadian/* | moadian/keysan/config/, moadian/keysan/factor(s)/, moadian/keysan/referencefactors/, moadian/keysan/revoke/factor/ |
| distributions/* | distributions/drivers, distributions/cars, distributions/paths, distributions/distributors, distributions/commissionRanges, distributions/lists/distributions |
| lodging/* | lodging/checkInList/, lodging/guests/ |
| home/* | home/defaultTexts |
| defaultTexts | defaultTexts/factor، defaultTexts/warehouses (دو usage) |
| others | paylist/item, payroll/payroll, transactions/..., factors/..., reports/... |

- baseURL: `https://api.app.sobhan.net/`
- همچنین ۷۶ `url:` prop و ۶۸ `$router.push` مستقیم: `raw/source_mining_api_nav.json`

## ۶) روابط صفحه → API → ناوبری (ماتریس)

فایل `raw/route_module_relations.json`: برای ۱۶۹ مسیر، سورس کامپوننت جدا شده و از آن `url:"..."` ها، `$router.push` ها و متن دکمه‌ها استخراج شده است.
نمونه‌ها:

| صفحه | اندپوینت | ناوبری |
|---|---|---|
| ListOfPayItem / ListOfPayDetail | payroll/listOfPayLess/all, paylist/item | PayList |
| SeverancePayReport | payroll/eydi/report | — |
| BonusReport | payroll/overtime/report/ | — |
| ReportList(+) | reports/lists/... | ReportListDetail |
| OpeningBalance | — | OpeningBalance form |

> برای بقیه صفحه‌ها دکمه‌ها و رفتارها از برداشت DOM زنده در `raw/pages/*.json` و `docs/pages/*.md` کامل است (۱۰۵+۲۸ صفحه).

## ۷) قواعد دسترسی در Runtime

1. منو فقط گروه‌هایی را نشان می‌دهد که `(extension فعال || بدون extension) && (perm داشته باشد || بدون perm)`؛ perm می‌تواند string یا آرایه باشد (مودیان: هر دو کلید لازم نیست — نمایش با OR، اما سند ۰۹ نکات کلیدی را دارد).
2. مسیرها مستقل از منو تعریف شده‌اند؛ تایپ مسیر مستقیم ممکن است صفحه را با خطای دسترسی باز کند — در بازسازی، گارد دسترسی در هر دو لایه (route guard + منو) اعمال شود.
3. perm ها در صفحه «نقش‌ها» (`/panel/roles`) به هر نقش داده می‌شوند؛ کاربر می‌تواند چند نقش داشته باشد.
4. `DONT_SHOW` افزونه‌ای است برای پنهان‌کردن آیتم‌ها؛ `module:"sanads"/"factors"/"transactions"` مپ ماژول داخلی برای منطق دسترسی است.

## ۸) مدل اعلان‌ها و متن‌های پیش‌فرض (از سورس + UI)

- **Notification**: دو نوع فرم `/panel/notificationForm/send` (ارسال اعلان: عنوان، توضیحات، دریافت‌کننده‌ها، ارسال زمان‌دار، نمایش pop-up) و `/panel/notificationForm/reminder` (یادآور)؛ لیست دریافتی‌ها با ستون‌های عنوان/توضیحات/تاریخ وساعت/فرستنده/در کسب و کار/وضعیت. perm: `notification`.
- **DefaultTexts**: `/panel/defaultTexts/:usage` با دو usage واقعی: `factor` (پیش‌نویس فاکتور) و `warehouses`؛ ستون‌ها: عنوان، متن. در فرم فاکتور: `rowDefaultText` و `bottomDefaultText` به ترتیب `after_rows_explanation` و `bottom_explanation` را پر می‌کنند (کد: `this.item.after_rows_explanation=this.rowDefaultText`).
- **Initialize** (`/panel/initialize`): فرم راه‌اندازی کسب‌وکار جدید — نام کسب و کار، نام سال مالی، **سیستم انبار** (فقط هنگام ایجاد قابل انتخاب)، شروع/پایان سال مالی.
- **Support**: `/panel/support` (لیست تیکت‌ها)، `/panel/support/new` (ثبت تیکت جدید)، `/panel/support/:number` (جزئیات). alert ثابت: «کارشناس‌های پشتیبانی در دسترس هستند...».
- **Cities** (`/panel/cities`): لیست شهرها — فیلد «نام» + جدول؛ perm: `city`.
