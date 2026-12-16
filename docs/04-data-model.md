# مدل داده استنتاج‌شده (Data Model)

مدل زیر از ساختار فرم‌ها، جداول و مسیرهای مشاهده‌شده استنتاج شده است (رابطه‌ها بر اساس منطق حسابداری ایران):

## هسته مالی
- **Company (کسب‌وکار)** — چند کسب‌وکار در هر اکانت؛ هر کسب‌وکار چند **FinancialYear (سال مالی)** دارد.
- **Account (حساب)** — درختی 4 سطحی (کلاس/گروه/کل/معین). هر حساب: کد، نام، سطح، نوع (بدهکار/بستانکار)، والد.
- **FloatAccount (تفصیلی شناور)** و **FloatAccountGroup (گروه تفصیلی)** — تفصیلی دوگانه؛ می‌تواند مرکز هزینه باشد (`is_cost_center`).
- **Sanad (سند حسابداری)** — شماره عطف، تاریخ، شرح، وضعیت (قطعی/غیرقطعی/خالی)، تراز (متوازن/نامتوازن). شامل **SanadItem** (ردیف: حساب، تفصیلی، بدهکار، بستانکار، شرح).
- **DefaultAccount (حساب پیش‌فرض)** — نگاشت رویدادها به حساب‌ها بر اساس usage (فاکتور، دریافت، پرداخت، چک و...).

## خزانه‌داری
- **Transaction (دریافت/پرداخت)** — نوع (receive/pay/imprest)، حساب خزانه (صندوق/بانک)، طرف حساب، مبلغ، اقساط پرداخت.
- **Cheque (چک)** — نوع (دریافتی c / پرداختی)، وضعیت (در جریان وصول/خرج شده/بازگشتی/خلاف وعده...)، سررسید، بانک، شماره؛ **Chequebook** (دسته‌چک).
- **Imprest (تنخواه)** — ledger و balance مستقل، تسویه تنخواه (ImprestSettlement).

## کالا و انبار
- **Ware (کالا) / Service (خدمت)** — درختی 3 سطحی؛ واحد، قیمت خرید، انواع قیمت فروش (SalePriceType)، حداقل موجودی.
- **Warehouse (انبار)** — انبارگردان (InventoryClerk) به هر انبار متصل است.
- **Factor (فاکتور)** — انواع: sale/buy/rc (رسید)/rs (حواله)/ia (تعدیل)/fpi (موجودی اول دوره)/پیش‌فاکتور؛ ردیف‌های کالا/خدمت با مقدار، قیمت، تخفیف، مالیات و عوارض؛ اتصال به سند و طرف حساب.
- **Transfer (انتقال بین انبارها)**، **Adjustment (تعدیل)**، **WarehouseHandling (انبارگردانی)**.

## حقوق و دستمزد
- **Workshop (کارگاه)** با **ContractRow (ردیف پیمان)**؛ **Personnel (پرسنل)** با اطلاعات استخدامی، خانواده، انتساب به کارگاه.
- **WorkshopContract / HRLetter (حکم کارگزینی)** با **HRTemplate (قالب)**؛ **TaxRow (معافیت مالیات)**.
- **ListOfPay (لیست حقوق ماهانه)** و **ListOfPayItem (موارد)**: کارکرد، اضافه‌کاری، مرخصی، ماموریت، وام (Loan)، کسورات (Deduction)، پرداخت (PayList/Payslip).

## اشتراک و کاربران
- **User** با **Role (نقش)** و دسترسی‌ها؛ **CompanyUserInvitation (دعوت همکاران)**.
- **Subscription (بسته)**، **Extension (افزونه)**، **Installment (قسط)**، **Wallet (کیف پول)**.
- **Notification (اطلاع‌رسانی)**، **SupportTicket (تیکت پشتیبانی)**.

## سامانه مودیان
- **MoadianConfig** (اعتبارنامه/شناسه اقتصادی)؛ **MoadianFactor** (فاکتور ارسالی با وضعیت isSuccess/شماره پیگیری) و ارسال دسته‌ای.

## سامانه مودیان (به‌روزرسانی Session 2 — جزئیات کامل در `docs/09-moadian.md`)
- **KeysanConfig** — `username`, `password` (وب‌سرویس کیسان)؛ GET/POST `moadian/keysan/config/`.
- **MoadianFactor** — فیلدهای روی Factor: `moadian_subject` (0 ارسال‌نشده / 1 اصلی / 2 اصلاحی / 3 ابطالی / 4 برگشت از فروش)، `invoice_type` (1 با خریدار / 2 بدون خریدار)، `peyment_type` (1 نقدی / 2 نسیه)، `taxSerialNumber`، `uniqueId`، `trackingId`، `invoiceNumber`، `invoiceDate`، `StatusCode` (14 = درج در کارپوشه = قابل ابطال)، `InvoiceTypeTitle/InvoicePatternTitle/InvoiceSubjectTitle/BuyerTypeTitle/SaleTypeTitle/PaymentType/StatusTitle`، اقلام با `commodityCode/stuffTitle/unitPrice/taxPercent/taxPrice/finalPrice`.
- **OfficialInvoiceInformation** — اطلاعات رسمی فروشنده و خریدار (نام شرکت، شناسه ملی، کد اقتصادی، تماس، استان/شهر/کدپستی/آدرس).
- دسترسی‌ها: افزونه `MOADIAN` + permهای `keysan_company` و `keysan_factor`.

## حقوق و دستمزد (به‌روزرسانی Session 2 — جزئیات کامل در `docs/10-payroll.md`)
- **Workshop** — کد کارگاه بیمه (۱۰ رقمی)، نام کارفرما، کد پستی، آدرس، شعبه، پیش‌فرض.
- **ContractRow** — ردیف پیمان تامین اجتماعی با نرخ حق بیمه پیمان.
- **MinDayPayment** — حداقل‌های اداره کار به تفکیک بازه تاریخ (روزانه/پایه سنوات/مسکن/بن/تاهل).
- **TaxRow** — معافیت مالیات حقوق سالانه: نام، از/تا تاریخ + جدول پله‌ها (از مبلغ سالانه، تا مبلغ سالانه، درصد، معادل ماهانه، حداکثر مالیات ماهانه).
- **Personnel** — هویتی/تحصیلات/تماس/بانکی + فیلدهای فایل مالیات: نوع معافیت مالیاتی (وضعیت کارمندی)، وضعیت محل کار، نوع استخدام، نوع قرارداد، سمت/رسته، سابقه‌های بیمه (قبلی خارج/قبلی داخل/جاری/مجموع)، تاریخ استخدام، حق سنوات شناسایی‌شده. **PersonnelFamily** (نسبت).
- **WorkshopContract** — شماره، شروع/پایان، ترک کار (+مالیاتی)، عضویت لیست بیمه/مالیات + تاریخ‌ها + شماره بیمه.
- **HRLetter** — تاریخ اعتبار، قالب، اقلام مزایا هرکدام با: مبلغ، ماهیت عناوین شغلی، معاف از بیمه، معاف از مالیات، مزد مبنا. **HRTemplate** با همین اقلام استاندارد.
- **Absence/Mission/Loan/Deduction** — کارکردها با verify/unverify؛ وام با اقساط؛ کسورات قالبی ماه‌شمار.
- **ListOfPay** — سال/ماه/کارگاه/نام/ultimate/use_in_bime؛ **ListOfPayItem** — کل فیلدهای مزایا و کسورات (hoghoogh_mahane، sanavat_mahane، ezafe/tatil/shab_kari_total، nobat_kari_*، mission_total، aele_mandi، haghe_maskan/jazb/taahol، kharo_bar، sayer_hr، haghe_sanavat_total، on_account_sanavat، padash، save_leave، commission، sayer_ezafat، total_payment، worker_insurance_amount، total_tax، dept/loan/deduction_amount، kasre_kar_total، sayer_kosoorat، total_payable، معافیت‌ها: sayer_moafiat/manategh_tejari_moafiat/ejtenab_maliat_mozaaf، hazine_made_137، cumulative_*).
- **Pay (لیست پرداخت)** — منبع پرداخت، بانک، ردیف‌های (حقوق معوق، قابل پرداخت ماه، جمع تا این ماه، ارسالی به بانک، باقیمانده)، ثبت نهایی؛ خروجی بانک چاپ/PDF/اکسل.
- سندهای حسابداری خودکار: `pay/`، `payInsurance/`، `payTax/`، `settlement/`.

## Session 3 — موجودیت‌های تکمیلی (از سورس و برداشت زنده)

### تنظیمات مالی حسابداری — حساب‌های پیش‌فرض (usage ها)
`DefaultAccounts` با usage های واقعی از سورس: `factor` (فاکتورها)، `receive` (دریافت/پرداخت/اسناد ضمانتی — ۳ تب)، `payroll` (حقوق)، `closeAccounts` (بستن حساب‌ها)، `other`، `costAccounting`، `dashtbashi`، `woocommerce`، `warehouses`. هر رکورد: نام، حساب (کل/معین)، توضیحات. مسیرها: `/panel/defaultAccounts/{usage}` و `/panel/defaultAccountsWoocommerce`.

### متن‌های پیش‌فرض
`DefaultText { usage: factor|warehouses, key, value, title }` — در فاکتور: `rowDefaultText → after_rows_explanation`، `bottomDefaultText → bottom_explanation`.

### اعلان‌ها
`Notification { title, description, receivers[], scheduled_at, popup }` — دو فرم: `send` و `reminder` (یادآور). لیست دریافتی با وضعیت خوانده‌شدن.

### افزونه میزبان (هتل — MIZBAN)
`Room { ... }`، `Guest { ... }`، `Reservation { ... }` + لیست رزرواسیون‌ها + `checkIn/:id` و `checkOut/:id`. اندپوینت‌ها: `lodging/checkInList/`, `lodging/guests/`.

### حمل‌ونقل و توزیع
`Driver`, `Distributor`, `Car`, `Path(level0-4)`, `Visitor(level0-3)`, `CommissionRange`, `Distribution` (تحویل فاکتورها)، `Association`، `LadingBillSeries`، `Remittance`، `Lading`، `OilCompanyLading`، `OtherDriverPayment`. مسیر مناقصه/قرارداد: `/panel/tender(/:id)`, `/panel/contract(/:id|/details/:id)`.

### پشتیبانی
`SupportTicket { number, subject, ... }` — لیست، ثبت جدید، جزئیات با شماره.

### راه‌اندازی
`Initialize`: نام کسب‌وکار + نام سال مالی + **سیستم انبار** (فقط هنگام ایجاد) + بازه سال مالی.
