# نقشه سیم‌کشی اجزا (Component Wiring Map)

روابط بین ماژول‌ها، صفحات و موجودیت‌ها. دیاگرام Mermaid — در GitHub قابل مشاهده است.

## ۱) نمای کلی ماژول‌ها

```mermaid
graph TB
    subgraph Auth
        L[Login / ثبت‌نام] --> P[Panel Layout]
    end
    P --> D[خانه و داشبورد]
    P --> ACC[مالی و حسابداری]
    P --> TRS[خزانه‌داری]
    P --> GDS[کالا و خدمات]
    P --> FAC[فاکتورها]
    P --> WH[انبار]
    P --> HR[حقوق و دستمزد]
    P --> RPT[گزارش‌ها]
    P --> MDS[مودیان]
    P --> ST[تنظیمات]
    P --> UP[پنل کاربری و اشتراک]
```

## ۲) هسته: رویداد → سند خودکار

همه رویدادهای عملیاتی هنگام ثبت، «سند حسابداری» تولید می‌کنند (بر اساس حساب‌های پیش‌فرض):

```mermaid
graph LR
    F[فاکتور فروش/خرید<br/>FactorForm] -->|سند خودکار| S[(Sanad)]
    R[دریافت/پرداخت<br/>TransactionForm] -->|سند خودکار| S
    C[چک<br/>ChequeForm + عملیات وضعیت] -->|سند خودکار| S
    T[انتقال انبار<br/>TransferForm] -->|سند خودکار| S
    A[تعدیل انبار<br/>AdjustmentForm] -->|سند خودکار| S
    RC[رسید/حواله<br/>FactorForm rc/rs] -->|سند خودکار| S
    PAY[محاسبه حقوق<br/>Payment] -->|سند حقوق| S
    CL[بستن سال<br/>Closing] -->|سند بستن| S
    OB[مانده اول دوره<br/>OpeningBalance] -->|سند افتتاحیه| S
    S --> RPT2[گزارش‌ها: دفتر، تراز، صورت سود و زیان، ترازنامه]
    S --> MDS2[صف ارسال مودیان]
```

## ۳) زنجیره فاکتور فروش (مهم‌ترین جریان)

```mermaid
graph TB
    W[کالا/خدمت<br/>Wares/Services] -->|انتخاب در ردیف| FF[فرم فاکتور فروش<br/>factor/form/false/sale]
    CU[طرف حساب<br/>Accounts level4] --> FF
    WH2[انبار<br/>Warehouses] -->|ارجاع موجودی| FF
    FF -->|ثبت| FAC[(فاکتور)]
    FAC -->|سند خودکار| S[(Sanad)]
    FAC -->|در صورت مالیات‌دار| TAX[محاسبه مالیات و عوارض]
    FAC -->|صف| MOA[مودیان]
    FAC -->|دریافت همزمان| TRS2[دریافت نقدی/چک]
    TRS2 --> TR[(Transaction/Cheque)]
    FAC --> RP[لیست فاکتور فروش<br/>report/lists/factors/sale/false]
    RP --> OPS[عملیات: مشاهده، ویرایش، حذف، چاپ، PDF]
```

## ۴) موجودی انبار

```mermaid
graph TB
    subgraph تعاریف پایه
        U[واحد Units]
        SPT[نوع قیمت فروش SalePriceTypes]
        WHD[انبار Warehouses + انبارگردان]
    end
    U --> W[درخت کالا 3 سطحی]
    SPT --> W
    W --> FPI[موجودی اول دوره fpi]
    FPI --> INV[(موجودی)]
    RC[رسید rc] --> INV
    RS[حواله rs] --> INV
    TRF[انتقال بین انبارها] --> INV
    ADJ[تعدیل ia] --> INV
    HND[انبارگردانی] -->|مغایرت| ADJ
    INV --> RPTW[گزارش موجودی تفصیلی/کلی]
```

## ۵) حقوق و دستمزد

```mermaid
graph TB
    WS[کارگاه + ردیف پیمان] --> WP[انتساب پرسنل به کارگاه]
    PS[پرسنل] --> WP
    HT[قالب حکم و کسورات] --> HL[حکم کارگزینی]
    TR2[جدول معافیت مالیات] --> CAL
    MIN[حداقل‌های اداره کار] --> CAL
    WP --> WK[ثبت کارکرد: حضور، مرخصی، ماموریت]
    WK --> CAL[محاسبه حقوق pay]
    HL --> CAL
    CAL --> PL[لیست حقوق payList]
    PL --> PPL[لیست پرداخت PayList]
    PL --> SLIP[فیش حقوقی Payslip]
    CAL --> SD[سند حقوق → حسابداری]
```

## ۶) چرخه چک

```mermaid
graph LR
    CB[دسته‌چک] --> CH[ثبت چک]
    CH --> S1[در جریان وصول]
    S1 -->|خرج به دیگری| S2[خرج شده]
    S1 -->|سررسید رسید| S3[وصول شده]
    S1 -->|برگشت از بانک| S4[برگشتی]
    S4 -->|پیگیری| S5[خلاف وعده]
    S2 --> S3
```

## ۷) حساب‌ها و تفصیلی

```mermaid
graph TB
    AT[درخت حساب 4 سطحی<br/>کلاس→گروه→کل→معین] --> L4[حساب معین]
    FAG[گروه تفصیلی<br/>+ مرکز هزینه] --> FA[شناور تفصیلی]
    L4 --> SI[ردیف سند]
    FA --> SI
    SI --> SN[(سند حسابداری)]
    DA[حساب‌های پیش‌فرض] -.->|الگوی رویدادها| SN
```

## ۸) زیرساخت کاربر و اشتراک

```mermaid
graph TB
    U[User] -->|دعوت| INV[CompanyUserInvitation]
    U --> RO[نقش Roles]
    U --> CO[کسب‌وکار Companies]
    CO --> FY[سال مالی FinancialYears]
    CO --> PK[بسته اشتراک Package]
    PK --> EX[افزونه‌ها Extensions]
    PK --> WAL[کیف پول Wallet]
    PK --> INS[اقساط Installments]
    CO --> SW[سوئیچ زمینه در هدر]
```

## ۹) نقشه API ↔ صفحات (نگاشت اصلی)

| صفحه/ماژول | منبع API مشاهده‌شده |
|---|---|
| ورود/کاربر | `users/currentUser/`, `home/options`, `home/time` |
| کسب‌وکار و سال مالی | `companies/list`, `companies/financialYears/` |
| حساب‌ها | `accounts/accounts`, `accounts/accountTypes` |
| تفصیلی | `accounts/floatAccountGroups`, `accounts/floatAccounts` |
| حساب‌های پیش‌فرض | `accounts/defaultAccounts` |
| کالا/واحد/قیمت | `wares/units`, `wares/salePriceTypes`, `wares/inventory_clerk/` |
| نقش‌ها | `users/roles/list` |
| اعلان‌ها | `users/notifications?limit&offset&search` |
| دعوت همکاران | `companies/companyUserInvitations/` |
| اشتراک | `subscriptions/packages/`, `subscriptions/extensions`, `subscriptions/campaign/current/` |
| اقساط | `installments/access/` |
| لیست‌های گزارشی | `reports/lists/*` (اسناد، چک‌ها، دسته‌چک...) |
