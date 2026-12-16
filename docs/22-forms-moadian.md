# 22. فرم‌های سامانه مودیان (کیسان)

سه تب: اتصال به مودیان (perm keysan_company)، ثبت فاکتور (keysan_factor)، لیست فاکتورهای ثبت‌شده (keysan_factor).

**ثبت فاکتور (FactorsList در chunk-23815938)**: انتخاب گروهی فاکتورها، submitDialog، وضعیت‌ها (statuses/statusHint/statusColor)، نوع فاکتور/صورتحساب/روش تسویه (factorTypes/invoiceTypes/peymentTypes)، متدهای submit/sendOne/checkSelection/checkResults/updateResults؛ APIهای submitFactors/reconcileFactors/invoiceStatus.

**استعلام و همسان‌سازی**: reconcileFactors برای همسان‌سازی، invoiceStatus برای پیگیری وضعیت.


---


### MoadianConfig — `moadian/config`

- **کامپوننت** `MoadianConfig` (obj=412, render=0)
  - data: activeTab
  - computed: tabs
      - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
      - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
      - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
      - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
      - data: interval, timeout, intervalDelay
      - methods: click, down, up, intervalFn
    - data: url, item, isSaving
    - computed: canSave, title
    - methods: getData, getMoadianConfig, success, submit, success, error
    - watch: $route
    - data: filters, url
    - computed: title, headers
    - methods: to
    - watch: $route
  - **کامپوننت** `MoadianConfig#8d7d:SubmissionDetails` (obj=1013, render=0)
    - data: details, detailsLoading, outcomes
    - API: moadian/invoiceStatus/
  - **کامپوننت** `MoadianConfig#8d7d:FactorsList` (obj=6748, render=0)
    - data: filters, url, selectedFactors, submitDialog, responseDialog, response, submittedFactors, statuses, statusHint, statusRequest, selectionDetail, singleFactor, submissionError, isSubmitting, isChecking, factorType, factorTypes, invoiceTypes, peymentTypes, invoiceType, peymentType
    - computed: canSubmit, canAct, availablePaymentTypes, unconfirmedFactors, title, responseHeaders, headers
    - methods: loadStatuses, success, error, showDetail, updateDetail, subjectLabel, canCheck, canSend, sendOne, statusColor, statusLabel, openSubmitDialog, submit, success, error, showResults, updateResults, checkSelection, checkResults, success, error, to, changeFilters
    - watch: invoiceType
    - API: moadian/invoiceStatus/ | moadian/keysan/submitFactors/ | moadian/keysan/reconcileFactors/


### MoadianSubmitFactors — `moadian/submit`

- **کامپوننت** `MoadianSubmitFactors` (obj=412, render=0)
  - data: activeTab
  - computed: tabs
      - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
      - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
      - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
      - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
      - data: interval, timeout, intervalDelay
      - methods: click, down, up, intervalFn
    - data: url, item, isSaving
    - computed: canSave, title
    - methods: getData, getMoadianConfig, success, submit, success, error
    - watch: $route
    - data: filters, url
    - computed: title, headers
    - methods: to
    - watch: $route
  - **کامپوننت** `MoadianSubmitFactors#8d7d:SubmissionDetails` (obj=1013, render=0)
    - data: details, detailsLoading, outcomes
    - API: moadian/invoiceStatus/
  - **کامپوننت** `MoadianSubmitFactors#8d7d:FactorsList` (obj=6748, render=0)
    - data: filters, url, selectedFactors, submitDialog, responseDialog, response, submittedFactors, statuses, statusHint, statusRequest, selectionDetail, singleFactor, submissionError, isSubmitting, isChecking, factorType, factorTypes, invoiceTypes, peymentTypes, invoiceType, peymentType
    - computed: canSubmit, canAct, availablePaymentTypes, unconfirmedFactors, title, responseHeaders, headers
    - methods: loadStatuses, success, error, showDetail, updateDetail, subjectLabel, canCheck, canSend, sendOne, statusColor, statusLabel, openSubmitDialog, submit, success, error, showResults, updateResults, checkSelection, checkResults, success, error, to, changeFilters
    - watch: invoiceType
    - API: moadian/invoiceStatus/ | moadian/keysan/submitFactors/ | moadian/keysan/reconcileFactors/


### MoadianFactorsList — `moadian/factors`

- **کامپوننت** `MoadianFactorsList` (obj=412, render=0)
  - data: activeTab
  - computed: tabs
      - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
      - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
      - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
      - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
      - data: interval, timeout, intervalDelay
      - methods: click, down, up, intervalFn
    - data: url, item, isSaving
    - computed: canSave, title
    - methods: getData, getMoadianConfig, success, submit, success, error
    - watch: $route
    - data: filters, url
    - computed: title, headers
    - methods: to
    - watch: $route
  - **کامپوننت** `MoadianFactorsList#8d7d:SubmissionDetails` (obj=1013, render=0)
    - data: details, detailsLoading, outcomes
    - API: moadian/invoiceStatus/
  - **کامپوننت** `MoadianFactorsList#8d7d:FactorsList` (obj=6748, render=0)
    - data: filters, url, selectedFactors, submitDialog, responseDialog, response, submittedFactors, statuses, statusHint, statusRequest, selectionDetail, singleFactor, submissionError, isSubmitting, isChecking, factorType, factorTypes, invoiceTypes, peymentTypes, invoiceType, peymentType
    - computed: canSubmit, canAct, availablePaymentTypes, unconfirmedFactors, title, responseHeaders, headers
    - methods: loadStatuses, success, error, showDetail, updateDetail, subjectLabel, canCheck, canSend, sendOne, statusColor, statusLabel, openSubmitDialog, submit, success, error, showResults, updateResults, checkSelection, checkResults, success, error, to, changeFilters
    - watch: invoiceType
    - API: moadian/invoiceStatus/ | moadian/keysan/submitFactors/ | moadian/keysan/reconcileFactors/


### MoadianFactorDetail — `moadian/factorDetail/:id`

- **کامپوننت** `MoadianFactorDetail` (obj=5220, render=0)
  - data: taxSerialNumber, detail_url, references_url, responseDialog, responseHeaders, response, cancelDialog, isCancelling, isCheckingCancellation, cancellationMessage, cancellationPending, detailError, isLoading, isLoadingReferences, factor, moadian_detail_url, moadian_references_url, moadian_revoke_url, item, headers
  - computed: hasInvoice, invoiceStatus, invoiceSubject, canChangeInvoice, canCancel, title, data_url
  - methods: getData, getMoadianFactor, success, error, getMoadianReferences, success, error, revokeMoadianFactor, success, error, showCancellationResult, checkCancellation, success, error, backFromBuyMoadianFactor, showReferenceDetail
  - API: moadian/keysan/reconcileFactors/
