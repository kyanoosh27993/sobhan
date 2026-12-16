# 19. فرم‌های فروش و خرید

**FactorForm**: مسیر `form/:isPreFactor/:type/:id?` — isPreFactor=true پیش‌فاکتور، type= sell/buy. اتصال مودیان: moadianWorkspaceStatus، moadianCorrectionPending، getInvoiceSubjectStatus (API moadian/keysan/invoiceSubjectStatus/). خروجی فاکتور: چاپ/PDF/اکسل + فاکتور رسمی (OfficialInvoiceInformation).

**فاکتور تجمیعی**: FactorsAggregatedSanadForm — سند تجمیعی فاکتورها.


---


### Factor — `factor`

- **کامپوننت** `Factor` (obj=41, render=84)


### FactorForm — `form/:isPreFactor/:type/:id?`

- **کامپوننت** `FactorForm` (obj=2299, render=0)
  - data: is_invoked, moadianWorkspaceStatus, moadianCorrectionPending, isUpdatingMoadian
  - methods: to, updateMoadian, success, error, getInvoiceSubjectStatus, success, storeItem, success, resetFormAndCloseDialog
  - watch: item
  - API: moadian/keysan/invoiceSubjectStatus/
  - **کامپوننت** `FactorForm>FactorTabs` (obj=3265, render=443)
    - computed: selectedTab, tabs
    - methods: changeRoute
    - v-model: selectedTab
      - computed: fontClassNames
      - methods: handleClick
      - methods: handleClick
  - **کامپوننت** `FactorForm>Accounts` (obj=7535, render=22440)
    - data: BANK_NAMES, CITY_LIST, PROVINCES, item, baseUrl, personTypes, fetchedItems, path, TAX_TYPES
    - computed: rules, max_cart, max_sheba, max_non_iranian_national_code, min_cart, min_sheba, min_non_iranian_national_code, cols, textFilterKeys, title, permissionBasename, parentTitle, itemsType, hasParent, hasDetail, isBank, isPerson, isPartner, items, parentItems, canClear, canEdit, parents, shenaseMeliRules, canDeleteAccount, showActions, filteredCities
    - methods: getRemainType, setItem, success, setPath, getItemTemplate, checkFormAndSubmit, getData, getAccount, getSerialized, getPathTitle, getPathItems, clearPath, clearForm, NumbersTo16Only, NumbersTo24Only, BankNumbersTo24Only
    - watch: parent
    - فیلدها (labels):  *  | نوع | کد |  * نام |  * نوع شخص |  * حساب شخص |  تجاری | l | نام |  * نام کسب و کار | * نوع پرونده مالیاتی | شناسه ملی | کد فراگیر اتباع غیر ایرانی | کد ملی | کد اقتصادی |  * نام شرکت پذیرنده |  * شماره تماس پشتیبانی | سقف بدهکاری | سقف بستانکاری | توضیحات | نام بانک | شماره حساب | نام شعبه | کد شعبه | شماره تماس | کد شبا | شماره کارت  | نرخ پیشفرض فروش | موبایل | شماره تماس 1 | شماره تماس 2 | ایمیل |  استان  |  شهر  | کد پستی | آدرس | فکس | وبسایت | شماره حساب 1 | شماره حساب 2 | شماره شبا | آدرس 1 | آدرس 2 | استفاده در دریافت | استفاده در پرداخت | حساب فعال
    - v-model: item.parent | item.type | item.code | item.name | item.person_type | item.buyer_or_seller | item.is_commercial | item.first_name | item.last_name | item.tax_type | item.melli_code | item.eghtesadi_code | item.acceptor_company_name | item.phone_1 | item[floatAccountType.groupKey] | item.max_bed | item.max_bes | item.explanation | item.bank_name | item.account_number | item.branch_name | item.branch_code | item.phone | item.sheba | item.account_number_1 | item.defaultSalePriceType | item.mobile | item.phone_2 | item.email | item.province | item.city | item.postal_code | item.address_1 | item.fax | item.website | item.account_number_2 | item.address_2 | path[i] | item.show_in_receive_transaction | item.show_in_payment_transaction | item.is_active
    - متون UI:  گردش این حساب  |  بانک  |  کارتخوان  |  درگاه بانکی  |  صندوق  |  تنخواه گردان  |  اشخاص  |  جاری شرکا دریافنتی  |  جاری شرکا پرداختنی  | fa-chevron-left | بدهکار | بستانکار | مانده | تشخیص | مسیر
      - data: formattedAmount, rules
      - computed: listeners
      - methods: reverseString, setAmount, getAmount, change
      - watch: value
  - **کامپوننت** `FactorForm>Wares` (obj=4528, render=16652)
    - data: activeAlignment, item, config, baseUrl, permissionBasename, rowKey, pricesDialog, MOADIAN_SEND_TYPES, rules, send_exclusive
    - computed: moadianProductDescriptionError, pricesDialogWidth, title, isWare, parentItems, items, parents, defaultPricingType, cols, textFilterKeys
    - methods: moadianProductDescriptionLength, submitWare, getConfigs, success, error, setDefaults, getWareTitle, getRowTemplate, getData, unitDisplay, setItem, success, getSerialized, getItemTemplate, exclusiveIdKeyPress
    - watch: config
    - فیلدها (labels):  *  | کد |  * نام | ایران کد | واحد کالا | * واحد کالا | قیمت کالا | نحوه ارسال به مودیان  | نام عمومی  | نوع | شناسه عمومی  | نرخ مالیات ارزش افزوده | نام در سامانه مودیان | شناسه در سامانه مودیان | موجودی کالای منفی |  * نوع قیمت گذاری |  * انبار پیشفرض | بارکد | حداقل فروش | حداکثر فروش | توضیحات | حداقل موجودی | حداکثر موجودی | فعال
    - v-model: item.parent | item.code | item.name | item.iran_code | rows[0].unit | rows[0].prices[salePriceType.id] | rows[0].prices[salePriceTypes[0].id] | send_exclusive | isWare && isEditing | item.base_ware | item.base_ware_title | item.base_ware_type | item.base_ware_code | item.base_ware_value_added_tax | !send_exclusive | item.exclusive_name | item.exclusive_id | item.value_added_tax | item.moadian_product_description | item.check_inventory | item.pricingType | item.warehouse | item.barcode | item.minSale | item.maxSale | item.explanation | item.minInventory | item.maxInventory | item.is_active | pricesDialog | row.unit | row.conversion_factor | row.prices[salePriceType.id] | rows
    - API: companies/config | wares/wares/
    - متون UI:  * واحد و قیمت فروش  |  اضاف کردن چندین واحد و قیمت فروش  |  اطلاعات مربوط به سامانه مودیان  |  شرح شناسه کالا یا خدمت  |  واحد و قیمت فروش  |  واحد کالا از کوچک به بزرگ ثبت شود | ردیف | واحد |  ضریب تبدیل  | واحد پایه | (پیشفرض) | تایید 
    - **کامپوننت** `FactorForm>Wares>CleaveBaseWare` (obj=990, render=0)
      - data: descriptionLimit, entries, isLoading, model, search
      - computed: title, fields, items
      - watch: search, success, model
      - API: wares/baseWareSearch/


### FactorsList — `lists/factors/:type/:isPreFactor`

- **کامپوننت** `FactorsList` (obj=1709, render=844)
  - data: filters, url
  - computed: title, headers
  - methods: to
  - watch: $route
  - متون UI: تسویه
  - **کامپوننت** `FactorsList>FactorTabs` (obj=3265, render=443)
    - computed: selectedTab, tabs
    - methods: changeRoute
    - v-model: selectedTab


### FactorExpenses — `expenses/:factorType`

- **کامپوننت** `FactorExpenses` (obj=1085, render=223)
  - data: activeTab
  - computed: tabs
  - TAB cI:
    - **کامپوننت** `FactorExpenses~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
  - TAB hI:
    - **کامپوننت** `FactorExpenses~hI` (obj=1017, render=2356)
      - data: item, baseUrl, permissionBasename, appendSlash, cols
      - computed: title, items
      - methods: goBuy, goSale, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels):  * نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: هزینه های خرید  | هزینه های فروش 
  - TAB cI:
    - **کامپوننت** `FactorExpenses~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
  - TAB cI:
    - **کامپوننت** `FactorExpenses~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
  - TAB cI:
    - **کامپوننت** `FactorExpenses~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
  - TAB cI:
    - **کامپوننت** `FactorExpenses~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
  - TAB wI:
    - **کامپوننت** `FactorExpenses~wI` (obj=405, render=973)
      - data: item, baseUrl, appendSlash, permissionBasename, cols
      - computed: title, items
      - methods: getData
      - فیلدها (labels):  * نام | توضیحات
      - v-model: item.name | item.explanation
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### LastFactorTabs — `lastFactorsList`

- **کامپوننت** `LastFactorTabs` (obj=2117, render=7850)
  - data: saleFactors, preSaleFactors, backFromSaleFactors, buyFactors, preBuyFactors, backFromBuyFactors
  - computed: headers, list_limit
  - methods: getSaleFactors, success, getPreSaleFactors, success, getBackFromSaleFactors, success, getBuyFactors, success, getPreBuyFactors, success, getBackFromBuyFactors, success, to
  - API: reports/lists/factors?limit=
  - متون UI:  لیست فاکتور ها  |  مشاهده کامل  |  ثبت فاکتور جدید  |  فروش | پیش فاکتور فروش |  برگشت از فروش |  خرید | پیش فاکتور خرید |  برگشت از خرید |  شماره  |  تاریخ  |  مشتری  | ` شرح  |  مبلغ  |  شرح  |  فروشنده 


### FactorsAggregatedSanadForm — `aggregatedSanadForm/:type/:id?`

- **کامپوننت** `FactorsAggregatedSanadForm` (obj=2030, render=2889)
  - data: baseUrl, appendSlash, hasList, hasIdProp, filters, factors, factor
  - computed: title, permissionBasename, headers
  - methods: getItemTemplate, getItemByPosition, success, getData, setItem, getSerialized, success, error
  - فیلدها (labels): شماره |  * تاریخ  | کاربر | توضیحات
  - v-model: item.code | item.date | item.created_by.name | item.explanation | factors
  - API: factors/factorsAggregatedSanads/byPosition
  - متون UI: فاکتور های فعلی (برای حذف فاکتور آن را از انتخاب خارج کنید) | فاکتور هایی که میخواهید اضافه کنید از لیست پایین انتخاب کنید


### FactorsAggregatedSanadsList — `lists/factors/aggregatedSanads/:type`

- **کامپوننت** `FactorsAggregatedSanadsList` (obj=671, render=451)
  - data: filters, url
  - computed: title, headers
  - methods: to
  - watch: $route


### OfficialInvoiceInformation — `subscriptionFactorDetail/:id/official-invoice`

- **کامپوننت** `OfficialInvoiceInformation` (obj=3665, render=0)
  - data: provinces, deadline, serverTime, receivedAt, clockNow, deadlineTimer, values, submitted, ready, loading, saving, errors, message, messageType, requestVersion
  - computed: filteredCities, withinDeadline, url
  - methods: isWithinDeadline, provinceChanged, required, clearError, load, success, error, showError, save, success, error
  - watch: handler
  - API: subscriptions/factor/


### SalePricesList — `lists/salePrices`

- **کامپوننت** `SalePricesList` (obj=720, render=223)
  - data: activeTab
  - computed: tabs
  - TAB Mc:
    - **کامپوننت** `SalePricesList~Mc` (obj=4528, render=16652)
      - data: activeAlignment, item, config, baseUrl, permissionBasename, rowKey, pricesDialog, MOADIAN_SEND_TYPES, rules, send_exclusive
      - computed: moadianProductDescriptionError, pricesDialogWidth, title, isWare, parentItems, items, parents, defaultPricingType, cols, textFilterKeys
      - methods: moadianProductDescriptionLength, submitWare, getConfigs, success, error, setDefaults, getWareTitle, getRowTemplate, getData, unitDisplay, setItem, success, getSerialized, getItemTemplate, exclusiveIdKeyPress
      - watch: config
      - فیلدها (labels):  *  | کد |  * نام | ایران کد | واحد کالا | * واحد کالا | قیمت کالا | نحوه ارسال به مودیان  | نام عمومی  | نوع | شناسه عمومی  | نرخ مالیات ارزش افزوده | نام در سامانه مودیان | شناسه در سامانه مودیان | موجودی کالای منفی |  * نوع قیمت گذاری |  * انبار پیشفرض | بارکد | حداقل فروش | حداکثر فروش | توضیحات | حداقل موجودی | حداکثر موجودی | فعال
      - v-model: item.parent | item.code | item.name | item.iran_code | rows[0].unit | rows[0].prices[salePriceType.id] | rows[0].prices[salePriceTypes[0].id] | send_exclusive | isWare && isEditing | item.base_ware | item.base_ware_title | item.base_ware_type | item.base_ware_code | item.base_ware_value_added_tax | !send_exclusive | item.exclusive_name | item.exclusive_id | item.value_added_tax | item.moadian_product_description | item.check_inventory | item.pricingType | item.warehouse | item.barcode | item.minSale | item.maxSale | item.explanation | item.minInventory | item.maxInventory | item.is_active | pricesDialog | row.unit | row.conversion_factor | row.prices[salePriceType.id] | rows
      - API: companies/config | wares/wares/
      - متون UI:  * واحد و قیمت فروش  |  اضاف کردن چندین واحد و قیمت فروش  |  اطلاعات مربوط به سامانه مودیان  |  شرح شناسه کالا یا خدمت  |  واحد و قیمت فروش  |  واحد کالا از کوچک به بزرگ ثبت شود | ردیف | واحد |  ضریب تبدیل  | واحد پایه | (پیشفرض) | تایید 
      - **کامپوننت** `SalePricesList~Mc>CleaveBaseWare` (obj=990, render=0)
        - data: descriptionLimit, entries, isLoading, model, search
        - computed: title, fields, items
        - watch: search, success, model
        - API: wares/baseWareSearch/
  - TAB fF:
    - **کامپوننت** `SalePricesList~fF` (obj=555, render=1707)
      - data: item, hasConfirmation, formData, baseUrl
      - computed: templateUrl
      - methods: clearForm
      - فیلدها (labels): دسته بندی کالا | انبار | فایل
      - v-model: item.parent | item.warehouse | item.file
      - متون UI:  دانلود قالب 
      - **کامپوننت** `SalePricesList~fF>WarehouseSelect` (obj=732, render=339)
        - data: item
        - computed: items
        - methods: setItem
        - watch: value, item
        - v-model: item
  - TAB kF:
      - data: item, tree, parent, level
      - computed: items, root
      - methods: setServiceTree, setWareTree, setItem, contextMenu, updateRoot, createChildItem
      - متون UI:  نمودار درختی کالا  |  |  |  نمودار درختی خدمات  | fas fa-plus | افزودن فرزند
        - data: searchValue, filteredData
        - computed: childBind
        - methods: performSearch, isLeaf, emitEventToParent, addNode, addNodes, delNode, openTree, expandNode
        - watch: searchValue, data
      - **کامپوننت** `SalePricesList~kF>WaresForm` (obj=4528, render=16652)
        - data: activeAlignment, item, config, baseUrl, permissionBasename, rowKey, pricesDialog, MOADIAN_SEND_TYPES, rules, send_exclusive
        - computed: moadianProductDescriptionError, pricesDialogWidth, title, isWare, parentItems, items, parents, defaultPricingType, cols, textFilterKeys
        - methods: moadianProductDescriptionLength, submitWare, getConfigs, success, error, setDefaults, getWareTitle, getRowTemplate, getData, unitDisplay, setItem, success, getSerialized, getItemTemplate, exclusiveIdKeyPress
        - watch: config
        - فیلدها (labels):  *  | کد |  * نام | ایران کد | واحد کالا | * واحد کالا | قیمت کالا | نحوه ارسال به مودیان  | نام عمومی  | نوع | شناسه عمومی  | نرخ مالیات ارزش افزوده | نام در سامانه مودیان | شناسه در سامانه مودیان | موجودی کالای منفی |  * نوع قیمت گذاری |  * انبار پیشفرض | بارکد | حداقل فروش | حداکثر فروش | توضیحات | حداقل موجودی | حداکثر موجودی | فعال
        - v-model: item.parent | item.code | item.name | item.iran_code | rows[0].unit | rows[0].prices[salePriceType.id] | rows[0].prices[salePriceTypes[0].id] | send_exclusive | isWare && isEditing | item.base_ware | item.base_ware_title | item.base_ware_type | item.base_ware_code | item.base_ware_value_added_tax | !send_exclusive | item.exclusive_name | item.exclusive_id | item.value_added_tax | item.moadian_product_description | item.check_inventory | item.pricingType | item.warehouse | item.barcode | item.minSale | item.maxSale | item.explanation | item.minInventory | item.maxInventory | item.is_active | pricesDialog | row.unit | row.conversion_factor | row.prices[salePriceType.id] | rows
        - API: companies/config | wares/wares/
        - متون UI:  * واحد و قیمت فروش  |  اضاف کردن چندین واحد و قیمت فروش  |  اطلاعات مربوط به سامانه مودیان  |  شرح شناسه کالا یا خدمت  |  واحد و قیمت فروش  |  واحد کالا از کوچک به بزرگ ثبت شود | ردیف | واحد |  ضریب تبدیل  | واحد پایه | (پیشفرض) | تایید 
  - TAB AF:
    - **کامپوننت** `SalePricesList~AF` (obj=335, render=823)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, items
      - methods: getData
      - فیلدها (labels):  * نام
      - v-model: item.name
  - TAB jF:
    - **کامپوننت** `SalePricesList~jF` (obj=2960, render=4536)
      - data: filters, url, bulkDeleteWaresDialog, changeSalePricesDialog, item, salePriceChangesUrl, salePriceChangesDialog, salePriceChangesFilters, wareSalePriceChangesUrl, wareSalePriceChangesDialog, wareSalePriceChangesFilters, salePriceChange
      - computed: title, headers, salePriceChangesHeaders, wareSalePriceChangesHeaders
      - methods: openSalePriceChangesDialog, openWareSalePriceChanges, handleBulkDeleteWaresDialog, submitChangeSalePrice, success, bulkDeleteWares, success
      - فیلدها (labels): افزایش | کاهش | درصد | مبلغ
      - v-model: salePriceChangesDialog | wareSalePriceChangesDialog | changeSalePricesDialog | item.is_increase | item.is_percent | item.rate | bulkDeleteWaresDialog
      - API: wares/changeSalePrices | wares/wares/bulkDelete
      - متون UI: تغییر قیمت موارد فیلتر شده  | تاریخچه تغییر قیمت کالاها و خدمات ها  |  حذف کالا های انتخاب شده  | تاریخچه تغییر قیمت کالا ها و خدمات ها | جزئیات  | جزئیات تغییر قیمت کالا ها | تغییر گروهی قیمت کالا ها | ثبت  | آیا اطمینان دارید؟ | آیا از حدف همه کالا های انتخاب شده مطمئنید؟ کالا های حذف شده قابل بازیابی نمی‌باشند. | خیر | تایید
  - TAB UF:
      - data: filters, cols
      - computed: title
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### SalePriceTypes — `salePriceTypes`

- **کامپوننت** `SalePriceTypes` (obj=720, render=223)
  - data: activeTab
  - computed: tabs
  - TAB Mc:
    - **کامپوننت** `SalePriceTypes~Mc` (obj=4528, render=16652)
      - data: activeAlignment, item, config, baseUrl, permissionBasename, rowKey, pricesDialog, MOADIAN_SEND_TYPES, rules, send_exclusive
      - computed: moadianProductDescriptionError, pricesDialogWidth, title, isWare, parentItems, items, parents, defaultPricingType, cols, textFilterKeys
      - methods: moadianProductDescriptionLength, submitWare, getConfigs, success, error, setDefaults, getWareTitle, getRowTemplate, getData, unitDisplay, setItem, success, getSerialized, getItemTemplate, exclusiveIdKeyPress
      - watch: config
      - فیلدها (labels):  *  | کد |  * نام | ایران کد | واحد کالا | * واحد کالا | قیمت کالا | نحوه ارسال به مودیان  | نام عمومی  | نوع | شناسه عمومی  | نرخ مالیات ارزش افزوده | نام در سامانه مودیان | شناسه در سامانه مودیان | موجودی کالای منفی |  * نوع قیمت گذاری |  * انبار پیشفرض | بارکد | حداقل فروش | حداکثر فروش | توضیحات | حداقل موجودی | حداکثر موجودی | فعال
      - v-model: item.parent | item.code | item.name | item.iran_code | rows[0].unit | rows[0].prices[salePriceType.id] | rows[0].prices[salePriceTypes[0].id] | send_exclusive | isWare && isEditing | item.base_ware | item.base_ware_title | item.base_ware_type | item.base_ware_code | item.base_ware_value_added_tax | !send_exclusive | item.exclusive_name | item.exclusive_id | item.value_added_tax | item.moadian_product_description | item.check_inventory | item.pricingType | item.warehouse | item.barcode | item.minSale | item.maxSale | item.explanation | item.minInventory | item.maxInventory | item.is_active | pricesDialog | row.unit | row.conversion_factor | row.prices[salePriceType.id] | rows
      - API: companies/config | wares/wares/
      - متون UI:  * واحد و قیمت فروش  |  اضاف کردن چندین واحد و قیمت فروش  |  اطلاعات مربوط به سامانه مودیان  |  شرح شناسه کالا یا خدمت  |  واحد و قیمت فروش  |  واحد کالا از کوچک به بزرگ ثبت شود | ردیف | واحد |  ضریب تبدیل  | واحد پایه | (پیشفرض) | تایید 
      - **کامپوننت** `SalePriceTypes~Mc>CleaveBaseWare` (obj=990, render=0)
        - data: descriptionLimit, entries, isLoading, model, search
        - computed: title, fields, items
        - watch: search, success, model
        - API: wares/baseWareSearch/
  - TAB fF:
    - **کامپوننت** `SalePriceTypes~fF` (obj=555, render=1707)
      - data: item, hasConfirmation, formData, baseUrl
      - computed: templateUrl
      - methods: clearForm
      - فیلدها (labels): دسته بندی کالا | انبار | فایل
      - v-model: item.parent | item.warehouse | item.file
      - متون UI:  دانلود قالب 
      - **کامپوننت** `SalePriceTypes~fF>WarehouseSelect` (obj=732, render=339)
        - data: item
        - computed: items
        - methods: setItem
        - watch: value, item
        - v-model: item
  - TAB kF:
      - data: item, tree, parent, level
      - computed: items, root
      - methods: setServiceTree, setWareTree, setItem, contextMenu, updateRoot, createChildItem
      - متون UI:  نمودار درختی کالا  |  |  |  نمودار درختی خدمات  | fas fa-plus | افزودن فرزند
        - data: searchValue, filteredData
        - computed: childBind
        - methods: performSearch, isLeaf, emitEventToParent, addNode, addNodes, delNode, openTree, expandNode
        - watch: searchValue, data
      - **کامپوننت** `SalePriceTypes~kF>WaresForm` (obj=4528, render=16652)
        - data: activeAlignment, item, config, baseUrl, permissionBasename, rowKey, pricesDialog, MOADIAN_SEND_TYPES, rules, send_exclusive
        - computed: moadianProductDescriptionError, pricesDialogWidth, title, isWare, parentItems, items, parents, defaultPricingType, cols, textFilterKeys
        - methods: moadianProductDescriptionLength, submitWare, getConfigs, success, error, setDefaults, getWareTitle, getRowTemplate, getData, unitDisplay, setItem, success, getSerialized, getItemTemplate, exclusiveIdKeyPress
        - watch: config
        - فیلدها (labels):  *  | کد |  * نام | ایران کد | واحد کالا | * واحد کالا | قیمت کالا | نحوه ارسال به مودیان  | نام عمومی  | نوع | شناسه عمومی  | نرخ مالیات ارزش افزوده | نام در سامانه مودیان | شناسه در سامانه مودیان | موجودی کالای منفی |  * نوع قیمت گذاری |  * انبار پیشفرض | بارکد | حداقل فروش | حداکثر فروش | توضیحات | حداقل موجودی | حداکثر موجودی | فعال
        - v-model: item.parent | item.code | item.name | item.iran_code | rows[0].unit | rows[0].prices[salePriceType.id] | rows[0].prices[salePriceTypes[0].id] | send_exclusive | isWare && isEditing | item.base_ware | item.base_ware_title | item.base_ware_type | item.base_ware_code | item.base_ware_value_added_tax | !send_exclusive | item.exclusive_name | item.exclusive_id | item.value_added_tax | item.moadian_product_description | item.check_inventory | item.pricingType | item.warehouse | item.barcode | item.minSale | item.maxSale | item.explanation | item.minInventory | item.maxInventory | item.is_active | pricesDialog | row.unit | row.conversion_factor | row.prices[salePriceType.id] | rows
        - API: companies/config | wares/wares/
        - متون UI:  * واحد و قیمت فروش  |  اضاف کردن چندین واحد و قیمت فروش  |  اطلاعات مربوط به سامانه مودیان  |  شرح شناسه کالا یا خدمت  |  واحد و قیمت فروش  |  واحد کالا از کوچک به بزرگ ثبت شود | ردیف | واحد |  ضریب تبدیل  | واحد پایه | (پیشفرض) | تایید 
  - TAB AF:
    - **کامپوننت** `SalePriceTypes~AF` (obj=335, render=823)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, items
      - methods: getData
      - فیلدها (labels):  * نام
      - v-model: item.name
  - TAB jF:
    - **کامپوننت** `SalePriceTypes~jF` (obj=2960, render=4536)
      - data: filters, url, bulkDeleteWaresDialog, changeSalePricesDialog, item, salePriceChangesUrl, salePriceChangesDialog, salePriceChangesFilters, wareSalePriceChangesUrl, wareSalePriceChangesDialog, wareSalePriceChangesFilters, salePriceChange
      - computed: title, headers, salePriceChangesHeaders, wareSalePriceChangesHeaders
      - methods: openSalePriceChangesDialog, openWareSalePriceChanges, handleBulkDeleteWaresDialog, submitChangeSalePrice, success, bulkDeleteWares, success
      - فیلدها (labels): افزایش | کاهش | درصد | مبلغ
      - v-model: salePriceChangesDialog | wareSalePriceChangesDialog | changeSalePricesDialog | item.is_increase | item.is_percent | item.rate | bulkDeleteWaresDialog
      - API: wares/changeSalePrices | wares/wares/bulkDelete
      - متون UI: تغییر قیمت موارد فیلتر شده  | تاریخچه تغییر قیمت کالاها و خدمات ها  |  حذف کالا های انتخاب شده  | تاریخچه تغییر قیمت کالا ها و خدمات ها | جزئیات  | جزئیات تغییر قیمت کالا ها | تغییر گروهی قیمت کالا ها | ثبت  | آیا اطمینان دارید؟ | آیا از حدف همه کالا های انتخاب شده مطمئنید؟ کالا های حذف شده قابل بازیابی نمی‌باشند. | خیر | تایید
  - TAB UF:
      - data: filters, cols
      - computed: title
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### Services — `services/:level`

- **کامپوننت** `Services` (obj=673, render=223)
  - data: activeTab
  - computed: tabs
  - TAB Mc:
    - **کامپوننت** `Services~Mc` (obj=4528, render=16652)
      - data: activeAlignment, item, config, baseUrl, permissionBasename, rowKey, pricesDialog, MOADIAN_SEND_TYPES, rules, send_exclusive
      - computed: moadianProductDescriptionError, pricesDialogWidth, title, isWare, parentItems, items, parents, defaultPricingType, cols, textFilterKeys
      - methods: moadianProductDescriptionLength, submitWare, getConfigs, success, error, setDefaults, getWareTitle, getRowTemplate, getData, unitDisplay, setItem, success, getSerialized, getItemTemplate, exclusiveIdKeyPress
      - watch: config
      - فیلدها (labels):  *  | کد |  * نام | ایران کد | واحد کالا | * واحد کالا | قیمت کالا | نحوه ارسال به مودیان  | نام عمومی  | نوع | شناسه عمومی  | نرخ مالیات ارزش افزوده | نام در سامانه مودیان | شناسه در سامانه مودیان | موجودی کالای منفی |  * نوع قیمت گذاری |  * انبار پیشفرض | بارکد | حداقل فروش | حداکثر فروش | توضیحات | حداقل موجودی | حداکثر موجودی | فعال
      - v-model: item.parent | item.code | item.name | item.iran_code | rows[0].unit | rows[0].prices[salePriceType.id] | rows[0].prices[salePriceTypes[0].id] | send_exclusive | isWare && isEditing | item.base_ware | item.base_ware_title | item.base_ware_type | item.base_ware_code | item.base_ware_value_added_tax | !send_exclusive | item.exclusive_name | item.exclusive_id | item.value_added_tax | item.moadian_product_description | item.check_inventory | item.pricingType | item.warehouse | item.barcode | item.minSale | item.maxSale | item.explanation | item.minInventory | item.maxInventory | item.is_active | pricesDialog | row.unit | row.conversion_factor | row.prices[salePriceType.id] | rows
      - API: companies/config | wares/wares/
      - متون UI:  * واحد و قیمت فروش  |  اضاف کردن چندین واحد و قیمت فروش  |  اطلاعات مربوط به سامانه مودیان  |  شرح شناسه کالا یا خدمت  |  واحد و قیمت فروش  |  واحد کالا از کوچک به بزرگ ثبت شود | ردیف | واحد |  ضریب تبدیل  | واحد پایه | (پیشفرض) | تایید 
      - **کامپوننت** `Services~Mc>CleaveBaseWare` (obj=990, render=0)
        - data: descriptionLimit, entries, isLoading, model, search
        - computed: title, fields, items
        - watch: search, success, model
        - API: wares/baseWareSearch/
  - TAB kF:
      - data: item, tree, parent, level
      - computed: items, root
      - methods: setServiceTree, setWareTree, setItem, contextMenu, updateRoot, createChildItem
      - متون UI:  نمودار درختی کالا  |  |  |  نمودار درختی خدمات  | fas fa-plus | افزودن فرزند
        - data: searchValue, filteredData
        - computed: childBind
        - methods: performSearch, isLeaf, emitEventToParent, addNode, addNodes, delNode, openTree, expandNode
        - watch: searchValue, data
      - **کامپوننت** `Services~kF>WaresForm` (obj=4528, render=16652)
        - data: activeAlignment, item, config, baseUrl, permissionBasename, rowKey, pricesDialog, MOADIAN_SEND_TYPES, rules, send_exclusive
        - computed: moadianProductDescriptionError, pricesDialogWidth, title, isWare, parentItems, items, parents, defaultPricingType, cols, textFilterKeys
        - methods: moadianProductDescriptionLength, submitWare, getConfigs, success, error, setDefaults, getWareTitle, getRowTemplate, getData, unitDisplay, setItem, success, getSerialized, getItemTemplate, exclusiveIdKeyPress
        - watch: config
        - فیلدها (labels):  *  | کد |  * نام | ایران کد | واحد کالا | * واحد کالا | قیمت کالا | نحوه ارسال به مودیان  | نام عمومی  | نوع | شناسه عمومی  | نرخ مالیات ارزش افزوده | نام در سامانه مودیان | شناسه در سامانه مودیان | موجودی کالای منفی |  * نوع قیمت گذاری |  * انبار پیشفرض | بارکد | حداقل فروش | حداکثر فروش | توضیحات | حداقل موجودی | حداکثر موجودی | فعال
        - v-model: item.parent | item.code | item.name | item.iran_code | rows[0].unit | rows[0].prices[salePriceType.id] | rows[0].prices[salePriceTypes[0].id] | send_exclusive | isWare && isEditing | item.base_ware | item.base_ware_title | item.base_ware_type | item.base_ware_code | item.base_ware_value_added_tax | !send_exclusive | item.exclusive_name | item.exclusive_id | item.value_added_tax | item.moadian_product_description | item.check_inventory | item.pricingType | item.warehouse | item.barcode | item.minSale | item.maxSale | item.explanation | item.minInventory | item.maxInventory | item.is_active | pricesDialog | row.unit | row.conversion_factor | row.prices[salePriceType.id] | rows
        - API: companies/config | wares/wares/
        - متون UI:  * واحد و قیمت فروش  |  اضاف کردن چندین واحد و قیمت فروش  |  اطلاعات مربوط به سامانه مودیان  |  شرح شناسه کالا یا خدمت  |  واحد و قیمت فروش  |  واحد کالا از کوچک به بزرگ ثبت شود | ردیف | واحد |  ضریب تبدیل  | واحد پایه | (پیشفرض) | تایید 
  - TAB AF:
    - **کامپوننت** `Services~AF` (obj=335, render=823)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, items
      - methods: getData
      - فیلدها (labels):  * نام
      - v-model: item.name
  - TAB jF:
    - **کامپوننت** `Services~jF` (obj=2960, render=4536)
      - data: filters, url, bulkDeleteWaresDialog, changeSalePricesDialog, item, salePriceChangesUrl, salePriceChangesDialog, salePriceChangesFilters, wareSalePriceChangesUrl, wareSalePriceChangesDialog, wareSalePriceChangesFilters, salePriceChange
      - computed: title, headers, salePriceChangesHeaders, wareSalePriceChangesHeaders
      - methods: openSalePriceChangesDialog, openWareSalePriceChanges, handleBulkDeleteWaresDialog, submitChangeSalePrice, success, bulkDeleteWares, success
      - فیلدها (labels): افزایش | کاهش | درصد | مبلغ
      - v-model: salePriceChangesDialog | wareSalePriceChangesDialog | changeSalePricesDialog | item.is_increase | item.is_percent | item.rate | bulkDeleteWaresDialog
      - API: wares/changeSalePrices | wares/wares/bulkDelete
      - متون UI: تغییر قیمت موارد فیلتر شده  | تاریخچه تغییر قیمت کالاها و خدمات ها  |  حذف کالا های انتخاب شده  | تاریخچه تغییر قیمت کالا ها و خدمات ها | جزئیات  | جزئیات تغییر قیمت کالا ها | تغییر گروهی قیمت کالا ها | ثبت  | آیا اطمینان دارید؟ | آیا از حدف همه کالا های انتخاب شده مطمئنید؟ کالا های حذف شده قابل بازیابی نمی‌باشند. | خیر | تایید
  - TAB UF:
      - data: filters, cols
      - computed: title
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### ServicesTree — `Services/tree`

- **کامپوننت** `ServicesTree` (obj=673, render=223)
  - data: activeTab
  - computed: tabs
  - TAB Mc:
    - **کامپوننت** `ServicesTree~Mc` (obj=4528, render=16652)
      - data: activeAlignment, item, config, baseUrl, permissionBasename, rowKey, pricesDialog, MOADIAN_SEND_TYPES, rules, send_exclusive
      - computed: moadianProductDescriptionError, pricesDialogWidth, title, isWare, parentItems, items, parents, defaultPricingType, cols, textFilterKeys
      - methods: moadianProductDescriptionLength, submitWare, getConfigs, success, error, setDefaults, getWareTitle, getRowTemplate, getData, unitDisplay, setItem, success, getSerialized, getItemTemplate, exclusiveIdKeyPress
      - watch: config
      - فیلدها (labels):  *  | کد |  * نام | ایران کد | واحد کالا | * واحد کالا | قیمت کالا | نحوه ارسال به مودیان  | نام عمومی  | نوع | شناسه عمومی  | نرخ مالیات ارزش افزوده | نام در سامانه مودیان | شناسه در سامانه مودیان | موجودی کالای منفی |  * نوع قیمت گذاری |  * انبار پیشفرض | بارکد | حداقل فروش | حداکثر فروش | توضیحات | حداقل موجودی | حداکثر موجودی | فعال
      - v-model: item.parent | item.code | item.name | item.iran_code | rows[0].unit | rows[0].prices[salePriceType.id] | rows[0].prices[salePriceTypes[0].id] | send_exclusive | isWare && isEditing | item.base_ware | item.base_ware_title | item.base_ware_type | item.base_ware_code | item.base_ware_value_added_tax | !send_exclusive | item.exclusive_name | item.exclusive_id | item.value_added_tax | item.moadian_product_description | item.check_inventory | item.pricingType | item.warehouse | item.barcode | item.minSale | item.maxSale | item.explanation | item.minInventory | item.maxInventory | item.is_active | pricesDialog | row.unit | row.conversion_factor | row.prices[salePriceType.id] | rows
      - API: companies/config | wares/wares/
      - متون UI:  * واحد و قیمت فروش  |  اضاف کردن چندین واحد و قیمت فروش  |  اطلاعات مربوط به سامانه مودیان  |  شرح شناسه کالا یا خدمت  |  واحد و قیمت فروش  |  واحد کالا از کوچک به بزرگ ثبت شود | ردیف | واحد |  ضریب تبدیل  | واحد پایه | (پیشفرض) | تایید 
      - **کامپوننت** `ServicesTree~Mc>CleaveBaseWare` (obj=990, render=0)
        - data: descriptionLimit, entries, isLoading, model, search
        - computed: title, fields, items
        - watch: search, success, model
        - API: wares/baseWareSearch/
  - TAB kF:
      - data: item, tree, parent, level
      - computed: items, root
      - methods: setServiceTree, setWareTree, setItem, contextMenu, updateRoot, createChildItem
      - متون UI:  نمودار درختی کالا  |  |  |  نمودار درختی خدمات  | fas fa-plus | افزودن فرزند
        - data: searchValue, filteredData
        - computed: childBind
        - methods: performSearch, isLeaf, emitEventToParent, addNode, addNodes, delNode, openTree, expandNode
        - watch: searchValue, data
      - **کامپوننت** `ServicesTree~kF>WaresForm` (obj=4528, render=16652)
        - data: activeAlignment, item, config, baseUrl, permissionBasename, rowKey, pricesDialog, MOADIAN_SEND_TYPES, rules, send_exclusive
        - computed: moadianProductDescriptionError, pricesDialogWidth, title, isWare, parentItems, items, parents, defaultPricingType, cols, textFilterKeys
        - methods: moadianProductDescriptionLength, submitWare, getConfigs, success, error, setDefaults, getWareTitle, getRowTemplate, getData, unitDisplay, setItem, success, getSerialized, getItemTemplate, exclusiveIdKeyPress
        - watch: config
        - فیلدها (labels):  *  | کد |  * نام | ایران کد | واحد کالا | * واحد کالا | قیمت کالا | نحوه ارسال به مودیان  | نام عمومی  | نوع | شناسه عمومی  | نرخ مالیات ارزش افزوده | نام در سامانه مودیان | شناسه در سامانه مودیان | موجودی کالای منفی |  * نوع قیمت گذاری |  * انبار پیشفرض | بارکد | حداقل فروش | حداکثر فروش | توضیحات | حداقل موجودی | حداکثر موجودی | فعال
        - v-model: item.parent | item.code | item.name | item.iran_code | rows[0].unit | rows[0].prices[salePriceType.id] | rows[0].prices[salePriceTypes[0].id] | send_exclusive | isWare && isEditing | item.base_ware | item.base_ware_title | item.base_ware_type | item.base_ware_code | item.base_ware_value_added_tax | !send_exclusive | item.exclusive_name | item.exclusive_id | item.value_added_tax | item.moadian_product_description | item.check_inventory | item.pricingType | item.warehouse | item.barcode | item.minSale | item.maxSale | item.explanation | item.minInventory | item.maxInventory | item.is_active | pricesDialog | row.unit | row.conversion_factor | row.prices[salePriceType.id] | rows
        - API: companies/config | wares/wares/
        - متون UI:  * واحد و قیمت فروش  |  اضاف کردن چندین واحد و قیمت فروش  |  اطلاعات مربوط به سامانه مودیان  |  شرح شناسه کالا یا خدمت  |  واحد و قیمت فروش  |  واحد کالا از کوچک به بزرگ ثبت شود | ردیف | واحد |  ضریب تبدیل  | واحد پایه | (پیشفرض) | تایید 
  - TAB AF:
    - **کامپوننت** `ServicesTree~AF` (obj=335, render=823)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, items
      - methods: getData
      - فیلدها (labels):  * نام
      - v-model: item.name
  - TAB jF:
    - **کامپوننت** `ServicesTree~jF` (obj=2960, render=4536)
      - data: filters, url, bulkDeleteWaresDialog, changeSalePricesDialog, item, salePriceChangesUrl, salePriceChangesDialog, salePriceChangesFilters, wareSalePriceChangesUrl, wareSalePriceChangesDialog, wareSalePriceChangesFilters, salePriceChange
      - computed: title, headers, salePriceChangesHeaders, wareSalePriceChangesHeaders
      - methods: openSalePriceChangesDialog, openWareSalePriceChanges, handleBulkDeleteWaresDialog, submitChangeSalePrice, success, bulkDeleteWares, success
      - فیلدها (labels): افزایش | کاهش | درصد | مبلغ
      - v-model: salePriceChangesDialog | wareSalePriceChangesDialog | changeSalePricesDialog | item.is_increase | item.is_percent | item.rate | bulkDeleteWaresDialog
      - API: wares/changeSalePrices | wares/wares/bulkDelete
      - متون UI: تغییر قیمت موارد فیلتر شده  | تاریخچه تغییر قیمت کالاها و خدمات ها  |  حذف کالا های انتخاب شده  | تاریخچه تغییر قیمت کالا ها و خدمات ها | جزئیات  | جزئیات تغییر قیمت کالا ها | تغییر گروهی قیمت کالا ها | ثبت  | آیا اطمینان دارید؟ | آیا از حدف همه کالا های انتخاب شده مطمئنید؟ کالا های حذف شده قابل بازیابی نمی‌باشند. | خیر | تایید
  - TAB UF:
      - data: filters, cols
      - computed: title
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### SubscriptionFactorsList — `subscriptionFactorsList`

- **کامپوننت** `SubscriptionFactorsList` (obj=1141, render=1671)
  - data: paid_types, filters
  - computed: url, title, headers
  - methods: format_date, format_time
  - فیلدها (labels): وضعیت پرداخت
  - v-model: filters.is_paid
  - متون UI: موفق | ناموفق | جزئیات | fa-eye |  مشاهده جزئیات 


### SubscriptionFactorForm — `subscriptionFactorForm/:id`

- **کامپوننت** `SubscriptionFactorForm` (obj=2050, render=2930)
  - data: baseUrl, appendSlash, hasList, paymentDialog
  - computed: title, headers, sum
  - methods: getItem, success, getRemain, setItem, removeRow, success, pay, success, success
  - فیلدها (labels): پرداخت از کیف پول
  - v-model: paymentDialog | item.pay_from_wallet | item.discount_code
  - API: subscriptions/shoppingCard | subscriptions/transactions | subscriptions/shoppingCard/pay
  - متون UI: وضعیت:  |  پرداخت شده | پرداخت نشده | تاریخ پایان اشتراک:  | ادامه  | روش پرداخت | موجودی کیف پول شما: |  ریال  | مبلغ فاکتور | تخفیف | اعمال | مبلغ باقیمانده: | پرداخت


### SubscriptionFactorDetail — `subscriptionFactorDetail/:id`

- **کامپوننت** `SubscriptionFactorDetail` (obj=702, render=4943)
  - data: baseUrl, appendSlash, hasList, paymentDialog
  - computed: sum, tax, sumWithTax
  - methods: setItem
  - متون UI:  جزئیات فاکتور  |  چاپ فاکتور  |  خروجی PDF  |  لیست  | شماره فاکتور:  | خریدار:  | نام کسب و کار:  | تاریخ و ساعت:  | نوع | عنوان | مبلغ | جمع: | تخفیف: | مبلغ فاکتور بعد از تخفیف: | مالیات بر ارزش افزوده: |  مبلغ کل فاکتور (ریال): 
  - **کامپوننت** `SubscriptionFactorDetail>OfficialInvoiceInformation` (obj=3665, render=0)
    - data: provinces, deadline, serverTime, receivedAt, clockNow, deadlineTimer, values, submitted, ready, loading, saving, errors, message, messageType, requestVersion
    - computed: filteredCities, withinDeadline, url
    - methods: isWithinDeadline, provinceChanged, required, clearError, load, success, error, showError, save, success, error
    - watch: handler
    - API: subscriptions/factor/

---

## 19.9 یادداشت تحقیقی — «دستور خرید» و پیامک

- **«دستور خرید» (Purchase Order) به‌عنوان ماژول مستقل در سبحان وجود ندارد.** در کل سورس (app.js + ۴۲ chunk) هیچ route/component/API با این مفهوم یافت نشد. جریان خرید فقط از طریق «فاکتور خرید» (`FactorForm` با `type=buy`)، «پیش‌فاکتور خرید» (`type=buy&is_pre_factor=true` — نمونه: کارت‌های داشبورد با `getPreBuyFactors` و API `reports/lists/factors?...&type=buy&is_pre_factor=true`) و «برگشت از خرید» (`backFromBuyFactors`) مدیریت می‌شود. اگر در سیستم مقصد «دستور خرید» لازم است، باید به‌عنوان قابلیت جدید طراحی شود نه کپی.
- **ماژول مستقل پیامک هم وجود ندارد.** ارسال پیامک فقط در دو سناریو دیده می‌شود: ۱) یادآوری اقساط خرید اشتراک («...از طریق پیامک یادآوری می‌شن. در صورت تأخیر، نرم‌افزار ابتدا فقط‌خواندنی و سپس قفل می‌شه») ۲) ورود دومرحله‌ای (OTP) و تغییر شماره در Profile. هیچ تنظیمات/کاوه‌نگار/قالب پیامکی در سورس نیست.
