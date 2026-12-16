# 18. فرم‌های خزانه (دریافت/پرداخت/چک/تنخواه)

**Transaction**: فرم چندگانه دریافت/پرداخت (چهار تب: ساده، چک، ضمانت‌نامه، خالص). در سطح قدرتمند ثبت همزمان چند منبع و هزینه/کارمزد بانکی فعال است.

**Cheque**: چک‌های دریافتی/پرداختی + وضعیت‌ها (در جریان، وصول، برگشتی، خرج شده...) — API cheques/getChequeByPosition.

**تنخواه (Imprest)**: ImprestSettlementForm با settleableAmount و ردیف‌های تسویه (rowFactorSum/rowSum).


---


### Transaction — `transaction`

- **کامپوننت** `Transaction` (obj=40, render=84)


### TransactionsList — `lists/transactions/:type`

- **کامپوننت** `TransactionsList` (obj=1627, render=755)
  - data: filters, url
  - computed: title, headers
  - methods: to, toSettle
  - watch: $route
  - متون UI: تسویه
    - computed: selectedTab, filteredTabs, tabs
    - methods: changeRoute


### TransactionFailed — `transactionFailed`

- **کامپوننت** `TransactionFailed` (obj=112, render=918)
  - متون UI:  تراکنش ناموفق  |  متاسفانه خرید شما تکمیل نشد  |  در صورتی که از حساب شما مبلغی کسر شده طی 72 ساعت از طرف بانک عودت داده خواهد شد  |  در صورتی که وجه به حساب شما عودت داده نشد از طریق بانک عامل پیگیری کنید 


### Cheque — `cheque`

- **کامپوننت** `Cheque` (obj=41, render=84)


### ChequeForm — `form/:type/:isPaid/:id?`

- **کامپوننت** `ChequeForm` (obj=5466, render=0)
  - data: bankChequebookItems, baseUrl, hasList, hasIdProp, d, loading, itemAccount, itemFloatAccount1, itemFloatAccount2, itemFloatAccount3, itemFloatAccount4, cheque, chequebookCheques
  - computed: blankCheques, createUrl, permissionBasename, canSubmit, canEdit, typeName, title, canSetSanadCode, canDelete
  - methods: checkSelectedAccount, checkChequeData, submit, getBankChequebooks, clearForm, getData, validate, getItemTemplate, getSerialized, getItemByPosition, success, error, setItem, getChequebookCheques, success
  - watch: handler, handler
  - API: cheques/getChequeByPosition | reports/lists/chequebookCheques
      - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
      - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
      - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
      - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
      - data: interval, timeout, intervalDelay
      - methods: click, down, up, intervalFn


### ChequeDetail — `:id/detail`

- **کامپوننت** `ChequeDetail` (obj=2415, render=7331)
  - data: cheque, showRevokeDialog, revokeData, exportUrl, export_filter
  - computed: headers, title, isPaidCheque, statusChanges, canSubmitCheque, canEditCheque, canChangeStatus
  - methods: exportCheque, revokeCheque, success, showChangeChequeStatusDialog, payer, deleteStatusChange, success, setItem
  - فیلدها (labels):  * تاریخ | * توضیحات
  - v-model: showRevokeDialog | revokeData.date | revokeData.explanation | false
  - API: cheques/changeStatus/revokeBlankPaidCheque/ | cheques/statusChange/
  - متون UI:  چاپ رسید چک  |  خروجی PDF رسید چک  | پرداخت به : | دریافت از : | حساب شناور: | مبلغ: | تاریخ سررسید: | سریال چک | شماره چک | نام بانک: | شماره صیادی : | شماره حساب بانک: | تاریخ پرداخت: | تاریخ دریافت: | شماره سری | نام شعبه: | نوع : | وضعیت: | شرح : | باطل کردن  | ثبت  | ویرایش  |  تغییر وضعیت ها  | ردیف | تغییر از وضعیت
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value
    - data: localValue, mask, isDirty, id
    - methods: getValue, change, setToday
    - watch: value
  - **کامپوننت** `ChequeDetail>changeChequeStatus` (obj=2784, render=2861)
    - data: dialog, statusChange, newStatus
    - computed: newStatusAccountsType, statuses, chequebook, chequeLabel
    - methods: clearForm, submitCheque, success, revertInFlow, success, accountLabel, clearStatusChange
    - watch: newStatus
    - فیلدها (labels):  * تغییر وضعیت به | شماره سند |  *  | توضیحات
    - v-model: dialog | newStatus | statusChange.sanad_code | statusChange.account | statusChange.date | statusChange.explanation
    - API: cheques/cheques/changeStatus/ | cheques/cheques/revertInFlowStatus/
    - متون UI: ثبت
      - data: formattedAmount
      - computed: listeners
      - methods: setAmount, getAmount, change
      - watch: value
      - data: localValue, mask, isDirty, id
      - methods: getValue, change, setToday
      - watch: value


### ChequesList — `lists/cheques/:type/:isPaid`

- **کامپوننت** `ChequesList` (obj=2979, render=0)
  - data: filters, url, cheque_type
  - computed: cheque_statuses, cheque_types, title, headers
  - methods: updateFilters, getRemain, to, changeType
  - watch: $route, isPaid


### ChequebookForm — `chequebooks/:id?`

- **کامپوننت** `ChequebookForm` (obj=861, render=2475)
  - data: baseUrl, permissionBasename, appendSlash, cols
  - computed: title, items
  - methods: getData, getSerialized
  - فیلدها (labels):  * حساب بانک | * سری |  * از شماره سریال |  * تا شماره سریال | توضیحات
  - v-model: item.account | item.serial | item.serial_from | item.serial_to | item.explanation
  - متون UI:  fa-eye |  مشاهده چک ها 
    - computed: selectedTab, tabs
    - methods: changeRoute
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value
    - data: localValue, mask, isDirty, id
    - methods: getValue, change, setToday
    - watch: value


### TransferForm — `transfer/form/:id?`

- **کامپوننت** `TransferForm` (obj=1862, render=5400)
  - data: baseUrl, permissionBasename, appendSlash, rowKey, hasList, hasIdProp, isDefinable, hasLock, inventory
  - computed: title, inputTableHeight, sum
  - methods: getData, validate, getSerialized, setItem, defineItem, success
  - فیلدها (labels): شماره انتقال |  * تاریخ |  * ساعت | کاربر | قطعی شده | توضیحات
  - v-model: item.code | item.date | item.time | item.created_by.name | item.is_defined | item.explanation | rows[i].ware | rows[i].unit | rows[i].output_warehouse | rows[i].unit_count | rows[i].input_warehouse | rows[i].explanation | rows
  - متون UI: # | * نام/کد کالا | * واحد | * از انبار | * تعداد | * به انبار | توضیحات | - | delete |  حذف همه ردیف ها  | جمع
  - **کامپوننت** `TransferForm>TransferTabs` (obj=371, render=440)
    - computed: selectedTab, tabs
    - methods: changeRoute
    - v-model: selectedTab
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value
    - data: localValue, mask, isDirty, id
    - methods: getValue, change, setToday
    - watch: value
    - data: localValue, mask, isDirty, id
    - methods: change, setToday
    - watch: value


### TransfersList — `lists/transfers`

- **کامپوننت** `TransfersList` (obj=555, render=548)
  - data: filters, url
  - computed: title, headers
  - methods: to
  - **کامپوننت** `TransfersList>TransferTabs` (obj=371, render=440)
    - computed: selectedTab, tabs
    - methods: changeRoute
    - v-model: selectedTab


### ImprestSettlementForm — `imprestSettlement/:id?`

- **کامپوننت** `ImprestSettlementForm` (obj=1738, render=8718)
  - data: baseUrl, appendSlash, rowKey, hasList, hasIdProp, imprests, imprest, settleableAmount
  - computed: title, imprestSum
  - methods: rowFactorSum, rowSum, getSettleableAmount, getItemTemplate, getRowTemplate, clearForm, setItem, deleteRow, getSerialized
  - فیلدها (labels): شماره |  * تاریخ  | نام تنخواه گردان *  | مبلغ قابل تسویه | توضیحات
  - v-model: item.date | item.account | item.explanation | rows[i].date | rows[i].explanation | accountParentsName(row.account).join(' > ') | rows[i].account | rows[i].value | rows[i].tax | rows[i].wage | rows[i].attachment | rows
  - متون UI: مشاهده پرداخت |  مشاهده مبلغ قابل تسویه  | # | * تاریخ | شرح تنخواه | * نام حساب | مبلغ خرید و هزینه | مالیات ارزش افزوده | جمع کل فاکتور و ارزش افزوده | کارمزد بانکی | پیوست | fa-trash | delete | مجموع: | delete_sweep | اختلاف:
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value
    - data: localValue, mask, isDirty, id
    - methods: getValue, change, setToday
    - watch: value
    - computed: selectedTab, filteredTabs, tabs
    - methods: changeRoute


### ImprestSettlementsList — `lists/imprestSettlements`

- **کامپوننت** `ImprestSettlementsList` (obj=656, render=576)
  - data: filters, url
  - computed: title, headers
  - methods: to
  - watch: $route
    - computed: selectedTab, filteredTabs, tabs
    - methods: changeRoute


### ImprestLedger — `imprest/ledger`

- **کامپوننت** `ImprestLedger` (obj=1545, render=2061)
  - data: ledger, filters
  - computed: title, headers
  - methods: getFiltersTemplate
  - watch: handler
  - فیلدها (labels): تنخواه دار | از تاریخ | تا تاریخ
  - v-model: ledger.account | filters.sanad__date__gte | filters.sanad__date__lte
    - data: apiData, localFilters, previousApiData
    - computed: lastItem, previousLastItem, previousRemain, previousRemainType, pageSum
    - methods: openSanad, getHeaders, to, getRelatedForm
    - watch: handler
    - متون UI: منقول از صفحه قبل | مانده از قبل | جمع این صفحه | جمع تا این صفحه
    - computed: selectedTab, filteredTabs, tabs
    - methods: changeRoute


### ImprestBalance — `imprest/balance`

- **کامپوننت** `ImprestBalance` (obj=260, render=174)
  - data: defaultFilters
  - computed: title, headers
  - **کامپوننت** `ImprestBalance>Balance` (obj=6114, render=8792)
    - data: month_items, sanadFilters, accountFilters, select_account_name, filters, showSum, allAccounts, items, debouncedGetData, debouncedFilterAccounts, accountLevels, specialAccounts, accountStatuses
    - computed: balanceTypes, sum, hiddenCols, headers, additionalAppliedFilters
    - methods: setFilters, clearReviewFilter, openLedger, updateFilters, setShowSum, hasSubAccount, getSubAccounts, getData, success, clearFilters, getFilters, refreshPage
    - watch: url, handler, handler
    - فیلدها (labels): نوع تراز | وضعیت حساب | نمایش حساب های خلاف ماهیت | سطح حساب | حساب های خاص | نمایش حساب های تفضیلی شناور | از کد حساب | تا کد حساب | از ماه | تا ماه | از تاریخ | تا تاریخ | از شماره سند | تا شماره سند
    - v-model: filters.cols_count | filters.balance_status | filters.show_differences | !isPersonReport | filters.level | filters.account_type | !isXs | filters.show_float_accounts | filters.account__code__gte | filters.account__code__lte | filters.from_date | filters.to_date | !isXs && !isPersonReport | filters.from_code | filters.to_code
    - متون UI:  بازگشت به گروه حساب ها  |  دریافت دوباره اطلاعات  | جمع کل


### BankingOperations — `bankingOperations`

- **کامپوننت** `BankingOperations` (obj=1085, render=223)
  - data: activeTab
  - computed: tabs
  - TAB cI:
    - **کامپوننت** `BankingOperations~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
  - TAB hI:
    - **کامپوننت** `BankingOperations~hI` (obj=1017, render=2356)
      - data: item, baseUrl, permissionBasename, appendSlash, cols
      - computed: title, items
      - methods: goBuy, goSale, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels):  * نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: هزینه های خرید  | هزینه های فروش 
  - TAB cI:
    - **کامپوننت** `BankingOperations~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
  - TAB cI:
    - **کامپوننت** `BankingOperations~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
  - TAB cI:
    - **کامپوننت** `BankingOperations~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
  - TAB cI:
    - **کامپوننت** `BankingOperations~cI` (obj=1934, render=3114)
      - data: item, baseUrl, permissionBasename, cols
      - computed: title, accountLevel, shouldShowDefaultContent, items, canSubmit
      - methods: goUsage, getItemTemplate, getData, setItem, getSerialized
      - فیلدها (labels): نام |  * حساب | توضیحات
      - v-model: item.name | item.account | item.explanation
      - متون UI: دریافت  | پرداخت  | اسناد ضمانتی  | تعریف حساب تفصیلی 
        - computed: selectedTab, filteredTabs, tabs
        - methods: changeRoute
  - TAB wI:
    - **کامپوننت** `BankingOperations~wI` (obj=405, render=973)
      - data: item, baseUrl, appendSlash, permissionBasename, cols
      - computed: title, items
      - methods: getData
      - فیلدها (labels):  * نام | توضیحات
      - v-model: item.name | item.explanation
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route
