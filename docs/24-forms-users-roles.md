# 24. فرم‌های کاربران و نقش‌ها

**Users** سه تب: کاربران (companyUsers)، نقش‌ها (perm role, extensionName ROLES)، دعوت‌نامه‌ها (perm user).

**Roles editor (hR)**: API users/permissions/list — بارگذاری 1135 مجوز، مدل‌ها با operations و rawPermissions — ساختار کامل در docs/15.

**دعوت‌نامه**: UserInvitations با وضعیت‌های p/pending, a/accepted, r/rejected.


---


### Users — `users/:id?`

- **کامپوننت** `Users` (obj=365, render=223)
  - data: activeTab
  - computed: tabs
  - TAB lR:
    - **کامپوننت** `Users~lR` (obj=1038, render=3844)
      - data: baseUrl, appendSlash, roles, financialYears, permissionBasename, cols
      - computed: title
      - methods: getItemTemplate, getData, setRoles, getSerialized, createDefaultRoles, success
      - فیلدها (labels):  * کد ملی | شماره موبایل | نام | نام خانوادگی | نام نمایشی جهت خروجی ها | سال های مالی | نقش ها | فعال | ویزیتور
      - v-model: item.user.username | item.user.phone | item.user.first_name | item.user.last_name | item.nickname | item.financialYears | item.roles | item.is_active | item.is_visitor
      - API: users/roles/create/default
      - متون UI: افزودن کاربر  |  افزودن کاربر جدید  |  ایجاد نقش‌های پیش‌فرض  |  ایجاد نقش‌های اولیه سیستم 
  - TAB hR:
    - **کامپوننت** `Users~hR` (obj=11405, render=5890)
      - data: baseUrl, permissionBasename, items, modelSearch, rawPermissions, operations, cols
      - computed: title, exportBaseUrl, createUrl, updateUrl, deleteUrl, otherPermissions, models, filteredModels
      - methods: showModelPermissions, getPermissionBtns, getPermissionByCodename, hasShortcutPerms, getModelOtherPermissions, isModelPermission, getItemTemplate, clearForm, getPermissionsTemplate, setItem, isCheckedPermission, getData, setRoles, getPermissions, success, setAll, getSerialized
      - فیلدها (labels):  * نام
      - v-model: item.name | modelSearch | showModelPermissions(model) | item[model.modelKey] | item[model.ownModelKey] | item[model.otherModelKey][permission.id]
      - API: users/permissions/list
      - متون UI: دسترسی ها | عدم انتخاب همه  | انتخاب همه  | fa-times |  غیر فعال کردن همه  | fa-check-double |  فعال کردن همه  | fa-user-shield |  همه مواردی که خود کاربر ثبت کرده است 
  - TAB FR:
      - متون UI: دعوت نامه | لیست دعوت ها
      - **کامپوننت** `Users~FR>UserInvitationsList` (obj=1343, render=1834)
        - data: baseUrl, appendSlash, confirmInvitationDialog, roles, items, invitations, invitation, confirmationCode, financialYears, permissionBasename
        - computed: invitationsHeaders, title, cols
        - methods: confirmInvitation, changeInvitationStatus, success, getInvitations, success
        - فیلدها (labels): کد تایید دریافتی
        - v-model: confirmInvitationDialog | confirmationCode
        - API: users/invitations/changeStatus | users/invitations
        - متون UI:  لیست دعوت ها  | تایید دعوت  | رد دعوت  | - | تایید دعوت |  لطفا کد تاییدی که از کسب و کار  |  دریافت کرده اید را وارد کنید  | تایید 
      - **کامپوننت** `Users~FR>UserInvitations` (obj=1286, render=2681)
        - data: baseUrl, appendSlash, roles, items, financialYears, permissionBasename, userExists
        - computed: title, cols
        - methods: searchUser, success, error, checkSubmit, getItemTemplate, getData
        - فیلدها (labels): * شماره موبایل  | * کد تایید | نام و نام خانوادگی | نام نمایشی جهت خروجی ها | سال های مالی | نقش ها
        - v-model: item.username | item.confirmation_code | item.name | item.nickname | item.financialYears | item.roles
        - API: users/search/
        - متون UI:  کاربران  |  نمایش کاربران 
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### Roles — `roles`

- **کامپوننت** `Roles` (obj=365, render=223)
  - data: activeTab
  - computed: tabs
  - TAB lR:
    - **کامپوننت** `Roles~lR` (obj=1038, render=3844)
      - data: baseUrl, appendSlash, roles, financialYears, permissionBasename, cols
      - computed: title
      - methods: getItemTemplate, getData, setRoles, getSerialized, createDefaultRoles, success
      - فیلدها (labels):  * کد ملی | شماره موبایل | نام | نام خانوادگی | نام نمایشی جهت خروجی ها | سال های مالی | نقش ها | فعال | ویزیتور
      - v-model: item.user.username | item.user.phone | item.user.first_name | item.user.last_name | item.nickname | item.financialYears | item.roles | item.is_active | item.is_visitor
      - API: users/roles/create/default
      - متون UI: افزودن کاربر  |  افزودن کاربر جدید  |  ایجاد نقش‌های پیش‌فرض  |  ایجاد نقش‌های اولیه سیستم 
  - TAB hR:
    - **کامپوننت** `Roles~hR` (obj=11405, render=5890)
      - data: baseUrl, permissionBasename, items, modelSearch, rawPermissions, operations, cols
      - computed: title, exportBaseUrl, createUrl, updateUrl, deleteUrl, otherPermissions, models, filteredModels
      - methods: showModelPermissions, getPermissionBtns, getPermissionByCodename, hasShortcutPerms, getModelOtherPermissions, isModelPermission, getItemTemplate, clearForm, getPermissionsTemplate, setItem, isCheckedPermission, getData, setRoles, getPermissions, success, setAll, getSerialized
      - فیلدها (labels):  * نام
      - v-model: item.name | modelSearch | showModelPermissions(model) | item[model.modelKey] | item[model.ownModelKey] | item[model.otherModelKey][permission.id]
      - API: users/permissions/list
      - متون UI: دسترسی ها | عدم انتخاب همه  | انتخاب همه  | fa-times |  غیر فعال کردن همه  | fa-check-double |  فعال کردن همه  | fa-user-shield |  همه مواردی که خود کاربر ثبت کرده است 
  - TAB FR:
      - متون UI: دعوت نامه | لیست دعوت ها
      - **کامپوننت** `Roles~FR>UserInvitationsList` (obj=1343, render=1834)
        - data: baseUrl, appendSlash, confirmInvitationDialog, roles, items, invitations, invitation, confirmationCode, financialYears, permissionBasename
        - computed: invitationsHeaders, title, cols
        - methods: confirmInvitation, changeInvitationStatus, success, getInvitations, success
        - فیلدها (labels): کد تایید دریافتی
        - v-model: confirmInvitationDialog | confirmationCode
        - API: users/invitations/changeStatus | users/invitations
        - متون UI:  لیست دعوت ها  | تایید دعوت  | رد دعوت  | - | تایید دعوت |  لطفا کد تاییدی که از کسب و کار  |  دریافت کرده اید را وارد کنید  | تایید 
      - **کامپوننت** `Roles~FR>UserInvitations` (obj=1286, render=2681)
        - data: baseUrl, appendSlash, roles, items, financialYears, permissionBasename, userExists
        - computed: title, cols
        - methods: searchUser, success, error, checkSubmit, getItemTemplate, getData
        - فیلدها (labels): * شماره موبایل  | * کد تایید | نام و نام خانوادگی | نام نمایشی جهت خروجی ها | سال های مالی | نقش ها
        - v-model: item.username | item.confirmation_code | item.name | item.nickname | item.financialYears | item.roles
        - API: users/search/
        - متون UI:  کاربران  |  نمایش کاربران 
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### UserInvitations — `userInvitations`

- **کامپوننت** `UserInvitations` (obj=365, render=223)
  - data: activeTab
  - computed: tabs
  - TAB lR:
    - **کامپوننت** `UserInvitations~lR` (obj=1038, render=3844)
      - data: baseUrl, appendSlash, roles, financialYears, permissionBasename, cols
      - computed: title
      - methods: getItemTemplate, getData, setRoles, getSerialized, createDefaultRoles, success
      - فیلدها (labels):  * کد ملی | شماره موبایل | نام | نام خانوادگی | نام نمایشی جهت خروجی ها | سال های مالی | نقش ها | فعال | ویزیتور
      - v-model: item.user.username | item.user.phone | item.user.first_name | item.user.last_name | item.nickname | item.financialYears | item.roles | item.is_active | item.is_visitor
      - API: users/roles/create/default
      - متون UI: افزودن کاربر  |  افزودن کاربر جدید  |  ایجاد نقش‌های پیش‌فرض  |  ایجاد نقش‌های اولیه سیستم 
  - TAB hR:
    - **کامپوننت** `UserInvitations~hR` (obj=11405, render=5890)
      - data: baseUrl, permissionBasename, items, modelSearch, rawPermissions, operations, cols
      - computed: title, exportBaseUrl, createUrl, updateUrl, deleteUrl, otherPermissions, models, filteredModels
      - methods: showModelPermissions, getPermissionBtns, getPermissionByCodename, hasShortcutPerms, getModelOtherPermissions, isModelPermission, getItemTemplate, clearForm, getPermissionsTemplate, setItem, isCheckedPermission, getData, setRoles, getPermissions, success, setAll, getSerialized
      - فیلدها (labels):  * نام
      - v-model: item.name | modelSearch | showModelPermissions(model) | item[model.modelKey] | item[model.ownModelKey] | item[model.otherModelKey][permission.id]
      - API: users/permissions/list
      - متون UI: دسترسی ها | عدم انتخاب همه  | انتخاب همه  | fa-times |  غیر فعال کردن همه  | fa-check-double |  فعال کردن همه  | fa-user-shield |  همه مواردی که خود کاربر ثبت کرده است 
  - TAB FR:
      - متون UI: دعوت نامه | لیست دعوت ها
      - **کامپوننت** `UserInvitations~FR>UserInvitationsList` (obj=1343, render=1834)
        - data: baseUrl, appendSlash, confirmInvitationDialog, roles, items, invitations, invitation, confirmationCode, financialYears, permissionBasename
        - computed: invitationsHeaders, title, cols
        - methods: confirmInvitation, changeInvitationStatus, success, getInvitations, success
        - فیلدها (labels): کد تایید دریافتی
        - v-model: confirmInvitationDialog | confirmationCode
        - API: users/invitations/changeStatus | users/invitations
        - متون UI:  لیست دعوت ها  | تایید دعوت  | رد دعوت  | - | تایید دعوت |  لطفا کد تاییدی که از کسب و کار  |  دریافت کرده اید را وارد کنید  | تایید 
      - **کامپوننت** `UserInvitations~FR>UserInvitations` (obj=1286, render=2681)
        - data: baseUrl, appendSlash, roles, items, financialYears, permissionBasename, userExists
        - computed: title, cols
        - methods: searchUser, success, error, checkSubmit, getItemTemplate, getData
        - فیلدها (labels): * شماره موبایل  | * کد تایید | نام و نام خانوادگی | نام نمایشی جهت خروجی ها | سال های مالی | نقش ها
        - v-model: item.username | item.confirmation_code | item.name | item.nickname | item.financialYears | item.roles
        - API: users/search/
        - متون UI:  کاربران  |  نمایش کاربران 
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### Companies — `companies`

- **کامپوننت** `Companies` (obj=401, render=223)
  - data: activeTab
  - computed: tabs
  - TAB W_:
    - **کامپوننت** `Companies~W_` (obj=890, render=529)
      - data: step, isCreatingCompany
      - methods: surveyFinished, createCompany, success, error
      - v-model: step
      - API: subscriptions/createCompany
      - **کامپوننت** `Companies~W_>SurveySteps` (obj=2423, render=1940)
        - data: loading, questions, index, answers, skipped, advancing
        - computed: current, isLast
        - methods: toFa, start, selection, isSelected, isDisabled, save, success, choose, continueMultiple, forward, back, skipRest
        - API: users/survey/questions/ | users/survey/answers/
        - متون UI: برای اینکه سبحان را متناسب با کسب‌وکار شما آماده کنیم | fa-arrow-right |  قبلی  | رد شدن | fa-check |  ادامه 
      - **کامپوننت** `Companies~W_>Packages` (obj=156, render=552)
        - data: billingCycle
        - methods: selectPackage
        - v-model: billingCycle
        - متون UI: لیست قیمت سبحان | بر اساس نیاز خود بهترین بسته را انتخاب کنید.
      - **کامپوننت** `Companies~W_>Extensions` (obj=190, render=917)
        - data: billingCycle, selectedExtensions
        - methods: selectExtensions
        - v-model: selectedExtensions
        - متون UI: افزونه های سبحان | در این بخش، می‌توانید افزونه‌های مورد نیاز خود را انتخاب کنید. | مرحله بعد | به افزونه ای نیاز ندارم
      - **کامپوننت** `Companies~W_>CreateCompany` (obj=2292, render=7032)
        - data: companyData, showAccountantDialog, showDaemiWarningDialog, acceptedDaemiWarning, invitations, warehouseSystems
        - computed: currentYear, isDaemi, hasDaemiSystem, invitationCount
        - methods: confirmDaemiSystem, cancelDaemiSystem, setDefaults, viewInvitations, getInvitations, success, continueToNextStep, createCompany, selectAccountant
        - watch: handler
        - فیلدها (labels): نام کسب و کار | نام سال مالی | سیستم انبار | شروع سال مالی | پایان سال مالی
        - v-model: companyData.name | companyData.financialYear.name | companyData.financialYear.warehouse_system | companyData.financialYear.start | companyData.financialYear.end | showDaemiWarningDialog | showAccountantDialog
        - API: users/invitations
        - متون UI: تعریف کسب و کار |  لیست دعوت‌ها  | fa-user-plus | اطلاعات کسب و کار و سال مالی خود را تعریف کنید. |  ابرمالی سبحان امکان نگهداری موجودی کلا به روش ادواری و دائمی را دارد  |  در روش دائمی شما میتوانید بهای تمام شده کالا فروش رفته را به صورت لحظه ای مشاهده کنید  |  اما در روش ادواری تنها در پایان دوره مالی با بستن سال مالی بصورت خودکار محاسبه میشود  |  سیستم انبار تنها در زمان ایجاد کسب‌وکار قابل انتخاب است و پس از آن امکان تغییر آن وجود ندارد  | شروع به کار با سبحان | توجه: |  شماره تماس پشتیبانی: ۰۹۰۰۱۰۴۰۷۵۲  |  هشدار انتخاب سیستم انبار دائمی  |  سیستم انبار دائمی برای کسب‌وکارهایی مناسب است که با فرآیندهای انبارداری و حسابداری موجودی کالا آشنایی کافی دارند.  |  در این روش، موجودی کالا و بهای تمام‌شده به‌صورت لحظه‌ای محاسبه می‌شود و عملیات مالی و انباری به یکدیگر وابسته هستند.  |  در صورت استفاده نادرست ممکن است با موارد زیر مواجه شوید:  | مغایرت موجودی کالا | منفی شدن موجودی انبار | اختلال در بهای تمام‌شده کالا | مشکل در ویرایش یا حذف فاکتورهای قدیمی | تغییر در محاسبات مالی با ویرایش اسناد گذشته |  پس از ایجاد کسب‌وکار، امکان تغییر سیستم انبار از دائمی به ادواری یا بالعکس وجود ندارد.  |  بازگشت به ادواری  |  متوجه شدم و ادامه می‌دهم  |  حسابداری بلدی یا حسابدار داری؟  |  اگه نه، خیالت راحت! 
  - TAB YR:
    - **کامپوننت** `Companies~YR` (obj=1126, render=6657)
      - data: baseUrl, permissionBasename, items, cols, TYPES
      - computed: title, exportBaseUrl, createUrl, updateUrl, deleteUrl, canSubmit, shenaseMeliRules
      - methods: getData, getCompanies, success, getSerialized
      - فیلدها (labels):  نوع کسب و کار |  * نام کسب و کار | لوگو | شناسه ملی | مدیر سیستم | کد اقتصادی | شماره ثبت |  تاریخ ثبت | تلفن 1 | تلفن 2 | فکس | ایمیل | کد پستی | وبسایت | کشور | آدرس 1 | آدرس 2 | توضیحات
      - v-model: item.is_real | item.name | item.logo | item.shenase | item.superuser_name | item.eghtesadi_code | item.ceo_name | item.ceo_national_code | item.sabt_number | item.sabt_date | item.phone1 | item.phone2 | item.fax | item.email | item.postal_code | item.website | item.country | item.address1 | item.address2 | item.explanation
      - API: companies/list
      - متون UI: fa-check |  کسب و کار فعال  | fa-power-off |  فعال سازی 
  - TAB QR:
    - **کامپوننت** `Companies~QR` (obj=1519, render=3877)
      - data: baseUrl, permissionBasename, items, settingUpFinancialYearDialog, warehouseSystems, cols
      - computed: title, exportBaseUrl, createUrl, updateUrl, deleteUrl
      - methods: getItemTemplate, getData, getSerialized
      - فیلدها (labels):  * نام | * سیستم انبار |  * شروع |  * پایان | توضیحات
      - v-model: item.name | item.warehouse_system | item.start | item.end | item.explanation | settingUpFinancialYearDialog
      - متون UI:  ابرمالی سبحان امکان نگهداری موجودی کلا به روش ادواری و دائمی را دارد  |  در روش دائمی شما میتوانید بهای تمام شده کالا فروش رفته را به صورت لحظه ای مشاهده کنید  |  اما در روش ادواری تنها در پایان دوره مالی با بستن سال مالی بصورت خودکار محاسبه میشود  | fa-check |  سال مالی فعال  | fa-power-off |  فعال سازی  |  تبریک !  |  شما برای اولین بار کسب و کار خود را راه اندازی کردید  |  برای شروع کار با سامانه اولین سال مالی خود را ثبت و فعال کنید  |  متوجه شدم 
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### CreateNewCompany — `createNewCompany`

- **کامپوننت** `CreateNewCompany` (obj=401, render=223)
  - data: activeTab
  - computed: tabs
  - TAB W_:
    - **کامپوننت** `CreateNewCompany~W_` (obj=890, render=529)
      - data: step, isCreatingCompany
      - methods: surveyFinished, createCompany, success, error
      - v-model: step
      - API: subscriptions/createCompany
      - **کامپوننت** `CreateNewCompany~W_>SurveySteps` (obj=2423, render=1940)
        - data: loading, questions, index, answers, skipped, advancing
        - computed: current, isLast
        - methods: toFa, start, selection, isSelected, isDisabled, save, success, choose, continueMultiple, forward, back, skipRest
        - API: users/survey/questions/ | users/survey/answers/
        - متون UI: برای اینکه سبحان را متناسب با کسب‌وکار شما آماده کنیم | fa-arrow-right |  قبلی  | رد شدن | fa-check |  ادامه 
      - **کامپوننت** `CreateNewCompany~W_>Packages` (obj=156, render=552)
        - data: billingCycle
        - methods: selectPackage
        - v-model: billingCycle
        - متون UI: لیست قیمت سبحان | بر اساس نیاز خود بهترین بسته را انتخاب کنید.
      - **کامپوننت** `CreateNewCompany~W_>Extensions` (obj=190, render=917)
        - data: billingCycle, selectedExtensions
        - methods: selectExtensions
        - v-model: selectedExtensions
        - متون UI: افزونه های سبحان | در این بخش، می‌توانید افزونه‌های مورد نیاز خود را انتخاب کنید. | مرحله بعد | به افزونه ای نیاز ندارم
      - **کامپوننت** `CreateNewCompany~W_>CreateCompany` (obj=2292, render=7032)
        - data: companyData, showAccountantDialog, showDaemiWarningDialog, acceptedDaemiWarning, invitations, warehouseSystems
        - computed: currentYear, isDaemi, hasDaemiSystem, invitationCount
        - methods: confirmDaemiSystem, cancelDaemiSystem, setDefaults, viewInvitations, getInvitations, success, continueToNextStep, createCompany, selectAccountant
        - watch: handler
        - فیلدها (labels): نام کسب و کار | نام سال مالی | سیستم انبار | شروع سال مالی | پایان سال مالی
        - v-model: companyData.name | companyData.financialYear.name | companyData.financialYear.warehouse_system | companyData.financialYear.start | companyData.financialYear.end | showDaemiWarningDialog | showAccountantDialog
        - API: users/invitations
        - متون UI: تعریف کسب و کار |  لیست دعوت‌ها  | fa-user-plus | اطلاعات کسب و کار و سال مالی خود را تعریف کنید. |  ابرمالی سبحان امکان نگهداری موجودی کلا به روش ادواری و دائمی را دارد  |  در روش دائمی شما میتوانید بهای تمام شده کالا فروش رفته را به صورت لحظه ای مشاهده کنید  |  اما در روش ادواری تنها در پایان دوره مالی با بستن سال مالی بصورت خودکار محاسبه میشود  |  سیستم انبار تنها در زمان ایجاد کسب‌وکار قابل انتخاب است و پس از آن امکان تغییر آن وجود ندارد  | شروع به کار با سبحان | توجه: |  شماره تماس پشتیبانی: ۰۹۰۰۱۰۴۰۷۵۲  |  هشدار انتخاب سیستم انبار دائمی  |  سیستم انبار دائمی برای کسب‌وکارهایی مناسب است که با فرآیندهای انبارداری و حسابداری موجودی کالا آشنایی کافی دارند.  |  در این روش، موجودی کالا و بهای تمام‌شده به‌صورت لحظه‌ای محاسبه می‌شود و عملیات مالی و انباری به یکدیگر وابسته هستند.  |  در صورت استفاده نادرست ممکن است با موارد زیر مواجه شوید:  | مغایرت موجودی کالا | منفی شدن موجودی انبار | اختلال در بهای تمام‌شده کالا | مشکل در ویرایش یا حذف فاکتورهای قدیمی | تغییر در محاسبات مالی با ویرایش اسناد گذشته |  پس از ایجاد کسب‌وکار، امکان تغییر سیستم انبار از دائمی به ادواری یا بالعکس وجود ندارد.  |  بازگشت به ادواری  |  متوجه شدم و ادامه می‌دهم  |  حسابداری بلدی یا حسابدار داری؟  |  اگه نه، خیالت راحت! 
  - TAB YR:
    - **کامپوننت** `CreateNewCompany~YR` (obj=1126, render=6657)
      - data: baseUrl, permissionBasename, items, cols, TYPES
      - computed: title, exportBaseUrl, createUrl, updateUrl, deleteUrl, canSubmit, shenaseMeliRules
      - methods: getData, getCompanies, success, getSerialized
      - فیلدها (labels):  نوع کسب و کار |  * نام کسب و کار | لوگو | شناسه ملی | مدیر سیستم | کد اقتصادی | شماره ثبت |  تاریخ ثبت | تلفن 1 | تلفن 2 | فکس | ایمیل | کد پستی | وبسایت | کشور | آدرس 1 | آدرس 2 | توضیحات
      - v-model: item.is_real | item.name | item.logo | item.shenase | item.superuser_name | item.eghtesadi_code | item.ceo_name | item.ceo_national_code | item.sabt_number | item.sabt_date | item.phone1 | item.phone2 | item.fax | item.email | item.postal_code | item.website | item.country | item.address1 | item.address2 | item.explanation
      - API: companies/list
      - متون UI: fa-check |  کسب و کار فعال  | fa-power-off |  فعال سازی 
  - TAB QR:
    - **کامپوننت** `CreateNewCompany~QR` (obj=1519, render=3877)
      - data: baseUrl, permissionBasename, items, settingUpFinancialYearDialog, warehouseSystems, cols
      - computed: title, exportBaseUrl, createUrl, updateUrl, deleteUrl
      - methods: getItemTemplate, getData, getSerialized
      - فیلدها (labels):  * نام | * سیستم انبار |  * شروع |  * پایان | توضیحات
      - v-model: item.name | item.warehouse_system | item.start | item.end | item.explanation | settingUpFinancialYearDialog
      - متون UI:  ابرمالی سبحان امکان نگهداری موجودی کلا به روش ادواری و دائمی را دارد  |  در روش دائمی شما میتوانید بهای تمام شده کالا فروش رفته را به صورت لحظه ای مشاهده کنید  |  اما در روش ادواری تنها در پایان دوره مالی با بستن سال مالی بصورت خودکار محاسبه میشود  | fa-check |  سال مالی فعال  | fa-power-off |  فعال سازی  |  تبریک !  |  شما برای اولین بار کسب و کار خود را راه اندازی کردید  |  برای شروع کار با سامانه اولین سال مالی خود را ثبت و فعال کنید  |  متوجه شدم 
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### FinancialYears — `financialYears`

- **کامپوننت** `FinancialYears` (obj=401, render=223)
  - data: activeTab
  - computed: tabs
  - TAB W_:
    - **کامپوننت** `FinancialYears~W_` (obj=890, render=529)
      - data: step, isCreatingCompany
      - methods: surveyFinished, createCompany, success, error
      - v-model: step
      - API: subscriptions/createCompany
      - **کامپوننت** `FinancialYears~W_>SurveySteps` (obj=2423, render=1940)
        - data: loading, questions, index, answers, skipped, advancing
        - computed: current, isLast
        - methods: toFa, start, selection, isSelected, isDisabled, save, success, choose, continueMultiple, forward, back, skipRest
        - API: users/survey/questions/ | users/survey/answers/
        - متون UI: برای اینکه سبحان را متناسب با کسب‌وکار شما آماده کنیم | fa-arrow-right |  قبلی  | رد شدن | fa-check |  ادامه 
      - **کامپوننت** `FinancialYears~W_>Packages` (obj=156, render=552)
        - data: billingCycle
        - methods: selectPackage
        - v-model: billingCycle
        - متون UI: لیست قیمت سبحان | بر اساس نیاز خود بهترین بسته را انتخاب کنید.
      - **کامپوننت** `FinancialYears~W_>Extensions` (obj=190, render=917)
        - data: billingCycle, selectedExtensions
        - methods: selectExtensions
        - v-model: selectedExtensions
        - متون UI: افزونه های سبحان | در این بخش، می‌توانید افزونه‌های مورد نیاز خود را انتخاب کنید. | مرحله بعد | به افزونه ای نیاز ندارم
      - **کامپوننت** `FinancialYears~W_>CreateCompany` (obj=2292, render=7032)
        - data: companyData, showAccountantDialog, showDaemiWarningDialog, acceptedDaemiWarning, invitations, warehouseSystems
        - computed: currentYear, isDaemi, hasDaemiSystem, invitationCount
        - methods: confirmDaemiSystem, cancelDaemiSystem, setDefaults, viewInvitations, getInvitations, success, continueToNextStep, createCompany, selectAccountant
        - watch: handler
        - فیلدها (labels): نام کسب و کار | نام سال مالی | سیستم انبار | شروع سال مالی | پایان سال مالی
        - v-model: companyData.name | companyData.financialYear.name | companyData.financialYear.warehouse_system | companyData.financialYear.start | companyData.financialYear.end | showDaemiWarningDialog | showAccountantDialog
        - API: users/invitations
        - متون UI: تعریف کسب و کار |  لیست دعوت‌ها  | fa-user-plus | اطلاعات کسب و کار و سال مالی خود را تعریف کنید. |  ابرمالی سبحان امکان نگهداری موجودی کلا به روش ادواری و دائمی را دارد  |  در روش دائمی شما میتوانید بهای تمام شده کالا فروش رفته را به صورت لحظه ای مشاهده کنید  |  اما در روش ادواری تنها در پایان دوره مالی با بستن سال مالی بصورت خودکار محاسبه میشود  |  سیستم انبار تنها در زمان ایجاد کسب‌وکار قابل انتخاب است و پس از آن امکان تغییر آن وجود ندارد  | شروع به کار با سبحان | توجه: |  شماره تماس پشتیبانی: ۰۹۰۰۱۰۴۰۷۵۲  |  هشدار انتخاب سیستم انبار دائمی  |  سیستم انبار دائمی برای کسب‌وکارهایی مناسب است که با فرآیندهای انبارداری و حسابداری موجودی کالا آشنایی کافی دارند.  |  در این روش، موجودی کالا و بهای تمام‌شده به‌صورت لحظه‌ای محاسبه می‌شود و عملیات مالی و انباری به یکدیگر وابسته هستند.  |  در صورت استفاده نادرست ممکن است با موارد زیر مواجه شوید:  | مغایرت موجودی کالا | منفی شدن موجودی انبار | اختلال در بهای تمام‌شده کالا | مشکل در ویرایش یا حذف فاکتورهای قدیمی | تغییر در محاسبات مالی با ویرایش اسناد گذشته |  پس از ایجاد کسب‌وکار، امکان تغییر سیستم انبار از دائمی به ادواری یا بالعکس وجود ندارد.  |  بازگشت به ادواری  |  متوجه شدم و ادامه می‌دهم  |  حسابداری بلدی یا حسابدار داری؟  |  اگه نه، خیالت راحت! 
  - TAB YR:
    - **کامپوننت** `FinancialYears~YR` (obj=1126, render=6657)
      - data: baseUrl, permissionBasename, items, cols, TYPES
      - computed: title, exportBaseUrl, createUrl, updateUrl, deleteUrl, canSubmit, shenaseMeliRules
      - methods: getData, getCompanies, success, getSerialized
      - فیلدها (labels):  نوع کسب و کار |  * نام کسب و کار | لوگو | شناسه ملی | مدیر سیستم | کد اقتصادی | شماره ثبت |  تاریخ ثبت | تلفن 1 | تلفن 2 | فکس | ایمیل | کد پستی | وبسایت | کشور | آدرس 1 | آدرس 2 | توضیحات
      - v-model: item.is_real | item.name | item.logo | item.shenase | item.superuser_name | item.eghtesadi_code | item.ceo_name | item.ceo_national_code | item.sabt_number | item.sabt_date | item.phone1 | item.phone2 | item.fax | item.email | item.postal_code | item.website | item.country | item.address1 | item.address2 | item.explanation
      - API: companies/list
      - متون UI: fa-check |  کسب و کار فعال  | fa-power-off |  فعال سازی 
  - TAB QR:
    - **کامپوننت** `FinancialYears~QR` (obj=1519, render=3877)
      - data: baseUrl, permissionBasename, items, settingUpFinancialYearDialog, warehouseSystems, cols
      - computed: title, exportBaseUrl, createUrl, updateUrl, deleteUrl
      - methods: getItemTemplate, getData, getSerialized
      - فیلدها (labels):  * نام | * سیستم انبار |  * شروع |  * پایان | توضیحات
      - v-model: item.name | item.warehouse_system | item.start | item.end | item.explanation | settingUpFinancialYearDialog
      - متون UI:  ابرمالی سبحان امکان نگهداری موجودی کلا به روش ادواری و دائمی را دارد  |  در روش دائمی شما میتوانید بهای تمام شده کالا فروش رفته را به صورت لحظه ای مشاهده کنید  |  اما در روش ادواری تنها در پایان دوره مالی با بستن سال مالی بصورت خودکار محاسبه میشود  | fa-check |  سال مالی فعال  | fa-power-off |  فعال سازی  |  تبریک !  |  شما برای اولین بار کسب و کار خود را راه اندازی کردید  |  برای شروع کار با سامانه اولین سال مالی خود را ثبت و فعال کنید  |  متوجه شدم 
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### UserTurnover — `userTurnover`

- **کامپوننت** `UserTurnover` (obj=767, render=714)
  - data: printUrl, filters
  - computed: url, title, headers
  - methods: format_date, format_time


### Visitors — `visitors/:level`

- **کامپوننت** `Visitors` (obj=1358, render=0)
  - data: item, baseUrl, appendSlash, cols
  - computed: title, permissionBasename, parentTitle, items, parentItems, visitorsDefaultAccount, receiveTypes
  - methods: getData, getTitle, getItemTemplate


### guests — `guests`

- **کامپوننت** `guests` (obj=664, render=725)
  - data: filters, url, permissionBasename, citizenship, headers
  - computed: title, items
  - methods: getData
  - فیلدها (labels):  نوع مهمان
  - v-model: filters.citizenship


### reservation — `reservation`

- **کامپوننت** `reservation` (obj=878, render=1417)
  - data: item, baseUrl, permissionBasename, rules, cols
  - computed: title, items, createUrl, updateUrl, deleteUrl
  - methods: getItemTemplate, getData, getSerialized
  - فیلدها (labels): نام رزرواسیون *  | توضیحات | فعال
  - v-model: item.name | item.description | item.is_active


### reservationsList — `reservationsList`

- **کامپوننت** `reservationsList` (obj=1740, render=2157)
  - data: filters, item, receiversDialog, receiversDatatableFilters, receiversDatatableHeaders, url, permissionBasename, citizenship, headers, optionsViewReservation
  - computed: title, items, additional_guests
  - methods: redirectToPage, openReceiversDialog
  - v-model: receiversDialog
  - متون UI:  مشاهده  |  مشاهده ورود  |  مشاهده خروج  | fa fa-users |  مهمان ها  | مهمان ها


### rooms — `rooms`

- **کامپوننت** `rooms` (obj=884, render=2383)
  - data: item, baseUrl, permissionBasename, rules, cols
  - computed: title, items, createUrl, updateUrl, deleteUrl
  - methods: getData, getSerialized
  - فیلدها (labels): نام اتاق *  | نوع اتاق | طبقه | ظرفیت اتاق | قیمت اتاق برای هر شب | توضیحات
  - v-model: item.name | item.room_type | item.floor | item.capacity | item.price_per_night | item.explanation


### checkIn — `checkIn/:id?`

- **کامپوننت** `checkIn` (obj=6444, render=5934)
  - data: permissionBasename, filters, baseUrl, dont_have, paymentMethod, citizenship, headers
  - computed: title, reservationTypeList, createUrl, updateUrl, deleteUrl, inputTableHeight, filteredRows, disabledDates, minDate, maxDate
  - methods: getData, getRowTemplate, calculatePrice, checkFormAndSubmit, setDefaultLeader, fetchGuestInfo, getSerialized, getItemByPosition, success, error, setItem
  - watch: rows, handler, handler, handler
  - فیلدها (labels): انتخاب اتاق |  * تاریخ ورود |  * تاریخ خروج | مبلغ قابل پرداخت | نحوه پرداخت | مبلغ پرداختی | نوع رزرواسیون | نام رزرو کننده
  - v-model: item.room | item.check_in_date | item.expected_check_out_date | item.total_amount | item.payment_method | item.paid_amount | item.reservation | item.leader_guest | item.citizenship | item.national_id | item.first_name | item.last_name | item.phone_number | item.address
  - API: lodging/check-ins/ | lodging/checkInByPosition/
  - متون UI: اطلاعات مهمان‌ها | delete | fa-trash |  برای رزرو خروج ثبت شده است 
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value
    - data: localValue, mask, isDirty, id
    - methods: getValue, change, setToday
    - watch: value


### checkOut — `checkOut/:id?`

- **کامپوننت** `checkOut` (obj=4460, render=3988)
  - data: permissionBasename, baseUrl, item, reservation, dateDialog, dateNow, reservedRooms, userReservations, first, dont_have
  - computed: isCheckoutDue, title, createUrl, updateUrl, deleteUrl, remainingAmount, minDate, maxDate
  - methods: fetchCheckout, success, roomText, getReservedRooms, success, calculatePrice, clearForm, submitHandle, checkFormAndSubmit, updateReservation, getSerialized, getItemByPosition, success, error, getDateTime, success, setItem
  - watch: handler, handler
  - فیلدها (labels): انتخاب اتاق - نام رزرو کننده - تاریخ رزرو | کاربر رزرو کننده | تاریخ ورود | تاریخ خروج | مبلغ پرداخت شده | سایر هزینه و خدمات | کل مبلغ رزرو | مبلغ باقی مانده
  - v-model: item.check_in | reservation.leader_guest.full_name | reservation.check_in_date | reservation.expected_check_out_date | reservation.paid_amount | item.additional_charges | reservation.total_amount | remainingAmount | dateDialog
  - API: lodging/check-outs/ | lodging/reservedRooms/ | lodging/checkOutByPosition/ | home/time
  - متون UI:  fa-info  |  با تغییر تاریخ، کل مبلغ رزرو به صورت خودکار تغییر میکند.(بر اساس قیمت اتاق)  | آیا اطمینان دارید؟ |  تاریخ خروج مهمان با تاریخ امروز متفاوت است!!!  | خیر | تایید
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value
    - data: localValue, mask, isDirty, id
    - methods: getValue, change, setToday
    - watch: value
