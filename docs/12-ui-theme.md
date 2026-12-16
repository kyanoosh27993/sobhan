# ۱۲ — سیستم طراحی UI (تم، فونت، چیدمان، الگوها)

> برداشت عمیق از اپ زنده + فایل‌های CSS واقعی سایت (`raw/css/`) و استایل‌های inline استخراج‌شده.
> هر عدد و رنگ در این سند از خود سایت برداشت شده است؛ برای بازسازی «عین همان ظاهر» همین مقادیر باید استفاده شود.

---

## ۱) پالت رنگ Vuetify (موضوع `this.$vuetify.theme.themes`)

### تم روشن (پیش‌فرض برنامه — `dark: false`)

| نام متغیر | مقدار Hex | کاربرد |
|---|---|---|
| `primary` | `#FF8700` | نارنجی سبحان — دکمه‌های اصلی، لینک‌های فعال |
| `secondary` | `#002357` | سرمه‌ای — پس‌زمینه منوی کناری، متن‌های مهم |
| `accent` | `#43CED7` | فیروزه‌ای — تاکیدها |
| `error` | `#F1416C` | خطاها |
| `info` | `#019EF6` | اطلاع‌رسانی |
| `success` | `#50CD89` | موفقیت |
| `warning` | `#ff9d00` | هشدار |
| `lightSecondary` | `#3d587f` | سرمه‌ای روشن — متن فرعی روی زمینه‌های تیره |
| `danger` | `#A61A14` | قرمز عمیق — حذف/خطر |
| `back` | `#F7F9FE` | پس‌زمینه صفحه‌ها |
| `tableHeader` | `#dae3ed` | پس‌زمینه سربرگ جدول‌ها |
| `cardBack` | `#F4F3F3` | پس‌زمینه برخی کارت‌ها |
| `snow` | `#FFFFFF` | سفید |
| `success_important` | `#04844B` | سبز تأکیدی |
| `black_theme` | `#080707` | مشکی (برای تم تاریک/متن‌ها) |

### تم تاریک (تعریف‌شده ولی غیرفعال — آماده سوییچ)

`primary #2196F3`، `secondary #424242`، `accent #FF4081`، `error #FF5252`، `info #2196F3`، `success #4CAF50`، `warning #FB8C00`

### تنظیمات جهانی

- `rtl: true` — کل اپ راست‌به‌چپ
- `lang`: دو لوکیل `en` و `fa` (متادیتای Vuetify؛ رابط فارسی است)
- breakpoint زنده (دسکتاپ): `lg`

## ۲) فونت‌ها

| مورد | مقدار |
|---|---|
| فونت اصلی | **IRANSans (IRANSansWeb)** — از `css/fontiran.css` با `@font-face` بارگذاری می‌شود |
| وزن‌های موجود | IRANSans / IRANSansEN / IRANSansWeb (خانواده‌های Light/Medium/Bold در fontiran.css) |
| fallback body | `Times New Roman` |
| اندازه پایه body | `15px` |
| نکته | در بازسازی باید font-face های IRANSans تعریف شوند و `font-family` روی همه اجزا ست شود |

## ۳) فایل‌های CSS و استایل‌های inline

| فایل | حجم/طول | محتوا |
|---|---|---|
| `css/fontiran.css` | 6.6KB | فقط `@font-face` های IRANSans |
| `css/chunk-vendors.ac0f1615.css` | 676KB | استایل Vuetify + کتابخانه‌ها |
| `css/app.ff22a02c.css` | 82KB | استایل سفارشی اپ (کلاس‌های `halo-tree`، `form-fields`، `navbar-list`، `factor-component`، `payment-dialog-card`، `countdown-boxes`، `driver-popover`، `package-card--highlight`، `sum-table`، `all-wares-inventory` و...) |
| inline style #0 | 14,923 کاراکتر | transition ها (`fade`, `slideX`) + استایل‌های vue-persian-datetime (`vpd-*`) → **date picker شمسی = vue-persian-datetime** |
| inline style #1 | 356 کاراکتر | جزئی |
| inline style #2 | 49,978 کاراکتر | استایل‌های سفارشی اصلی اپ (بر اساس کلاس‌های فوق) |

> هر سه فایل و هر سه بلوک inline عیناً در ریپو ذخیره شده‌اند: `raw/css/` (fontiran.css، chunk-vendors.css، app.css، inline_style_0.css، inline_style_1.css، inline_style_2.css).

## ۴) اسکلت چیدمان (Layout)

| جزء | اندازه/رنگ |
|---|---|
| جهت | RTL، زبان فارسی |
| پس‌زمینه `#app` | سفید `rgb(255,255,255)`؛ صفحه‌ها روی `back #F7F9FE` |
| **منوی کناری (Navigation Drawer)** | عرض **255px**، پس‌زمینه **`#002357`** (سرمه‌ای)، آیتم‌ها با تم `theme--dark` و متن سفید |
| ساختار منو | آکاردئونی سه‌سطحی (`v-list` + `children`)؛ هر گروه با آیکن SVG سفارشی (مثل `invoice-solid`) و فلش `keyboard_arrow_down` |
| **نوار بالا (App Bar)** | ارتفاع **60px**، پس‌زمینه سفید، شفاف‌درج از drawer جدا |
| کارت‌ها | `v-card` با گوشه گرد **8px** (`rounded-lg`) |
| دکمه‌های گرد | برخی دکمه‌های آیکنی `border-radius:50%` |
| **پاگینیشن** | همه لیست‌ها: انتخابگر «ردیف در صفحه:» + دکمه‌های first/prev/next/last (`first_page`, `chevron_right`, `chevron_left`, `last_page`) |
| بنر تبلیغ | بالای صفحه با دکمه «بستن» / «بعدا» — قبل از هر کلیکی باید بسته شود (اسکریپت grab_page این کار را می‌کند) |

### محتوای نوار بالا (از راست به چپ در RTL)

1. دکمه بازکردن/بستن drawer (`fa-angle-double-right`)
2. لوگو «راهکار» (لینک به خانه)
3. **انتخابگر سال مالی** — لینک `1405` → می‌رود به `/panel/financialYears` (صفحه مدیریت سال‌های مالی؛ تغییر سال از آنجا)
4. **دکمه «دسترسی سریع»** — منوی شناور با ۱۳ لینک (جدول پایین)
5. نام **کسب‌وکار** («تست تست برنامه») — کلیک → **دیالوگ پروفایل کاربر** باز می‌شود (تب‌ها: مشخصات کاربری / تغییر کلمه عبور / لیست دعوت ها / کد معرف)
6. دکمه پشتیبانی (لینک به `/panel/support`)
7. ناحیه خروج (Logout) — منوی بازشو کاربر
8. بنر جشنواره (کلیک → دیالوگ جشنواره با countdown `countdown-boxes`)

### منوی «دسترسی سریع» (۱۳ آیتم — از DOM زنده)

| مسیر | مقصد |
|---|---|
| `/panel/sanad/form` | سند حسابداری جدید |
| `/panel/transaction/receive` | دریافت |
| `/panel/transaction/payment` | پرداخت |
| `/panel/factor/form/false/sale` | فاکتور فروش |
| `/panel/factor/form/false/buy` | فاکتور خرید |
| `/panel/cheque/form/c/false` | چک دریافتی |
| `/report/ledger/level3` | گزارش دفتر |
| `/report/bill` | صورت حساب |
| `/report/balance/accounts` | تراز حساب ها |
| `/panel/accounts/3` | مدیریت حساب‌ها |
| `/panel/accounts/3/p?showForm=true` | حساب جدید (فرم باز) |
| `/panel/accounts/tree` | درخت حساب‌ها |
| `/report/inventory/ware/detailed` | گزارش کالا و انبار |

## ۵) الگوهای عمومی فرم‌ها و لیست‌ها (بازسازی همه صفحه‌ها با همین الگو)

1. **صفحه لیست**: `v-card` → نوار ابزار (جستجو + دکمه‌های عملیات + افزودن) → `v-data-table` با سربرگ `#dae3ed` → پاگینیشن پایین («ردیف در صفحه:»).
2. **فرم ثبت**: فیلدها با `v-text-field` (اوت‌لاین، لیبل شناور)، اجباری‌ها با `*` در ابتدای لیبل فارسی؛ دکمه‌های «ثبت» و «ثبت و صدور جدید» در پایین/بالا فرم.
3. **فرم‌های پارامتری**: اکثر فرم‌ها با یک کامپوننت جنریک `form-fields` (کلاس CSS `form-fields`) ساخته می‌شوند که از config فیلدها ساخته می‌شود — به همین دلیل سورس هر صفحه کوچک است؛ لیست کامل فیلدهای هر صفحه در `docs/pages/*.md` و `raw/pages/*.json`.
4. **جدول‌ها**: `v-data-table` + `sum-table` برای ردیف جمع؛ درخت‌ها با `halo-tree` (کلاس‌های `node-title`, `leaf`, `tree-open/close`, `first-node`, `level-3`).
5. **تب‌ها**: `m-tab` جنریک با prop آرایه `tabs` (تب‌ها در snapshots با کلید `tabs` ثبت شده‌اند).
6. **دیالوگ‌ها**: `v-dialog` + `v-card` (مثال: دیالوگ پرداخت با کلاس `payment-dialog-card`، دیالوگ پروفایل با `dialog-header pa-6`).
7. **تاریخ**: همه تاریخ‌ها شمسی (Jalali) با کامپوننت vue-persian-datetime (`vpd-*`).
8. **آیکن‌ها**: ترکیبی از material icons (`keyboard_arrow_down`, `first_page`...)، FontAwesome (`fa-angle-double-right`)، Bootstrap icons (`bi-three-dots-vertical`) و SVG های سفارشی سبحان (`$inputFactorIcon`, `$accountsTreeIcon`, `$safeIcon`, `$NavFactorIcon`, `$buySaleIcon`, `$reportIcon`, `$balanceReportIcon`, `$transportationIcon`, `$MizbanIcon`, `$ConfirmIcon`).
9. **راهنمای تعاملی**: کتابخانه driver.js (`driver-popover*` کلاس‌ها) برای آموزش اولیه کاربر.
10. **Toast/Alert**: `v-alert` / `el-message` — متن‌ها در snapshots با کلید `alerts`.

## ۶) صفحه‌های خاص با هویت بصری متمایز

| صفحه | عناصر ویژه |
|---|---|
| ورود (`/login`) | بنر «ورود | ثبت نام»، شماره موبایل با prefill، دو مسیر «ورود با رمز عبور» و «ورود با کد تایید»، لینک‌های پشتیبانی/واتساپ/اینستاگرام/ایتا |
| صفحه بسته‌ها (`/panel/package/upgrade`) | جدول مقایسه ۴ بسته (رایگان/پایه/هوشمند/قدرتمند) با `package-card--highlight`، تب‌های دوره: ماهانه (۲۰٪ تخفیف)، شش‌ماهه (۳۵٪ قسطی)، سالانه (۵۰٪ قسطی)، دائمی (۵۰٪ قسطی)، دکمه‌های «خرید قسطی/خرید نقدی»، countdown جشنواره |
| داشبورد | اسلایدر ۴ اسلایدی (دکمه‌های اسلاید قبلی/بعدی/شماره) + تب‌های داشبورد |
| جشنواره | دیالوگ `dialog-header pa-6` + countdown-boxes (روز/ساعت/دقیقه/ثانیه) |

## ۷) نکات بازسازی

- تمام ناحیه UI باید با `v-app` + `v-app-bar` + `v-navigation-drawer` + `v-main` ساخته شود و `rtl` از همان ابتدا فعال باشد.
- رنگ‌ها باید به صورت متغیرهای تم Vuetify تعریف شوند (جدول بخش ۱) نه hard-code.
- پس‌زمینه منو ثابت `#002357` است حتی در تم روشن (آیتم‌ها `theme--dark`).
- سربرگ جدول‌ها `#dae3ed` و پس‌زمینه صفحه `#F7F9FE`.
- فاصله‌گذاری با کلاس‌های Vuetify (`pa-*`, `mt-*`)؛ گوشه‌ها `rounded-lg` (8px).
- برای «عین همان» بودن، فایل‌های `raw/css/app.css` و `inline_style_2.css` را کنار پروژه نگه دار و کلاس‌های سفارشی همان‌جا هستند.
