# ۱۵ — سیستم دسترسی کاربران (طبقه‌بندی، محدودیت‌ها و مکانیک کامل)

> هدف این سند: توضیح **دقیق و قابل بازسازی** تمام طبقه‌بندی‌ها و محدودیت‌های دسترسی کاربران در ابر مالی سبحان — از لایه پلتفرم تا رکورد. داده‌های زنده از API ها + ماین سورس (`raw/js/app.js`) + فرم زنده نقش‌ها برداشت شده است.
> فایل‌های خام: `raw/permissions_catalog.json` (کل ۱۱۳۵ پرمیشن با id/codename/label/contentType)، `raw/access_apis_live.json` (پاسخ زنده API ها)، `raw/roles_form_models_tree.json` (درخت ۸۸ مدل فرم نقش‌ها).

---

## ۱) نمای کلی — ۵ لایه دسترسی

دسترسی از بیرون به درون به این لایه‌ها فیلتر می‌شود؛ هر لایه می‌تواند دسترسی لایه بعدی را کامل ببندد:

```
کاربر پلتفرم (users/user)
   └─> کسب‌وکار (companies/company) — مالک: superuser / اعضا: companyUsers
         └─> افزونه اشتراکی (current_extensions) — فعال نبودن افزونه = منو/فرم مخفی
               └─> سال مالی (financialYears) — فقط سال‌های تخصیص‌یافته به کاربر دیده می‌شود
                     └─> نقش‌ها و پرمیشن‌ها (users/roles) — get/create/update/delete (+Own) روی ۸۸ مدل
                           └─> قفل رکورد (is_verified / is_locked / is_auto_created / is_defined / وضعیت چک / بسته‌شدن سال مالی)
```

محدودیت موازی: **اقساط و بدهی اشتراک** (`installments/access/`) — اگر بدهی سررسید گذشته داشته باشد کل پنل قفل می‌شود (`INSTALLMENT_LOCKED`).

---

## ۲) سطح پلتفرم — کاربر ثبت‌نام‌شده (users/user)

ساختار واقعی پاسخ `GET /users/currentUser/` (زنده — `raw/access_apis_live.json`):

| فیلد | نوع | نقش در دسترسی |
|---|---|---|
| `id` | int | مرجع مقایسه `created_by` در پرمیشن‌های Own |
| `username` | رشته | کد ملی / شماره موبایل (نام کاربری) |
| `is_superuser` | bool | سوپریوزر پلتفرم (فقط پشتیبانی) — `hasPerm` همیشه true |
| `is_staff` | bool | کارمندان سیستم |
| `is_active` | bool | غیرفعال = ورود ممنوع |
| `has_password` | bool | حساب ساخته‌شده با OTP ممکن است رمز نداشته باشد |
| `has_two_factor_authentication` | bool | ورود دومرحله‌ای |
| `companies` | [{id,name}] | کسب‌وکارهای قابل ورود کاربر |
| `roles` | [] | نقش‌های کاربر **در همه شرکت‌ها** (هر نقش دارای `company` است؛ در `hasPerm` فقط نقش‌های هم‌شرکت فعلی اعمال می‌شوند) |
| `wallet` | {balance} | کیف پول |
| `set_up` | {ware,warehouse,bank,person} | مراحل راه‌اندازی اولیه (پیشنهادی، نه محدودیت) |
| `referral_code` | رشته | کد معرف (تب `کد معرف` پروفایل) |

- ورود: با **رمز** یا **کد تایید پیامکی** (`users/sendVerificationCode`, `users/checkVerificationCode`). تغییر شماره موبایل و رمز هم با کد تایید انجام می‌شود (`users/changePhoneByVerificationCode`, `users/changePasswordByVerificationCode`).
- قواعد رمز عبور (از سورس): حداقل **۸ کاراکتر**، حداقل **یک عدد**، حداقل **یک حرف** — پیام‌ها: «طول کلمه عبور باید بیشتر از 8 کاراکتر باشد»، «حداقل از یک عدد استفاده کنید»، «حداقل از یک حرف استفاده کنید».
- صفحه پروفایل: تب‌های «مشخصات کاربری | تغییر کلمه عبور | لیست دعوت ها | کد معرف». نام، نام خانوادگی و موبایل فقط‌خواندنی (ویرایش با درخواست جدا).

## ۳) سطح کسب‌وکار (companies/company)

- هر کاربر می‌تواند **چند کسب‌وکار** داشته باشد؛ همه داده‌های عملیاتی (حساب، سند، فاکتور، نقش) به یک `company` وصل است.
- فیلد کلیدی: `superuser` (id کاربر مالک) — در `hasPerm`: اگر کاربر فعلی `id == company.superuser` باشد **همه دسترسی‌ها را دارد** (بدون نیاز به نقش). نام مالک در `superuser_name`.
- `users` : لیست id اعضای شرکت. عضویت از طریق `companies/companyUsers` مدیریت می‌شود (صفحه کاربران).
- `current_extensions` : دیکشنری افزونه‌های خریداری‌شده؛ هر آیتم:
  `{name:"FOUR", name_display:"قدرتمند", remaining_days, is_trial, is_permanent, monthly_price, yearly_price, start_at, expire_at, is_active}` — در نمونه زنده: بسته FOUR «قدرتمند» آزمایشی، ماهانه ۹٬۷۵۰٬۰۰۰ ریال، سالانه ۹۳٬۶۰۰٬۰۰۰ ریال.
- `remaining_sanads` : سقف تعداد سند ماهانه در برخی پلن‌ها (null = نامحدود).
- `needs_accountant` : پرچم نمایش «نیاز به حسابدار» در داشبورد (پیشنهاد، نه محدودیت).
- `stocktaking_gift` : اگر فعال باشد افزونه **INVENTORY_CLERK** رایگان فعال می‌شود (استثنا در `hasActiveExtension`).

## ۴) سطح سال مالی (companies/financialYear)

- هر عضو شرکت در فرم کاربر/دعوت‌نامه یک چندانتخابی «سال های مالی» دارد؛ پاسخ زنده کاربر: `financialYears:[36260]`.
- کاربر فقط داده‌های سال مالی تخصیص‌یافته را می‌بیند؛ سوییچ سال از نوار بالا (لیست سال‌های تخصیص‌یافته).
- محدودیت ویرایش بر اساس سال: در چند فرم `canEdit` شرط `item.financial_year == financialYear.id` دارد (رکورد سال دیگر قابل ویرایش نیست).
- عملیات حساس سال مالی با پرمیشن جدا محافظت می‌شود: `close.financialYear` (بستن سال مالی)، `cancelClosing.financialYear` (لغو بستن)، `move.financialYear` (انتقال). بعد از بستن سال (`is_closed`) مانده اول دوره قفل می‌شود (`canEdit = !isClosedSource && !isLocked && hasPerm("update","openingBalance")`).

## ۵) نقش‌ها (RBAC) — قلب سیستم دسترسی

### ۵-۱) مدل داده
- اندپوینت‌ها: `users/roles/list`، `users/roles/create`، `users/roles/update/<id>`، `users/roles/delete/<id>`، `users/roles/create/default`، `users/permissions/list`.
- هر نقش: `{id, name, company, permissions:[id,...], created_by}` — نقش **به شرکت قفل است** (در `hasPerm` فقط نقش‌هایی اعمال می‌شوند که `role.company == company.id`).
- کاتالوگ پرمیشن (`users/permissions/list`): **۱۱۳۵ پرمیشن** با ساختار `{id, name(فارسی), codename, contentType:{app_label, model}}`.

### ۵-۲) تاکسونومی کد پرمیشن‌ها
دو خانواده کد:

1) **سبک سفارشی** `action.ModelName` — براي ۸۸ مدل فرم نقش‌ها:
   - پایه: `get.` مشاهده، `create.` تعریف، `update.` ویرایش، `delete.` حذف
   - نسخه Own (فقط رکوردهای خودش): `getOwn.`، `updateOwn.`، `deleteOwn.`
   - اقدامات ویژه: جدول بخش ۷.
2) **سبک جنگو** `add_/change_/delete_/view_Model` — برای ماژول‌های زیرساختی (۲۰۸ مورد): lodging (هتل)، moadian، installments، support، activity_reports، subscription، sobhan_admin و…

توزیع بر اساس اپ (`contentType.app_label`): users:24، companies:30، accounts:55، wares:60، sanads:13، transactions:74، cheques:29، **factors:210**، reports:35، home:4، imprests:11، _dashtbashi:81، distributions:63، contracting:28، **payroll:207**، subscription:26، lodging:20، moadian:29، sobhan_admin:4، installments:48، activity_reports:12، support:72.

پرمیشن‌های خاص: `get.account` (مشاهده حساب‌ها)، `sort.inventory` (مرتب‌سازی کاردکس)، همه گزارش‌ها به‌صورت `get.*Report`.

### ۵-۳) سه دامنه در فرم نقش‌ها
هر مدل در فرم نقش‌ها سه دامنه دارد (`modelKey`/`ownModelKey`/`otherModelKey`):
- **دامنه کامل** (`app.name`): دسترسی به همه رکوردها.
- **دامنه Own** (`app.name.own`): فقط رکوردهایی که `created_by == کاربر فعلی` است.
- **سایر** (`app.name.other`): پرمیشن‌های خاص همان مدل (مثل تبدیل پیش‌فاکتور، تایید اول/دوم).

مهم: نسخه Own فقط وقتی در UI ظاهر می‌شود که شرکت افزونه **OWN_PERMISSIONS** (بسته ۴) را داشته باشد؛ ولی در سرور/سورس همیشه پشتیبانی می‌شود.

## ۶) نقش‌های پیش‌فرض

دکمه «ایجاد نقش‌های اولیه سیستم» (`users/roles/create/default`) سه نقش می‌سازد — آمار زنده کسب‌وکار تست:

| نقش | id | تعداد پرمیشن | محدوده |
|---|---|---|---|
| مدیر سیستم | 69364 | ۹۲۷ | تقریباً همه‌چیز به‌جز پرمیشن‌های زیرساختی (installments/support/sobhan_admin/activity_reports) |
| حسابدار | 69365 | ۹۲۷ | همان مدیر سیستم (در عمل تفاوت در رویه کار است) |
| انباردار | 69366 | ۱۱۱ | کالا/انبار/رسید/حواله/فاکتورهای انباری + مشاهده محدود حساب |

## ۷) درخت کامل فرم نقش‌ها — ۸۸ مدل (۵۵ پایه + ۳۳ افزونه‌ای)

فرم نقش‌ها (`/panel/roles`، تب نقش ها) یک انبوه‌پنل (v-expansion-panels) دارد: **۷۱ پنل رندر شده** با افزونه‌های فعال FOUR (فقط مدل‌های افزونه‌های غیرفعال مخفی‌اند). جستجوی مدل با فیلد «جستجو» (فیلتر روی `label`). بالای فرم دو دکمه «انتخاب همه» و «عدم انتخاب همه». لیست کامل (فایل ساختاریافته: `raw/roles_form_models_tree.json`):

**پایه (۵۵ مدل — بدون افزونه):**
نقش ها، کاربران، دعوت نامه، اعلان، شهر ها، کسب و کار ها، سال های مالی، اشتراک، گروه حساب شناور، حساب شناور، گروه حساب، حساب کل، حساب معین، حساب تفصیلی، مشاهده حساب ها، حساب های پیشفرض، واحد ها، انبار ها، انبارگردان، کالا و سطوح کالا، انواع نرخ های فروش، نرخ های فروش، تغییرات نرخ های فروش، اسناد، مانده اول دوره، شرکا و سهام‌داران، دریافت، پرداخت، پرداخت بین بانک ها، اسناد ضمانتی دریافتی، اسناد ضمانتی پرداختی، عملیات های بانکی، پرداخت تنخواه، تسویه تنخواه، دسته چک، چک دریافتنی، چک پرداختنی، هزینه های فاکتور، رسید، حواله، پیش فاکتور خرید، پیش فاکتور فروش، فاکتور خرید، فاکتور فروش، فاکتور برگشت از خرید، فاکتور برگشت از فروش، موجودی اول دوره، حواله کالای مصرفی، انتقال، انبارگردانی، رسید تعدیل انبار، حواله تعدیل انبار، گزارش ها، تایید کنندگان خروجی، تنظیمات، پی نوشت های فاکتور.

**حمل‌ونقل داشتباشی (۱۰ مدل — افزونه dashtbashi):** راننده، ماشین، انتصاب راننده به ماشین، انجمن، حواله حمل و نقل، سری بارگیری، کد بارگیری، بارگیری، بارگیری شرکت نفت، پرداخت رانندگان متفرقه.

**حقوق و دستمزد (۱۴ مدل — افزونه PAYROLL):** کارگاه، ردیف پیمان، تعدیل ردیف پیمان، پرسنل، خانواده پرسنل، پرسنل کارگاه، قرارداد، حکم کار گزینی، وام، کسورات اختیاری، مرخصی و غیبت، ماموریت، حقوق و دستمزد، حقوق و دستمزد جزییات.

**توزیع و بازرگانی (۷ مدل — افزونه distribution):** مسیر ها، ماشین، ویزیتور ها، بازه کمیسیون، موزع، راننده، تحویل فاکتور جهت توزیع.

**مودیان (۱ مدل — افزونه MOADIAN):** تنظیمات مودیان (`keysanfactor` — پرمیشن‌هایش از اپ moadian شامل keysan_factor و درخواست استعلام).

۹ مدل «shortcutPerms» ندارند (در «انتخاب همه» کلی اعمال نمی‌شوند چون پرمیشن‌شان ساختار متفاوت دارد): موجودی اول دوره، مانده اول دوره، گزارش ها، مشاهده حساب ها، تنظیمات، دعوت نامه، اعلان، تنظیمات مودیان، پی نوشت های فاکتور.

## ۸) اقدامات ویژه (به‌جز get/create/update/delete)

برچسب فارسی واقعی از کاتالوگ — این اقدامات دکمه/شرکت جدا در فرم‌ها دارند:

| اقدام (codename head) | مدل‌ها | معنی فارسی و اثر |
|---|---|---|
| `verify` / `unVerify` (۱۲ مدل) | کارگاه، ردیف پیمان، قرارداد، حکم کارگزینی، پرسنل، خانواده پرسنل، پرسنل کارگاه، وام، کسورات اختیاری، مرخصی و غیبت، ماموریت، حقوق و دستمزد | **نهایی/غیرنهایی کردن** رکورد حقوق و دستمزد. رکورد `is_verified` شده فقط‌خواندنی است (`can-edit: !is_verified`) |
| `firstConfirm` / `secondConfirm` (۵ مدل) | تسویه تنخواه، بارگیری، بارگیری شرکت نفت، حواله حمل‌ونقل، پرداخت رانندگان متفرقه | **تایید اول / تایید دوم** — گردش کار دومرحله‌ای |
| `lock` / `lockOwn` (۱۷ مدل) | سند، فاکتور خرید/فروش/برگشتی، دریافت، پرداخت، انتقال بانکی، ضمانتی‌ها، تنخواه، تعدیل‌ها، حواله مصرفی، انتقال انبار، انبارگردانی | **قفل کردن رکورد** (افزونه LOCK_SANADS بسته ۴) — قفل‌شده دیگر قابل ویرایش نیست |
| `define` (۱۰ مدل) | سند، دریافت، پرداخت، انتقال بانکی، ضمانتی‌ها، تنخواه، انتقال انبار، تعدیل ورودی/خروجی | **قطعی کردن** — «قطعی کردن سند» (انتقال از غیرقطعی به قطعی؛ دکمه define روی فرم) |
| `reorder` | سند | «مرتب کردن کد اسناد بر اساس تاریخ» (افزونه REORDER_SANADS) |
| `close` / `cancelClosing` / `move` | سال مالی | بستن / لغو بستن / انتقال سال مالی |
| `convert` | پیش‌فاکتور خرید/فروش | «تبدیل پیش فاکتور … به فاکتور» (نسخه Own: تبدیل پیش‌فاکتور **خود**) |
| `changeStatus` / `changeStatusOwn` | چک دریافتنی/پرداختنی | «تغییر وضعیت» چک (گردش وضعیت) |
| `submit` | چک دریافتنی/پرداختنی | «ثبت چک دریافتی/پرداختنی» |
| `revoke` / `revokeOwn` | کد بارگیری | ابطال شماره بارنامه |
| `import` | حساب‌ها، کالا | «وارد کردن حساب ها / کالا» |
| `getPersons/getBuyers/getSellers/getTreasury` | حساب‌ها | مشاهده اشخاص / حساب‌های خریدار / فروشنده / خزانه (پرمیشن‌های autocomplete) |
| `send` | اعلان | «ارسال اعلان به سایر کاربران شرکت» |
| `changePassword(Own)` | کاربران | «تغییر کلمه عبور کاربران» |
| `addUser` / `extendSubscription` | اشتراک | افزودن کاربر اشتراک / تمدید اشتراک (پنل مالک) |
| `sort.inventory` | کالا | مرتب‌سازی کاردکس کالا |

## ۹) موتور اجرا — منطق دقیق hasPerm (از سورس)

```js
hasPerm(action, modelName, item = null):
  user = store.user
  if user.is_superuser → true
  if company && user.id == company.superuser → true
  roles = user.roles.filter(r => r.company == company.id)
  for role in roles:
    for perm in role.permissions:
      p = perm.codename.split(".")      // ["get", "saleFactor"] یا ["updateOwn", "sanad"]
      if p[0].startsWith(action) && p[1].startsWith(modelName):
          if !item            → true                       // چک سطح منو/دکمه
          if !p.includes("Own") → true                     // پرمیشن کامل
          if item.created_by == user.id → true             // Own: فقط رکورد خودش
          (ادامه جستجو)
  return false
```

نکات دقیق برای بازسازی:
1. تطبیق با `startsWith` است — `hasPerm("", perm)` یعنی «هر اقدامی روی مدل perm» (همان چیزی که فیلتر منو/تب‌ها استفاده می‌کند).
2. پرمیشن `updateOwn.x` هم در چک `hasPerm("update","x")` پاس می‌شود؛ محدودیت فقط وقتی `item` پاس داده شود اعمال می‌گردد.
3. خروجی‌های ترکیبی: کاربر با چند نقش = اجتماع پرمیشن‌ها.
4. `permissionBasename` هر کامپوننت، اسم مدل پرمیشن خودش است (فاکتورها بر اساس type: buy→`buyFactor`، sale→`saleFactor`، backFromBuy→`backFromBuyFactor`، fpi→`firstPeriodInventory`…).

## ۱۰) اعمال دسترسی در UI (چه چیزی چگونه مخفی/قفل می‌شود)

### ۱۰-۱) منوی کناری (sidebar) — فیلتر بازگشتی از سورس:
```
هر آیتم منو:
  اگر extensionName دارد و hasActiveExtension(extensionName) == false → مخفی
  elif perm دارد → visible = (Array.isArray(perm) ? perm.some(p=>hasPerm("",p)) : hasPerm("",perm))
  elif children دارد → visible = حداقل یک فرزند visible
  else → visible
```
یعنی دو شرط **AND** هستند: افزونه فعال + پرمیشن نقش.

### ۱۰-۲) تب‌های داخل صفحات: فقط تب‌هایی که `hasPerm("", tab.perm)` پاس شوند رندر می‌شوند (مثل تب‌های کارگاه/ردیف پیمان).

### ۱۰-۳) دکمه‌های فرم‌ها (mixin عمومی m-form):
- `canSubmit` : رکورد جدید → `hasPerm("create", basename, item)` ؛ ویرایش → `hasPerm("update", basename, item)`
- `canDelete` : `hasPerm("delete", basename, item)`
- دکمه‌های خاص: قطعی (`define`)، قفل (`lock`)، تایید (`verify`)، تبدیل (`convert`)، تغییر وضعیت چک (`changeStatus`) — هر کدام با پرمیشن خودش.

### ۱۰-۴) نقش فعلی کاربر جاری: صفحه نقش‌ها/کاربران خودش با پرمیشن‌های `role`/`user`/`userInvitation` محافظت می‌شود (مدل‌های همین سند).

## ۱۱) قفل‌های سطح رکورد (مستقل از نقش)

حتی با پرمیشن کامل، این قفل‌ها ویرایش را می‌بندند:

| قفل | کجا | قانون |
|---|---|---|
| `is_verified` | حقوق و دستمزد (۱۲ مدل) | رکورد نهایی‌شده فقط‌خواندنی؛ با unVerify باز می‌شود |
| `is_locked` | اسناد/فاکتورها/تراکنش‌ها | قفل دستی (LOCK_SANADS) یا سیستمی؛ `canEdit = !is_auto_created && !is_locked` |
| `is_auto_created` | اسناد خودکار | اسناد تولیدی سیستم قابل ویرایش/حذف نیستند |
| وضعیت چک | چک‌ها | حذف فقط قبل از ثبت/با گردش وضعیت مجاز (`canDelete` بسته به تعداد statusChanges)؛ چک «ابطال/برگشتی» (`revoked`) قابل ویرایش نیست |
| سال مالی بسته | مانده اول دوره و همه رکوردهای سال | بعد از بستن سال، ویرایش رکوردهای آن سال بسته است (`isClosedSource`) |
| سند قطعی | اسناد | سند قطعی فقط با گردش خاص باز می‌شود؛ ویرایش سند غیرقطعی با پرمیشن update |

## ۱۲) گردش‌های تایید (Approval)

- **تایید دومرحله‌ای** (تسویه تنخواه و بارگیری/حواله حمل‌ونقل): رکورد پس از ثبت در انتظار «تایید اول» است؛ کاربر با `firstConfirm` تایید اول، کاربر با `secondConfirm` تایید دوم را می‌زند (می‌تواند دو نفر مختلف باشند).
- **تاییدکنندگان خروجی** (افزونه FORM_VERIFIERS، صفحه `/panel/exportVerifiers`، perm `exportVerifier`): جدولی با ستون‌های «فرم | نام | سمت» — تعریف می‌کند خروجی/چاپ هر فرم باید توسط چه سمت/نامی تایید شود (مهر دیجیتال روی خروجی).
- **سند غیرقطعی → قطعی**: با پرمیشن `define.sanad` («قطعی کردن سند»)؛ بعد از قطعی با `lock` قفل می‌شود.

## ۱۳) افزونه‌ها و اشتراک — تعیین‌کننده دسترسی به ماژول‌ها

منطق `hasActiveExtension(ext)`:
1. اگر شرکت ندارد → false.
2. INVENTORY_CLERK: اگر `stocktaking_gift` → true.
3. از `current_extensions` همه افزونه‌های `is_active:true` جمع می‌شود؛ پلن‌های پلکانی خودشان بسته‌ای از افزونه‌ها را باز می‌کنند:
   - **ONE** (اقتصادی): REMINDER, ACCOUNT_BALANCE, FACTORS_EXPORT
   - **TWO** (استاندارد): ONE + ACCOUNTS_EXPORT, ACCOUNTS_TREE, PRE_FACTOR, FACTOR_EXPENSES, PRE_FACTOR_TO_FACTOR, GET_ACCOUNT_BALANCE_IN_FACTOR, GET_ACCOUNT_TURNOVER_IN_FACTOR, WAREHOUSE_RECEIPT_AND_REMITTANCE, BAZARGANI_DASHBOARD, WAREHOUSE_INVENTORY, SALE_REPORT, JOURNAL_REPORT, **ROLES**, CREATE_NEW_CHEQUE, CREATE_NEW_IMPREST, WAREHOUSE_TRANSFER, TRANSACTION, ALL_WARES_INVENTORY
   - **THREE** (حرفه‌ای): TWO + ACCOUNT_MAX_BED_BES, MANUAL_SANAD, REORDER_SANADS, GET_DEFINED_SANADS, ACCOUNTING_DASHBOARD, WARE_MIN_MAX_INVENTORY, WARE_MIN_MAX_SALE_PRICE, WARE_TREE, WARE_PRICE, GROUP_PRICE_CHANGE, WARE_IMPORT, RECEIPT_AND_REMITTANCE, SET_VISITOR_IN_FACTOR, GET_LAST_SELL_PRICE_IN_FACTOR, GET_WARE_BALANCE_IN_FACTOR, GET_INVENTORY_IN_FACTOR, GET_ACCOUNT_LAST_SELL_PRICE_IN_FACTOR, FACTOR_TO_BACK_FACTOR, FACTOR_QUICK_SETTLEMENT, WAREHOUSE_DASHBOARD, SORATHESAB_TAFSILI, BUY_REPORT, GENERAL_INCOME_STATEMENT, SEND_MESSAGE, **MOADIAN**, WOOCOMMERCE_API, **PAYROLL**
   - **FOUR** (قدرتمند): THREE + EIGHT_LEVEL_ACCOUNTING, LOCK_SANADS, GET_EMPTY_SANADS, GET_INBALANCE_SANADS, REPORT_DASHBOARD, DAEMI_SYSTEM, FIRST_IN_FIRST_OUT_PRICING, WARE_MULTIPLE_UNITS, FACTOR_DEFAULT_ACCOUNTS, CONSUMPTION_WARE_FACTOR, INVENTORY_CLERK, SIX_AND_EIGHT_LEVEL_BALANCE, CONTRARY_NATURE_ACCOUNTS, ALL_WAREHOUSES_INVENTORY, DETAILED_INCOME_STATEMENT, PROFESSIONAL_REPORT, **OWN_PERMISSIONS**, **FORM_VERIFIERS**

نتیجه: **افزونه ROLES از بسته ۲** — در بسته ۱ صفحه نقش‌ها/کاربران پیشرفته نیست؛ **OWN_PERMISSIONS و FORM_VERIFIERS و LOCK_SANADS فقط بسته ۴**؛ مودیان و حقوق‌ودستمزد از بسته ۳ به بالا.

صفحه اشتراک (`/panel/package`): کارت «بسته فعلی» + «افزونه‌های خریداری شده» با ستون‌های «نام افزونه | تاریخ انقضا | روزهای باقیمانده».

## ۱۴) محدودیت اقساط/بدهی اشتراک (کلید قفل کل پنل)

`GET /installments/access/` (زنده): `{access_level:"FULL", restricting_contract_id, payment_url:"https://app.sobhan.cloud/panel/installments", overdue_amount, overdue_count, nearest_due}`.

- `access_level` غیر از FULL یعنی پنل محدود است؛ پاسخ ۴۰۳ سرور با `{code:"INSTALLMENT_LOCKED", detail:…}` همراه است.
- رفتار فرانت: نوتیفیکیشن هشدار + emit رویداد `installments:restricted` + در صورت `INSTALLMENT_LOCKED` ریدایرکت اجباری به صفحه «مدیریت اقساط» (مگر همین صفحه باز باشد).

## ۱۵) مدیریت کاربران، دعوت‌نامه و ویزیتور

### ۱۵-۱) کاربران شرکت (`companies/companyUsers`)
فرم/جدول کاربران (`/panel/users`): ستون‌ها نام، نام خانوادگی، نام نمایشی، نام کاربری، فعال، ویزیتور. فیلدهای فرم:
- کد ملی (فقط‌خواندنی)، شماره موبایل (غیرقابل ویرایش)، نام، نام خانوادگی (از پروفایل کاربر می‌آید)
- **نام نمایشی جهت خروجی‌ها** (`nickname`) — نامی که در چاپ/خروجی‌ها (مثل تهیه‌کننده سند) ظاهر می‌شود
- **سال های مالی** (چندانتخابی) — دسترسی سال مالی
- **نقش ها** (چندانتخابی از نقش‌های همان شرکت)
- سوییچ **فعال** (`is_active`) — غیرفعال = ورود/کار ممنوع
- سوییچ **ویزیتور** (`is_visitor`) — نقش ویزیور ماژول توزیع

### ۱۵-۲) دعوت‌نامه (`companies/companyUserInvitations`)
- فرم ثبت: شماره موبایل (با `users/search/<mobile>/` چک می‌شود — اگر ثبت‌شده باشد نام خودکار می‌آید)، **کد تایید** (کد دعوت که با کاربر به اشتراک گذاشته می‌شود)، نام و نام خانوادگی، نام نمایشی، سال های مالی، نقش ها.
- جدول لیست دعوت‌ها: نام و نام خانوادگی، کد ملی، کد تایید، **وضعیت** با مقادیر: `p`=در انتظار بررسی، `a`=پذیرفته شده، `r`=رد شده (`users/invitations/changeStatus`).
- سمت دعوت‌شونده: تب «لیست دعوت ها» در پروفایل خودش دعوت‌ها را می‌بیند و می‌پذیرد (`users/invitations`).
- دکمه‌های فرم: ثبت، ثبت و صدور جدید.

### ۱۵-۳) ویزیتور
`is_visitor` کاربر + افزونه توزیع + پرمیشن‌های `distributions.*` (ویزیتور ها، بازه کمیسیون، تحویل فاکتور جهت توزیع) — ویزیتور فقط به بخش توزیع/مشاهده فاکتورهای خودش دسترسی دارد؛ در فاکتورها با افزونه SET_VISITOR_IN_FACTOR انتخاب ویزیتور می‌آید.

## ۱۶) جدول API های سیستم دسترسی

| اندپوینت | متد | کارکرد |
|---|---|---|
| `users/currentUser/` | GET | پروفایل کامل + شرکت فعال + سال مالی فعال + نقش‌ها |
| `users/permissions/list` | GET | کاتالوگ کامل ۱۱۳۵ پرمیشن |
| `users/roles/list` / `create` / `update/<id>` / `delete/<id>` | CRUD | نقش‌های شرکت |
| `users/roles/create/default` | POST | ساخت ۳ نقش پیش‌فرض |
| `companies/companyUsers/` | GET/POST/PUT | اعضای شرکت + دسترسی‌ها |
| `companies/companyUserInvitations/` | GET/POST | دعوت‌نامه‌ها |
| `users/search/<mobile>/` | GET | جستجوی کاربر برای دعوت |
| `users/invitations` / `users/invitations/changeStatus` | GET/POST | دعوت‌های دریافتی و تغییر وضعیت |
| `installments/access/` | GET | سطح محدودیت بدهی اقساط |
| `users/changePassword`, `users/changePasswordByVerificationCode`, `users/changePhoneByVerificationCode` | POST | امنیت حساب |
| `users/sendVerificationCode`, `users/checkVerificationCode` | POST | ورود/تایید با OTP |
| `users/secretKey` | GET | کلید ۲FA |

## ۱۷) قواعد بازسازی برای AI (خلاصه الزامی)

1. چهار چک AND برای دیدن هر چیز: عضویت شرکت → افزونه فعال → سال مالی تخصیص‌یافته → پرمیشن نقش.
2. مالک شرکت (`company.superuser`) و سوپریوزر پلتفرم از همه چک‌های پرمیشن عبور می‌کنند.
3. پرمیشن = `action.ModelName` (با -Own اختیاری)؛ تطبیق startsWith؛ Own یعنی `created_by == current user`.
4. منو با فیلتر بازگشتی extensionName/perm رندر می‌شود؛ هیچ مسیر محافظت‌شده‌ای نباید بدون perm در منو بیاید.
5. هر فرم: دکمه ثبت/حذف/ویرایش با hasPerm؛ رکوردها با قفل‌های is_verified/is_locked/is_auto_created/سال بسته چک شوند.
6. سه نقش پیش‌فرض با دکمه «ایجاد نقش‌های اولیه سیستم» ساخته می‌شوند (مدیر سیستم/حسابدار ~۹۲۷ پرمیشن، انباردار ~۱۱۱).
7. بدون بسته ۲: صفحه نقش‌ها نیست؛ بدون ۴: Own/قفل/تاییدکننده خروجی نیست؛ بدون ۳: مودیان و حقوق نیست.
8. بدهی سررسید → access_level غیر FULL → ریدایرکت اجباری به اقساط.
