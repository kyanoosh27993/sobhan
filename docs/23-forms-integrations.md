# 23. یکپارچه‌سازی‌ها و ارتباطات

**ووکامرس**: تب‌های store (ایجاد/ویرایش فروشگاه، رمز، cleanup)، synchronize-products (همگام‌سازی کالاها)، woocommerce-products (import)، defaultAccountsWoocommerce (حساب‌های پیش‌فرض ووکامرس). APIها: store/woocommerce-products، store/synchronize-products، store/woo/cleanup/.

**پیامک و یادآور**: NotificationForm/NotificationsList؛ یادآوری اقساط از طریق پیامک (متن تور: «در صورت تأخیر، نرم‌افزار ابتدا فقط‌خواندنی و سپس قفل می‌شه»). ثبت یادآور با packages ONE..FOUR.

**پروفایل و امنیت**: Profile (ورود دومرحله‌ای با پیامک).


---


### WoocommerceProductImport — `woocommerce-product-import`

- **کامپوننت** `WoocommerceProductImport` (obj=478, render=223)
  - data: activeTab
  - computed: tabs
  - TAB g$:
    - **کامپوننت** `WoocommerceProductImport~g$` (obj=1299, render=4836)
      - data: dialog, accept_dialog, item, store, isEditing, serverProcessing, baseUrl, currencyItems
      - computed: title, cols
      - methods: goToWoocommerceDefaults, createStore, success, getStore, success, resetPassword, success
      - watch: $route
      - فیلدها (labels): نام کاربری فروشگاه | آدرس سایت (همراه با ...http وارد شود) | API Key | API Secret | واحد پول قیمت‌های فروشگاه
      - v-model: item.user | item.domain | item.api_consumer_key | item.api_consumer_secret | item.currency_unit | dialog | accept_dialog
      - API: store/create | store/store | store/reset-password
      - متون UI:  تنظیمات اتصال به API وبسایت ووکامرس  |  تغییر رمز عبور فروشگاه  |  برای تعریف کاربر فروشگاه روی دکمه زیر کلیک کنید  |  تعریف کاربر فروشگاه  |  مشخصات کاربر فروشگاه  | نام کاربری: | رمز عبور: |  fa-info  |  برای استفاده از افزونه حسابداری ووکامرس، حساب های پیشفرض ووکامرس را وارد کنید.  |  بستن  |  وارد کردن حساب های پیشفرض ووکامرس  |  توجه!  |  آیا برای تغییر رمز عبور فروشگاه اطمینان دارید؟  |  تغییر رمز عبور 
  - TAB zO:
    - **کامپوننت** `WoocommerceProductImport~zO` (obj=3847, render=9915)
      - data: importing, syncing, importDialog, importedDialog, items, importedProducts, showNotImported, closeWarningDialog, cleanupDialog, cleanupResult, selectedItems, selectedProductsToImport, filters, selectedProduct
      - computed: title, url, headers, isFormValid, categoryError, warehouseError, unitError, pricingTypeError
      - methods: toggleNotImported, triggerCleanup, importProduct, confirmCleanup, success, error, resetForm, confirmImport, success, setSkuForImportedProducts, success, closeImportedDialog, showCloseWarningDialog, forceCloseImportedDialog
      - فیلدها (labels): دسته بندی کالا * | انبار * | واحد کالا * | نوع قیمت گذاری *
      - v-model: importDialog | selectedProduct.parent | selectedProduct.warehouse | selectedProduct.unit | selectedProduct.pricingType | importedDialog | closeWarningDialog | cleanupDialog | cleanupResult
      - API: store/woo/cleanup/ | store/woocommerce-products | store/synchronize-products
      - متون UI:  دریافت دوباره اطلاعات  | fa-filter | fa-file-import | fa-cog |  تنظیمات وارد کردن محصول  | fa-check | fa-check-circle |  هماهنگی SKU بین سبحان و ووکامرس  | توجه: | fa-box | fa-sync |  ست کردن SKU در ووکامرس  |  بستن  | fa-exclamation-triangle |  هشدار مهم  | توجه: این عملیات فقط یک بار قابل انجام است! |  در صورت بستن این صفحه، امکان ست کردن SKU در ووکامرس از بین خواهد رفت.  |  • این فرآیند فقط در این مرحله قابل انجام است |  • پس از بستن، امکان هماهنگی SKU وجود ندارد |  • برای تکمیل هماهنگی بین سیستم‌ها، حتماً باید SKU ست شود  | fa-times |  بستن صفحه (عدم هماهنگی)  | fa-arrow-right |  بازگشت و تکمیل هماهنگی  |  تأیید عملیات پاک‌سازی متادیتا 
  - TAB cI:
    - **کامپوننت** `WoocommerceProductImport~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### defaultAccountsWoocommerce — `defaultAccountsWoocommerce`

- **کامپوننت** `defaultAccountsWoocommerce` (obj=478, render=223)
  - data: activeTab
  - computed: tabs
  - TAB g$:
    - **کامپوننت** `defaultAccountsWoocommerce~g$` (obj=1299, render=4836)
      - data: dialog, accept_dialog, item, store, isEditing, serverProcessing, baseUrl, currencyItems
      - computed: title, cols
      - methods: goToWoocommerceDefaults, createStore, success, getStore, success, resetPassword, success
      - watch: $route
      - فیلدها (labels): نام کاربری فروشگاه | آدرس سایت (همراه با ...http وارد شود) | API Key | API Secret | واحد پول قیمت‌های فروشگاه
      - v-model: item.user | item.domain | item.api_consumer_key | item.api_consumer_secret | item.currency_unit | dialog | accept_dialog
      - API: store/create | store/store | store/reset-password
      - متون UI:  تنظیمات اتصال به API وبسایت ووکامرس  |  تغییر رمز عبور فروشگاه  |  برای تعریف کاربر فروشگاه روی دکمه زیر کلیک کنید  |  تعریف کاربر فروشگاه  |  مشخصات کاربر فروشگاه  | نام کاربری: | رمز عبور: |  fa-info  |  برای استفاده از افزونه حسابداری ووکامرس، حساب های پیشفرض ووکامرس را وارد کنید.  |  بستن  |  وارد کردن حساب های پیشفرض ووکامرس  |  توجه!  |  آیا برای تغییر رمز عبور فروشگاه اطمینان دارید؟  |  تغییر رمز عبور 
  - TAB zO:
    - **کامپوننت** `defaultAccountsWoocommerce~zO` (obj=3847, render=9915)
      - data: importing, syncing, importDialog, importedDialog, items, importedProducts, showNotImported, closeWarningDialog, cleanupDialog, cleanupResult, selectedItems, selectedProductsToImport, filters, selectedProduct
      - computed: title, url, headers, isFormValid, categoryError, warehouseError, unitError, pricingTypeError
      - methods: toggleNotImported, triggerCleanup, importProduct, confirmCleanup, success, error, resetForm, confirmImport, success, setSkuForImportedProducts, success, closeImportedDialog, showCloseWarningDialog, forceCloseImportedDialog
      - فیلدها (labels): دسته بندی کالا * | انبار * | واحد کالا * | نوع قیمت گذاری *
      - v-model: importDialog | selectedProduct.parent | selectedProduct.warehouse | selectedProduct.unit | selectedProduct.pricingType | importedDialog | closeWarningDialog | cleanupDialog | cleanupResult
      - API: store/woo/cleanup/ | store/woocommerce-products | store/synchronize-products
      - متون UI:  دریافت دوباره اطلاعات  | fa-filter | fa-file-import | fa-cog |  تنظیمات وارد کردن محصول  | fa-check | fa-check-circle |  هماهنگی SKU بین سبحان و ووکامرس  | توجه: | fa-box | fa-sync |  ست کردن SKU در ووکامرس  |  بستن  | fa-exclamation-triangle |  هشدار مهم  | توجه: این عملیات فقط یک بار قابل انجام است! |  در صورت بستن این صفحه، امکان ست کردن SKU در ووکامرس از بین خواهد رفت.  |  • این فرآیند فقط در این مرحله قابل انجام است |  • پس از بستن، امکان هماهنگی SKU وجود ندارد |  • برای تکمیل هماهنگی بین سیستم‌ها، حتماً باید SKU ست شود  | fa-times |  بستن صفحه (عدم هماهنگی)  | fa-arrow-right |  بازگشت و تکمیل هماهنگی  |  تأیید عملیات پاک‌سازی متادیتا 
  - TAB cI:
    - **کامپوننت** `defaultAccountsWoocommerce~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### NotificationForm — `notificationForm/:type`

- **کامپوننت** `NotificationForm` (obj=656, render=223)
  - data: activeTab
  - computed: tabs
  - TAB qI:
    - **کامپوننت** `NotificationForm~qI` (obj=45, render=1642)
      - v-model: row.value
      - متون UI: ویرایش | ثبت
  - TAB mO:
    - **کامپوننت** `NotificationForm~mO` (obj=1293, render=3430)
      - data: item, appendSlash, permissionBasename, serverProcessing, receiversDialog, receiversItem, receiversDatatableFilters, receiversDatatableHeaders
      - computed: title, isReminder, baseUrl, exportBaseUrl, cols
      - methods: getData, openReceiversDialog
      - فیلدها (labels): * عنوان | * توضیحات | * دریافت کننده ها | ارسال زماندار |  * تاریخ |  * ساعت | نمایش pop-up
      - v-model: item.title | item.explanation | item.receivers | item.has_schedule | item.send_date | item.send_time | item.show_pop_up | receiversDialog
      - متون UI: fa fa-users |  نمایش دریافت کننده ها  | دریافت کنندگان
        - data: localValue, mask, isDirty, id
        - methods: change, setToday
        - watch: value
  - TAB mO:
    - **کامپوننت** `NotificationForm~mO` (obj=1293, render=3430)
      - data: item, appendSlash, permissionBasename, serverProcessing, receiversDialog, receiversItem, receiversDatatableFilters, receiversDatatableHeaders
      - computed: title, isReminder, baseUrl, exportBaseUrl, cols
      - methods: getData, openReceiversDialog
      - فیلدها (labels): * عنوان | * توضیحات | * دریافت کننده ها | ارسال زماندار |  * تاریخ |  * ساعت | نمایش pop-up
      - v-model: item.title | item.explanation | item.receivers | item.has_schedule | item.send_date | item.send_time | item.show_pop_up | receiversDialog
      - متون UI: fa fa-users |  نمایش دریافت کننده ها  | دریافت کنندگان
        - data: localValue, mask, isDirty, id
        - methods: change, setToday
        - watch: value
  - TAB bO:
      - data: filters, detailDialog, item
      - computed: title, url, headers
      - methods: openDetailDialog, getItemClass
      - **کامپوننت** `NotificationForm~bO>NotificationDialog` (obj=1307, render=1793)
        - data: pendingStatusIds
        - methods: changeStatus, error, success, onDialogInput, closeDetailDialog
        - API: users/notifications/changeStatus
        - متون UI: ساخته شده در | توسط | در کسب و کار | fa-check-double |  خوانده شد 
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### NotificationsList — `notificationsList`

- **کامپوننت** `NotificationsList` (obj=656, render=223)
  - data: activeTab
  - computed: tabs
  - TAB qI:
    - **کامپوننت** `NotificationsList~qI` (obj=45, render=1642)
      - v-model: row.value
      - متون UI: ویرایش | ثبت
  - TAB mO:
    - **کامپوننت** `NotificationsList~mO` (obj=1293, render=3430)
      - data: item, appendSlash, permissionBasename, serverProcessing, receiversDialog, receiversItem, receiversDatatableFilters, receiversDatatableHeaders
      - computed: title, isReminder, baseUrl, exportBaseUrl, cols
      - methods: getData, openReceiversDialog
      - فیلدها (labels): * عنوان | * توضیحات | * دریافت کننده ها | ارسال زماندار |  * تاریخ |  * ساعت | نمایش pop-up
      - v-model: item.title | item.explanation | item.receivers | item.has_schedule | item.send_date | item.send_time | item.show_pop_up | receiversDialog
      - متون UI: fa fa-users |  نمایش دریافت کننده ها  | دریافت کنندگان
        - data: localValue, mask, isDirty, id
        - methods: change, setToday
        - watch: value
  - TAB mO:
    - **کامپوننت** `NotificationsList~mO` (obj=1293, render=3430)
      - data: item, appendSlash, permissionBasename, serverProcessing, receiversDialog, receiversItem, receiversDatatableFilters, receiversDatatableHeaders
      - computed: title, isReminder, baseUrl, exportBaseUrl, cols
      - methods: getData, openReceiversDialog
      - فیلدها (labels): * عنوان | * توضیحات | * دریافت کننده ها | ارسال زماندار |  * تاریخ |  * ساعت | نمایش pop-up
      - v-model: item.title | item.explanation | item.receivers | item.has_schedule | item.send_date | item.send_time | item.show_pop_up | receiversDialog
      - متون UI: fa fa-users |  نمایش دریافت کننده ها  | دریافت کنندگان
        - data: localValue, mask, isDirty, id
        - methods: change, setToday
        - watch: value
  - TAB bO:
      - data: filters, detailDialog, item
      - computed: title, url, headers
      - methods: openDetailDialog, getItemClass
      - **کامپوننت** `NotificationsList~bO>NotificationDialog` (obj=1307, render=1793)
        - data: pendingStatusIds
        - methods: changeStatus, error, success, onDialogInput, closeDetailDialog
        - API: users/notifications/changeStatus
        - متون UI: ساخته شده در | توسط | در کسب و کار | fa-check-double |  خوانده شد 
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### Profile — `profile`

- **کامپوننت** `Profile` (obj=6433, render=13856)
  - data: modules_display, isEditing, openTab, oldPassword, newPassword, newPasswordRepeat, invitations, pass1_type, pass2_type, pass1_icon, pass2_icon, pass_type, pass_icon, invitation, confirmInvitationDialog, confirmationCode, secretKey, removeSecretKeyDialog, changePhoneDialog, newPhone, phoneVerificationCode, codeSent, change_phone, accept_dialog, canResend, timer, code, new_code, forgotPasswordDialog
  - computed: title, invitationsHeaders
  - methods: sendVerifyCode, sendVerificationCodeWithPhone, success, error, sendCode, changePhone, success, openChangePhoneDialog, setSecretKey, success, removeSecretKey, success, getSecretKey, success, updateProfile, success, changePassword, success, confirmInvitation, changeInvitationStatus, success, getInvitations, success, changeType1, changeType2, changeType, getSerialized, getUpdateSerialized, checkTabFromQuery, copyReferralCode, submitReferralCode, success
  - فیلدها (labels): عکس پروفایل |  * نام | * نام خانوادگی | * شماره موبایل  |  * کلمه عبور فعلی |  * کلمه عبور جدید |  * تکرار کلمه عبور جدید | کد معرف شما | کد تایید | کد تایید دریافتی | * شماره موبایل جدید | کد دریافت شده
  - v-model: openTab | item.profile_picture | item.first_name | item.last_name | item.phone | oldPassword | newPassword | newPasswordRepeat | user.referral_code | removeSecretKeyDialog | secretKey.code | accept_dialog | confirmInvitationDialog | confirmationCode | codeVerified | newPhone | verify_dialog | code | new_code | forgotPasswordDialog
  - API: users/sendVerificationCode | users/changePhoneByVerificationCode | users/secretKey | users/update/ | users/changePassword | users/invitations/changeStatus | users/invitations | users/referral/generate/
  - متون UI: fa-user-secret | مشخصات کاربری | fa-unlock-alt | تغییر کلمه عبور | fa-envelope-open-text | لیست دعوت ها | fa-user-plus | کد معرف |  تغییر شماره موبایل  |  ثبت  |  ویرایش  |  فراموشی رمز عبور؟  |  تایید دعوت  |  رد دعوت  | - |  ایجاد کد معرف  | غیر فعال سازی ورود دو عاملی | برای غیر فعال سازی ورود دو عاملی کد تایید را وارد کنید | بستن  | غیر فعال سازی  |  توجه!  |  آیا از تغییر شماره موبایل اطمینان دارید؟  |  خیر  | بله  | تایید دعوت
    - data: formattedAmount, rules
    - computed: listeners
    - methods: reverseString, setAmount, getAmount, change
    - watch: value
  - **کامپوننت** `Profile>ForgetPasswordDialog` (obj=2260, render=2631)
    - data: codeSent, codeVerified, code, newPassword, newPasswordRepeat, pass1_type, pass2_type, pass1_icon, pass2_icon, timerCount, rules
    - computed: passwordRules, timerDisplay
    - methods: togglePass1Visibility, togglePass2Visibility, closeDialog, sendResetCode, success, error, verifyCode, success, error, resetPasswordWithCode, success, error
    - watch: handler
    - فیلدها (labels): کد دریافت شده | کلمه عبور جدید | تکرار کلمه عبور جدید
    - v-model: code | newPassword | newPasswordRepeat
    - API: users/sendVerificationCode | users/checkVerificationCode | users/changePasswordByVerificationCode
    - متون UI:  بازیابی کلمه عبور  | fa-times |  یک کد تایید به شماره موبایل شما  |  ارسال خواهد شد.  | کد تایید ارسال شده را وارد کنید. | ارسال مجدد کد پس از  | رمز عبور جدید خود را وارد کنید. |  انصراف  |  ارسال کد  |  ارسال دوباره  |  تایید کد  |  ثبت رمز جدید 


### Wallet — `wallet`

- **کامپوننت** `Wallet` (obj=1243, render=3342)
  - data: item, baseUrl, permissionBasename, hasList, serverProcessing, showWithdrawDialog, WithdrawalHistoryDialog, withdrawalItem
  - computed: title, cols, items
  - methods: redirectToGateway, success, submitWithdrawalRequest, success
  - فیلدها (labels): مبلغ افزایش | مبلغ برداشت (ریال) | شماره کارت ۱۶ رقمی
  - v-model: item.amount | showWithdrawDialog | withdrawalItem.amount | withdrawalItem.card_number | WithdrawalHistoryDialog
  - API: subscriptions/withdrawal-requests/
  - متون UI:  موجودی فعلی  |  افزایش موجودی  | fa-cash-plus |  ثبت درخواست برداشت  | fa-history |  لیست درخواست‌های برداشت  | ثبت درخواست برداشت |  انصراف  |  ثبت درخواست 
    - data: data, pricesFilters
    - computed: headers
    - متون UI: درخواست های برداشت


### UserPackage — `package`

- **کامپوننت** `UserPackage` (obj=2368, render=3811)
  - data: loading, dialog, payment, packages, extensions, billingOptions
  - computed: currentPackage, remainingDays, isActive, isOne, isTrial, isPermanent, expiryDate, userExtensions, showExtendButton
  - methods: extendPackage, getPackage, success, getExtensions, success
  - v-model: dialog
  - API: subscriptions/packages/ | subscriptions/extensions
  - متون UI: بسته کاربری شما | بسته فعلی | fa-box |  نام بسته:  | رایگان | fa-calendar-alt |  تاریخ انقضا:  | ندارد! | fa-file-invoice |  تعداد سند ماهانه:  |  تعداد سند باقی‌مانده:  | افزونه‌های خریداری شده | نام افزونه | تاریخ انقضا | روزهای باقیمانده | شما هیچ افزونه‌ای خریداری نکرده‌اید | fa-chevron-down
  - **کامپوننت** `UserPackage>PaymentFlow` (obj=1892, render=854)
    - data: step, amount, autoSubmit, installment, installmentDialog, installmentCartPayload
    - methods: showFactor, buildInstallmentCart, checkInstallmentAvailability, success, error, openInstallment, handleBackFactor, pay, success, error
    - watch: handler
    - v-model: step | installmentDialog
    - API: installments/eligible-plans/ | subscriptions/buyExtensions
    - **کامپوننت** `UserPackage>PaymentFlow>ShoppingCard` (obj=2247, render=2363)
      - data: loadedOptions, billingCycleLabels
      - computed: options, packageOption, ready, canContinue, packageCredit, items, totalAmount
      - methods: loadOptions, success, getPrice
      - watch: handler
      - API: subscriptions/purchase-options/
      - متون UI:  سبد خرید  | ردیف | عنوان | مبلغ (تومان) | fa-minus-circle |  کسر ما به تفاوت بسته فعلی  | fa-question-circle | مبلغ استفاده‌نشده از آنچه برای بسته فعلی پرداخت کرده‌اید، به نسبت روزهای باقی‌مانده از فاکتور کسر می‌شود. | مجموع (تومان) |  ادامه  | fa-arrow-left
    - **کامپوننت** `UserPackage>PaymentFlow>Factor` (obj=2133, render=4212)
      - data: paymentDialog, payFromWallet, discountCode, discountAmount, loading, verifyingDiscount, discountVerified, referralCode, referralLoading, walletBalance
      - computed: rawWalletBalance, maxUsableWalletAmount, tax, finalAmount, buttonConfig
      - methods: verifyDiscountCode, success, error, openPaymentDialog, pay, submitReferralCodeManually, success, error
      - فیلدها (labels): کد معرف
      - v-model: discountCode | referralCode | payFromWallet
      - API: subscriptions/verifyDiscountCode | subscriptions/referral/verify/
      - متون UI:  تایید فاکتور  |  مشاهده سبد خرید  | مبلغ فاکتور | تخفیف | مالیات ارزش افزوده | کسر از کیف پول | مبلغ قابل پرداخت (تومان) | کد تخفیف دارید؟ | اعمال | معرف دارید؟ |  ثبت  | fa-calendar-alt |  خرید اقساطی  | موجودی کیف پول شما | تومان
    - **کامپوننت** `UserPackage>PaymentFlow>InstallmentPlanDialog` (obj=5047, render=10993)
      - computed: firstInstallmentLabel, firstInstallmentAtActivation, directCheckout, quoteReady, canSubmit, submitLabel, downPaymentRial, cheapestPlanId, title
      - methods: percent, reset, close, buyCash, isSelectable, offerFor, badgeText, badgeClass, loadPlans, success, selectPlan, changeDownPayment, payload, loadPreview, success, error, openTerms, success, submit, success, error, startCheckout, success, error
      - watch: value
      - فیلدها (labels): پیش‌پرداخت دلخواه (تومان) | توضیحات (اختیاری)
      - v-model: downPaymentToman | userNote | agreed | termsDialog
      - API: installments/eligible-plans/ | installments/preview/ | installments/terms/ | installments/requests/ | installments/checkout/
      - متون UI:  قیمت نقدی با احتساب مالیات:  | fa-times | fa-check-circle | درخواست شما ثبت شد و در حال بررسی است |  نتیجه بررسی از طریق پیامک به شما اطلاع داده می‌شود.  |  مشاهده مدیریت اقساط  | یک طرح انتخاب کن |  خرید اقساطی بدون پیش‌پرداخت  | پیش‌پرداخت:  | مبلغ کل:  | حداقل پیش‌پرداخت:  |  در حال حاضر طرح اقساطی فعالی وجود ندارد.  |  جدول سررسیدها  |  تاریخ‌ها تقریبی است و پس از فعال‌شدن قرارداد، از روز فعال‌سازی محاسبه می‌شود.  | قیمت پایه سبد خرید (بدون تخفیف) | تخفیف | مالیات ارزش افزوده | مبلغ کل اقساطی | پیش‌پرداخت |  تخفیف‌های اعمال‌شده:  | تخفیف دوره | کد تخفیف |  تخفیف‌های خرید نقدی و کد تخفیف در این طرح اعمال نمی‌شوند.  |  قابل پرداخت هنگام فعال‌سازی  | تومان


### UserUpgrade — `package/upgrade`

- **کامپوننت** `UserUpgrade` (obj=4923, render=3136)
  - data: billingCycle, packages, purchaseOptions, offersByCycle, loadingCycles, paymentDialog, payment, installmentDialog, installment
  - computed: campaign, campaignActive, state, blocking, pendingRequest, offers, offersLoading, discounts, options, disabledReasons, actions, credits, statusLabels, installmentCycles, maxInstallmentCount, monthlyUpsell
  - methods: loadPackages, success, loadPurchaseOptions, success, loadOffers, success, error, offersLoaded, buy, openPayment, openInstallment, buyCashFromInstallment
  - watch: billingCycle
  - v-model: billingCycle | paymentDialog | installmentDialog
  - API: subscriptions/packages/ | subscriptions/purchase-options/ | installments/plan-offers/
  - متون UI:  یک درخواست خرید اقساطی در حال بررسی دارید؛ تا تعیین نتیجه، خرید اقساطی دیگری ممکن نیست.  | مشاهده درخواست | به‌جای ماهانه، سالانه بگیر: |  دیدن سالانه 
    - data: cycles
    - methods: discountLabel
    - متون UI:  قسطی 
    - computed: countdownRendered, hero, headline, summary, badges, featured, endsAt
    - متون UI: بسته‌ی مناسب کسب‌وکارت رو انتخاب کن | fa-check | پرفروش‌ترین بسته، قسطی | تومان | تا پایان جشنواره
      - data: units
      - متون UI: :
  - **کامپوننت** `UserUpgrade>InstallmentPlanDialog` (obj=5047, render=10993)
    - computed: firstInstallmentLabel, firstInstallmentAtActivation, directCheckout, quoteReady, canSubmit, submitLabel, downPaymentRial, cheapestPlanId, title
    - methods: percent, reset, close, buyCash, isSelectable, offerFor, badgeText, badgeClass, loadPlans, success, selectPlan, changeDownPayment, payload, loadPreview, success, error, openTerms, success, submit, success, error, startCheckout, success, error
    - watch: value
    - فیلدها (labels): پیش‌پرداخت دلخواه (تومان) | توضیحات (اختیاری)
    - v-model: downPaymentToman | userNote | agreed | termsDialog
    - API: installments/eligible-plans/ | installments/preview/ | installments/terms/ | installments/requests/ | installments/checkout/
    - متون UI:  قیمت نقدی با احتساب مالیات:  | fa-times | fa-check-circle | درخواست شما ثبت شد و در حال بررسی است |  نتیجه بررسی از طریق پیامک به شما اطلاع داده می‌شود.  |  مشاهده مدیریت اقساط  | یک طرح انتخاب کن |  خرید اقساطی بدون پیش‌پرداخت  | پیش‌پرداخت:  | مبلغ کل:  | حداقل پیش‌پرداخت:  |  در حال حاضر طرح اقساطی فعالی وجود ندارد.  |  جدول سررسیدها  |  تاریخ‌ها تقریبی است و پس از فعال‌شدن قرارداد، از روز فعال‌سازی محاسبه می‌شود.  | قیمت پایه سبد خرید (بدون تخفیف) | تخفیف | مالیات ارزش افزوده | مبلغ کل اقساطی | پیش‌پرداخت |  تخفیف‌های اعمال‌شده:  | تخفیف دوره | کد تخفیف |  تخفیف‌های خرید نقدی و کد تخفیف در این طرح اعمال نمی‌شوند.  |  قابل پرداخت هنگام فعال‌سازی  | تومان
      - متون UI: fa-times | متوجه شدم
    - computed: steps
    - computed: price, isFree, highlight, eligible, otherCycles, creditedPrice, otherCyclesLabel, parent
    - methods: buy
    - متون UI:  پیشنهاد ما · پرفروش‌ترین  | fa-layer-group | fa-check
      - computed: cheapest, campaignOffer, amount, downPayment, count
      - متون UI: · با احتساب مالیات
      - computed: labels, height, outlineColor
      - متون UI: fa-shield-alt
      - computed: isFree, hasDiscount, original, final, discount
      - متون UI: رایگان | برای همیشه
    - computed: cycleLabel, groups
    - methods: cheapest, eligible, installmentAmount, isFree, hasFeature
    - متون UI: مقایسه‌ی کامل بسته‌ها | امکانات |  fa-check  | —
      - computed: labels, height, outlineColor
      - متون UI: fa-shield-alt
      - computed: isFree, hasDiscount, original, final, discount
      - متون UI: رایگان | برای همیشه
  - **کامپوننت** `UserUpgrade>PaymentFlow` (obj=1892, render=854)
    - data: step, amount, autoSubmit, installment, installmentDialog, installmentCartPayload
    - methods: showFactor, buildInstallmentCart, checkInstallmentAvailability, success, error, openInstallment, handleBackFactor, pay, success, error
    - watch: handler
    - v-model: step | installmentDialog
    - API: installments/eligible-plans/ | subscriptions/buyExtensions
    - **کامپوننت** `UserUpgrade>PaymentFlow>ShoppingCard` (obj=2247, render=2363)
      - data: loadedOptions, billingCycleLabels
      - computed: options, packageOption, ready, canContinue, packageCredit, items, totalAmount
      - methods: loadOptions, success, getPrice
      - watch: handler
      - API: subscriptions/purchase-options/
      - متون UI:  سبد خرید  | ردیف | عنوان | مبلغ (تومان) | fa-minus-circle |  کسر ما به تفاوت بسته فعلی  | fa-question-circle | مبلغ استفاده‌نشده از آنچه برای بسته فعلی پرداخت کرده‌اید، به نسبت روزهای باقی‌مانده از فاکتور کسر می‌شود. | مجموع (تومان) |  ادامه  | fa-arrow-left
    - **کامپوننت** `UserUpgrade>PaymentFlow>Factor` (obj=2133, render=4212)
      - data: paymentDialog, payFromWallet, discountCode, discountAmount, loading, verifyingDiscount, discountVerified, referralCode, referralLoading, walletBalance
      - computed: rawWalletBalance, maxUsableWalletAmount, tax, finalAmount, buttonConfig
      - methods: verifyDiscountCode, success, error, openPaymentDialog, pay, submitReferralCodeManually, success, error
      - فیلدها (labels): کد معرف
      - v-model: discountCode | referralCode | payFromWallet
      - API: subscriptions/verifyDiscountCode | subscriptions/referral/verify/
      - متون UI:  تایید فاکتور  |  مشاهده سبد خرید  | مبلغ فاکتور | تخفیف | مالیات ارزش افزوده | کسر از کیف پول | مبلغ قابل پرداخت (تومان) | کد تخفیف دارید؟ | اعمال | معرف دارید؟ |  ثبت  | fa-calendar-alt |  خرید اقساطی  | موجودی کیف پول شما | تومان
    - **کامپوننت** `UserUpgrade>PaymentFlow>InstallmentPlanDialog` (obj=5047, render=10993)
      - computed: firstInstallmentLabel, firstInstallmentAtActivation, directCheckout, quoteReady, canSubmit, submitLabel, downPaymentRial, cheapestPlanId, title
      - methods: percent, reset, close, buyCash, isSelectable, offerFor, badgeText, badgeClass, loadPlans, success, selectPlan, changeDownPayment, payload, loadPreview, success, error, openTerms, success, submit, success, error, startCheckout, success, error
      - watch: value
      - فیلدها (labels): پیش‌پرداخت دلخواه (تومان) | توضیحات (اختیاری)
      - v-model: downPaymentToman | userNote | agreed | termsDialog
      - API: installments/eligible-plans/ | installments/preview/ | installments/terms/ | installments/requests/ | installments/checkout/
      - متون UI:  قیمت نقدی با احتساب مالیات:  | fa-times | fa-check-circle | درخواست شما ثبت شد و در حال بررسی است |  نتیجه بررسی از طریق پیامک به شما اطلاع داده می‌شود.  |  مشاهده مدیریت اقساط  | یک طرح انتخاب کن |  خرید اقساطی بدون پیش‌پرداخت  | پیش‌پرداخت:  | مبلغ کل:  | حداقل پیش‌پرداخت:  |  در حال حاضر طرح اقساطی فعالی وجود ندارد.  |  جدول سررسیدها  |  تاریخ‌ها تقریبی است و پس از فعال‌شدن قرارداد، از روز فعال‌سازی محاسبه می‌شود.  | قیمت پایه سبد خرید (بدون تخفیف) | تخفیف | مالیات ارزش افزوده | مبلغ کل اقساطی | پیش‌پرداخت |  تخفیف‌های اعمال‌شده:  | تخفیف دوره | کد تخفیف |  تخفیف‌های خرید نقدی و کد تخفیف در این طرح اعمال نمی‌شوند.  |  قابل پرداخت هنگام فعال‌سازی  | تومان


### Installments — `installments`

- **کامپوننت** `Installments` (obj=None, render=None)
  - **کامپوننت** `Installments@InstallmentContractDetail` (obj=2216, render=0)
    - data: contract, selectedCount, payQuote, payDialog, earlyDialog, quoting, paying, installmentColors
    - computed: unpaidRows, summaryCards
    - methods: load, success, isUnpaid, isSelected, toggle, openPayDialog, success, error, startPayment, success, error, paySelected, settleEarly, downloadPdf
    - API: installments/contracts/
  - **کامپوننت** `Installments@InstallmentRequestsList` (obj=959, render=0)
    - data: requests, loaded, cancellingId, statusColors
    - methods: load, success, canCancel, cancel, success, error
    - API: installments/requests/
  - **کامپوننت** `Installments@InstallmentsPage` (obj=1698, render=0)
    - data: tab, contracts, loaded, openPanel, paymentResult, pollTimer, contractColors
    - methods: load, success, checkReturnedPayment, success
    - API: installments/contracts/ | installments/payments/


### InstallmentCompletion — `/i/:token`

- **کامپوننت** `InstallmentCompletion` (obj=2135, render=5132)
  - data: summary, problem, accepted, termsDialog, paying
  - computed: firstInstallmentLabel, firstInstallmentAtActivation, paymentLabel, problemTitle
  - methods: url, completionError, load, success, payDownPayment, success, error, startDownPayment, success, error
  - v-model: accepted | termsDialog
  - API: installments/completion/
  - متون UI: fa-file-signature |  تکمیل خرید اقساطی  | مدیریت اقساط | قیمت پایه (بدون تخفیف) | تخفیف | افزایش قیمت اقساطی | مالیات ارزش افزوده | مبلغ کل اقساطی | پیش‌پرداخت | جدول اقساط | قسط | مبلغ (تومان) | سررسید تقریبی | قوانین و مقررات خرید اقساطی |  را مطالعه کرده‌ام و می‌پذیرم  | ابتدا از موجودی کیف پول شما کسر می‌شود و باقی‌مانده از درگاه پرداخت می‌شود.
    - computed: safeHtml
    - متون UI: fa-times | متوجه شدم
      - computed: safeHtml


### SupportCenter — `support`

- **کامپوننت** `SupportCenter` (obj=None, render=None)
  - **کامپوننت** `SupportCenter@FaqBrowser` (obj=1591, render=0)
    - data: query, category, categories, articles, count, loading, timer, dialog, current, feedbackSent
    - methods: load, success, error, open, success, feedback, success, error
    - watch: query, category
    - API: support/faq/categories/ | support/faq/articles/
  - **کامپوننت** `SupportCenter@TicketList` (obj=862, render=0)
    - data: filter, tickets, count, loading
    - computed: hasMore
    - methods: load, success, error, open
    - watch: filter
    - API: support/tickets/
    - data: tab
    - computed: newTicketRoute


### SupportNewTicket — `support/new`

- **کامپوننت** `SupportNewTicket` (obj=2102, render=0)
  - data: categories, form, attachmentIds, viewedFaqIds, uploadsBusy, sending, errors
  - computed: categoryHint, missingFields, missingHint, canSubmit
  - methods: onFaqViewed, onSolved, submit, success, error
  - API: support/categories/ | support/tickets/


### SupportTicket — `support/:number(\\d+)`

- **کامپوننت** `SupportTicket` (obj=None, render=None)
    - data: thumbUrl, fullUrl, dialog
    - computed: isImage, size
    - methods: signedUrl, success, error, openImage, openDocument
  - **کامپوننت** `SupportTicket@RatingBox` (obj=490, render=0)
    - data: score, comment, sending, submitted
    - methods: submit, success, error
    - API: support/tickets/
  - **کامپوننت** `SupportTicket@TicketDetail` (obj=3596, render=0)
    - data: ticket, loading, inFlight, pollTimer, draft, attachmentIds, uploadsBusy, sending, errors
    - computed: canSend, sendHint
    - methods: sameAuthorAsPrevious, startPolling, stopPolling, onVisibilityChange, fetch, success, error, applyTicket, decrementBadge, copyNumber, confirmClose, success, send, success, error
    - watch: number
    - API: support/tickets/
