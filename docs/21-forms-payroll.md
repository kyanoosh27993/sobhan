# 21. فرم‌های حقوق و دستمزد

ساختار: workshops (کارگاه) → personnel (پرسنل) → listOfPay (لیست حقوق) → payItem ( اقلام ) → گزارش‌ها. APIها با پیشوند payroll/.

**ListOfPayItem**: ULTIMATE_TYPES و CALCULATE_TYPES (انواع محاسبه اقلام حقوق)، accept/un_accept dialogs (تایید لیست)، workshop_dialog.

**خروجی‌ها**: لیست بیمه (printInsurance) و لیست مالیات (printTax) — متدهای printThis/goPay/goReport.


---


### PayrollHome — `payrollHome`

- **کامپوننت** `PayrollHome` (obj=674, render=122)
  - data: activeTab, tabs
  - TAB sD:
    - **کامپوننت** `PayrollHome~sD` (obj=286, render=552)
      - computed: title
      - v-model: false
      - **کامپوننت** `PayrollHome~sD>AccountsWithDifferences` (obj=517, render=1296)
        - data: accounts
        - methods: getData, success, getSubAccountLedgerQuery, to
        - API: reports/balance?cols_count=2&level=3&show_differences=true
        - متون UI:  حساب های  | خلاف ماهیت |  ردیف  |  نام حساب  |  کد حساب  |  مانده بدهکار  |  مانده بستانکار  |  مشاهده گردش حساب 
      - **کامپوننت** `PayrollHome~sD>LastAccountsTabs` (obj=1401, render=6268)
        - data: openTab, groups, kols, moeins, tafsilis, floatGroups, floats
        - methods: checkAndGet, getAccounts, success, getFloatAccounts, success, getFloatAccountGroups, success, createNewAccount, to, toFloatAccount
        - v-model: openTab
        - متون UI:  آخرین حساب های تعریف شده  |  نمایش درخت حساب ها  |  ثبت حساب جدید  | گروه | کل | معین | تفضیلی | گروه شناور | شناور |  ردیف  |  کد حساب  |  نام حساب  |  نوع حساب  |  نام گروه حساب شناور  |  توضیحات  |  نام حساب شناور 
      - **کامپوننت** `PayrollHome~sD>SanadListTabs` (obj=1372, render=8158)
        - data: sanads, tab, defined_sanads, un_defined_sanads, blank_sanads, un_balance_sanads
        - computed: openTab
        - methods: getData, success, to
        - v-model: tab
        - متون UI:  لیست اسـناد |  مشاهده کامل  |  ثبت سند جدید  | قطعی | غیر قطعی | خالی | نامتوازن |  شماره عطف  |  تاریخ  |  شرح سند  |  بدهکار  |  بستانکار  |  وضعیت  |  مشاهده  | متوازن | نا متوازن |  جزییات سند  |  قطعی  | fa-check | fa-times
      - **کامپوننت** `PayrollHome~sD>LastDocuments` (obj=367, render=2778)
        - data: sanads
        - methods: getData, success, to
        - API: reports/currentDaySanadsReport?limit=5&offset=0&search=
        - متون UI:  لیست اسناد  | روز جاری |  مشاهده تمام اسناد  |  ثبت سند جدید  |  شماره عطف  |  تاریخ  |  شرح سند  |  بدهکار  |  بستانکار  |  وضعیت  |  قطعی  |  مشاهده  | خالی | متوازن | نا متوازن | fa-check | fa-times |  جزییات سند 
        - data: chartData
        - متون UI:  حساب های دارای گردش  |  دریافت نمودار 
      - **کامپوننت** `PayrollHome~sD>DocumentsChart` (obj=1324, render=1142)
        - data: chartResult, chartData
        - computed: titleSize
        - methods: getChartFromApi, success, getData, getChart
        - API: reports/sanadsChartReport
        - متون UI:  نمودار اسناد  |  مشاهده کامل اسناد  |  تعداد اسناد 
      - **کامپوننت** `PayrollHome~sD>LastAccounts` (obj=87, render=5467)
        - data: openTab
        - v-model: openTab
        - متون UI:  آخرین حساب های تعریف شده  |  مشاهده کامل  | کل | معین | تفضیلی | شناور |  کد حساب  |  نام حساب  |  نوع  | 21312 | مرشدی | sorooshMorshedi | 67867  | رضایی | Ali2022Rezaee | 378658 | مسکن آقایی | 4380  | تنخواه
  - TAB qV:
    - **کامپوننت** `PayrollHome~qV` (obj=335, render=606)
      - data: dialog
      - computed: title
      - methods: tesst
      - v-model: false
      - **کامپوننت** `PayrollHome~qV>CashAndBank` (obj=573, render=2745)
        - data: bankRemain, posRemain, panelRemain, boxRemain, imprestRemain, accounts
        - computed: sum
        - methods: getData, success
        - API: accounts/cashAndBankReport
        - متون UI:  موجودی بانک :  |  ریال  | موجودی کارتخوان | ريال | موجودی درگاه | موجودی صندوق | موجودی تنخواه | مجموع : 
        - متون UI:  موجودی بانک  |  955,000,032 ریال  | موجودی نقدی 188,000 ريال | بانک | شماره حساب | موجودی | مسکن | 234234234 | 1020,000,000 | ملی | 423424234 | 820,000,000 | پست بانک | 78978443 | 750,000,000
      - **کامپوننت** `PayrollHome~qV>ImprestChart` (obj=1945, render=321)
        - data: chartData, chartResult
        - computed: title, titleSize
        - methods: getChartFromApi, success, getData, getChart
        - API: reports/imprestChartApi
        - متون UI:  نمودار تنخواه 
      - **کامپوننت** `PayrollHome~qV>HighestBalanceAmountTable` (obj=550, render=1571)
        - data: openTab, received, paid
        - computed: items
        - methods: getSubAccountLedgerQuery, getData, success
        - v-model: openTab
        - API: reports/mostBalanceAccounts
        - متون UI:  بیشترین مانده حساب اشخاص  | خریداران | تامین کننده و فروشندگان |  ردیف  |  نام حساب  |  کد حساب  |  مانده  |  گردش حساب 
      - **کامپوننت** `PayrollHome~qV>PaidChequeChart` (obj=1468, render=743)
        - data: chartData, chartResult
        - computed: title, titleSize
        - methods: getChartFromApi, success, getData, getChart
        - API: reports/chequesChartApi?is_paid=true
      - **کامپوننت** `PayrollHome~qV>ReceivedChequeChart` (obj=1477, render=751)
        - data: chartData, chartResult
        - computed: title, titleSize
        - methods: getChartFromApi, success, getData, getChart
        - API: reports/chequesChartApi?is_paid=false
      - **کامپوننت** `PayrollHome~qV>ChequeTable` (obj=2001, render=8385)
        - data: cheque_type, receivedCheques, paidCheques, backFromReceivedCheques, backFromPaidCheques, inFlowCheques
        - computed: list_limit, headers
        - methods: getReceivedCheques, success, getPaidCheques, success, getBackFromReceivedCheques, success, getBackFromPaidCheques, success, getInFlowCheques, success, to
        - API: reports/lists/cheques?limit=
        - متون UI:  لیست چـک ها  |  مشاهده کامل  |  ثبت چک جدید  | دریافتنی | پرداختنی | برگشتی دریافتنی | برگشتی پرداختنی | در جریان وصول |  ردیف  |  دریافت از  |  تاریخ سررسید  |  شماره چک  |  مبلغ  |  وضعیت  |  بانک  |  شرح  | پاس نشده |  پرداخت به  |  سریال چک  |  شماره سری  |  در وجه 
  - TAB SD:
    - **کامپوننت** `PayrollHome~SD` (obj=262, render=859)
      - computed: title
      - v-model: false
        - data: chartData
        - متون UI: درصد حاشیه سود  |  درصد حاشیه سود  |  هشت کالا برتر
      - **کامپوننت** `PayrollHome~SD>RecursiveGoodChart` (obj=1789, render=429)
        - data: chartData
        - methods: getChartFromApi, success, setData, setChart
        - API: reports/BackFromBuySaleSumByWare?type=
        - متون UI:  ده کالای برتر  | بر مبنای برگشت از فروش
      - **کامپوننت** `PayrollHome~SD>BuyAndSellChart` (obj=2088, render=402)
        - data: sums, chartData
        - methods: getData, getChart
        - API: reports/BuySaleChart
        - متون UI:  خرید و فروش خالص ماهانه 
      - **کامپوننت** `PayrollHome~SD>TopGoodChart` (obj=2205, render=403)
        - data: chartData
        - computed: chart_id, title, type
        - methods: setChartStyle, setSaleChartColors, getChartFromApi, success, setData, setChart
        - API: reports/BuySaleSumByWare?type=
        - متون UI: ده کالای برتر
        - data: chartData
        - متون UI: سود گروه کالا  |  سود گروه کالا  | پنج کالا برتر
      - **کامپوننت** `PayrollHome~SD>BuyChart` (obj=4082, render=713)
        - data: chartData
        - computed: chart_id, title
        - methods: setChartStyle, setSaleChartColors, getSummaryChartFromApi, success, getChartFromApi, success, getSummaryData, getData, getChart
        - API: reports/buySaleSum?type= | reports/BuySaleSumByMonth?type=
        - متون UI:  مشاهده کامل 
  - TAB $P:
    - **کامپوننت** `PayrollHome~$P` (obj=301, render=1007)
      - computed: title
      - v-model: false
      - **کامپوننت** `PayrollHome~$P>OrderPointTable` (obj=508, render=1034)
        - data: orderPointWares
        - computed: title
        - methods: getDataFromApi, success
        - API: reports/waresOrderPointReportView/
        - متون UI:  پنج کالای آخر  |  نام کالا  |  نقطه سفارش  |  موجودی فعلی 
      - **کامپوننت** `PayrollHome~$P>TotalAdjustmentGoodsChart` (obj=1694, render=704)
        - data: chartResult, chartData
        - computed: chartId, adjustment_type_display
        - methods: getChartFromApi, success, getData, getChart
        - API: reports/totalAdjustmentWaresChartView/
        - متون UI: بیشترین کالای تعدیلی
      - **کامپوننت** `PayrollHome~$P>AmountInventory` (obj=1376, render=356)
        - data: chartResult, chartData
        - methods: getChartFromApi, success, getData, getChart
        - API: reports/warehouseRemainChartReport
        - متون UI:  موجودی ريالی انبار 
      - **کامپوننت** `PayrollHome~$P>TotalBuyAndSellOfMonthChart` (obj=1723, render=502)
        - data: chartResult, chartData
        - methods: getChartFromApi, success, getData, getChart
        - API: reports/clearBuySaleReportChart
        - متون UI:  تعداد  |  خرید |  و  |  فروش |  خالص ماهانه 
      - **کامپوننت** `PayrollHome~$P>TotalSellOfMonthChart` (obj=1477, render=424)
        - data: chartResult, chartData
        - methods: getChartFromApi, success, getData, getChart
        - API: reports/buySaleChartReport/sale
        - متون UI:  نمودار تعداد  |  فروش |  و برگشتی 
      - **کامپوننت** `PayrollHome~$P>TotalBuyOfMonthChart` (obj=1474, render=419)
        - data: chartResult, chartData
        - methods: getChartFromApi, success, getData, getChart
        - API: reports/buySaleChartReport/buy
        - متون UI:  نمودار تعداد  |  خرید |  و برگشتی 
  - TAB FD:
    - **کامپوننت** `PayrollHome~FD` (obj=1166, render=4083)
      - data: workshop, workshop_name, search_workshop, workshops
      - methods: GetWorkshopName, success
      - فیلدها (labels): کارگاه
      - v-model: search_workshop
      - API: payroll/workshop/ | payroll/workshop/default/
      - متون UI:  حقوق و دستمزد  |  کارگاه پیشفرض :  |  ثبت کارگاه  |  ثبت پرسنل  |  ثبت ردیف پیمان  |  ثبت خانواده پرسنل  |  انتساب پرسنل به کارگاه |  ثبت قرارداد  |  ثبت حکم کارگزینی  |  ثبت لیست حقوق  | mdi-alert-circle-outline |  شما هنوز حقوق و دستمزد خود را فعال نکرده‌اید. 
      - **کامپوننت** `PayrollHome~FD>PersonnelLeaveRemainChart` (obj=3488, render=1470)
        - data: workshop, workshop_name, search_workshop, workshops, personnel, chartData
        - computed: titleSize
        - methods: workshopDisplay, getChartFromApi, success, getData, getChart
        - watch: defaultWorkshop
        - فیلدها (labels):   کارگاه
        - v-model: main | workshop
        - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/leaveRemain/chart?workshop=
        - متون UI:  مانده مرخصی پرسنل  |  نمودار کامل  |  مشاهده جزییات 
      - **کامپوننت** `PayrollHome~FD>RealWorkTimeChart` (obj=3133, render=1472)
        - data: workshop, workshop_name, search_workshop, workshops, personnel, chartData
        - computed: titleSize
        - methods: workshopDisplay, getChartFromApi, success, getData, getChart
        - watch: defaultWorkshop
        - فیلدها (labels):   کارگاه
        - v-model: main | workshop
        - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/leave/chart?workshop=
        - متون UI:  کارکرد واقعی پرسنل  |  نمودار کامل  |  مشاهده جزییات 
      - **کامپوننت** `PayrollHome~FD>PersonnelPaymentChart` (obj=3398, render=1804)
        - data: workshop, workshop_name, search_workshop, workshops, personnel, chartData
        - computed: titleSize
        - methods: workshopDisplay, getChartFromApi, success, getData, getChart
        - watch: defaultWorkshop
        - فیلدها (labels):   کارگاه
        - v-model: main | workshop
        - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/total/chart?workshop=
        - متون UI:  حقوق و پرداختی پرسنل  |  نمودار کامل  |  مشاهده جزییات  |  ثبت لیست حقوق جدید 
      - **کامپوننت** `PayrollHome~FD>PersonnelChildBenefitIncluded` (obj=1492, render=3246)
        - data: personnel, workshops, workshop
        - computed: workshopDisplay
        - methods: getPersonnel, success
        - watch: defaultWorkshop
        - فیلدها (labels):   کارگاه
        - v-model: main | workshop
        - API: payroll/workshop/ | payroll/workshop/default/ | payroll/childBenefitIncludedPersonnel/?limit=
        - متون UI:  پرسنل مشمول  | حق اولاد |  مشاهده کامل  |  ثبت خانواده پرسنل جدید  |  ردیف  |  نام و نام خانوادگی  |  کد ملی  |  کارگاه  |  مجموع سوابق بیمه ای به ماه  |  تعداد فرزندان مشمول  |  مشاهده  | ماه |  مشاهده پرسنل 
      - **کامپوننت** `PayrollHome~FD>PersonnelSanavatIncluded` (obj=1488, render=4027)
        - data: personnel, workshops, workshop
        - computed: workshopDisplay
        - methods: getPersonnel, success
        - watch: defaultWorkshop
        - فیلدها (labels):   کارگاه
        - v-model: main | workshop
        - API: payroll/workshop/ | payroll/workshop/default/ | payroll/sanavatIncludedPersonnelApi/?limit=
        - متون UI:  پرسنل مشمول  | پایه سنوات |  مشاهده کامل  |  ثبت حکم کارگزینی جدید  |  ردیف  |  نام و نام خانوادگی  |  کد ملی  |  کارگاه  |  سابقه بیمه  |  وضعییت  | fa-times |  قرارداد فعال ندارد  |  حکم کارگزینی فعال ندارد  |  پایه سنوات در حکم کارگزینی ثبت نشده  | fa-check |  پایه سنوات در حکم کارگزینی ثبت شده 
      - **کامپوننت** `PayrollHome~FD>PersonnelOverTimeChart` (obj=3997, render=1461)
        - data: workshop, workshop_name, search_workshop, workshops, personnel, chartData
        - computed: titleSize
        - methods: workshopDisplay, getChartFromApi, success, getData, getChart
        - watch: defaultWorkshop
        - فیلدها (labels):   کارگاه
        - v-model: main | workshop
        - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/overTime/chart?workshop=
        - متون UI:  اضافه کاری و کسر کار پرسنل  |  نمودار کامل  |  مشاهده جزییات 
      - **کامپوننت** `PayrollHome~FD>PersonnelLeavesChart` (obj=4228, render=1782)
        - data: workshop, workshop_name, search_workshop, workshops, personnel, chartData
        - computed: titleSize
        - methods: workshopDisplay, getChartFromApi, success, getData, getChart
        - watch: defaultWorkshop
        - فیلدها (labels):   کارگاه
        - v-model: main | workshop
        - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/leave/chart?workshop=
        - متون UI:  مرخصی و کارکرد پرسنل  |  نمودار کامل  |  مشاهده جزییات  |  ثبت مرخصی یا غیبت جدید 
      - **کامپوننت** `PayrollHome~FD>ExpiredContractTable` (obj=1320, render=2819)
        - data: contracts, workshops
        - computed: workshopDisplay
        - methods: getContracts, success
        - watch: defaultWorkshop
        - فیلدها (labels):   کارگاه
        - v-model: main | workshop
        - API: payroll/workshop/ | payroll/workshop/default/ | payroll/expiredContract/?limit=
        - متون UI:  قرارداد های درحال  | انقضا |  مشاهده کامل  |  ثبت قرارداد جدید  |  شماره قرارداد  |  پرسنل  |  کارگاه  |  پایان قرارداد  |  مشاهده  |  جزییات قرارداد 
      - **کامپوننت** `PayrollHome~FD>MonthPaymentChart` (obj=3701, render=1769)
        - data: months, workshop, workshops, payrollChartData
        - computed: titleSize
        - methods: getChartData, success, workshopDisplay, updateChart, getData
        - watch: defaultWorkshop
        - فیلدها (labels):   کارگاه
        - v-model: main | workshop
        - API: payroll/workshop/ | payroll/workshop/default/ | payroll/payrollChartApi/
        - متون UI:  حقوق و دستمزد  |  نمودار کامل  |  مشاهده جزییات  |  ثبت لیست حقوق جدید 
  - TAB dV:
      - computed: title
      - **کامپوننت** `PayrollHome~dV>CostChart` (obj=1752, render=335)
        - data: chartData
        - methods: getChartFromApi, success, setData, setChart
        - API: reports/costsChartReportApi
        - متون UI:  نمودار هزینه ها 
      - **کامپوننت** `PayrollHome~dV>MonthProfitMarginChart` (obj=1352, render=501)
        - data: loading, chartData
        - methods: getData, getChart
        - API: reports/marginProfitChartReport
        - متون UI:  نسبت گردش دارایی (  | بهره وری |  ) 
      - **کامپوننت** `PayrollHome~dV>ProfitMarginCard` (obj=500, render=787)
        - data: result, loading
        - computed: title
        - methods: getDataFromApi, success, error
        - API: reports/pureProfitCardReport/
      - **کامپوننت** `PayrollHome~dV>NetInterestMarginChart` (obj=2258, render=540)
        - data: chartData
        - computed: chart_id, title
        - methods: setChartStyle, setGrossChartColors, getChartFromApi, success, setData, setChart
        - API: reports/pureProfitByMonthChartReport/
        - متون UI:  حاشیه سود  |  ماهانه 
        - data: worshopId, appendSlash, hasList, no_edit_dialog, hasIdProp, show_setting, hasLock, error_dialog, error_message, isDefinable, myClass, ss, factors, PathLevels, VisitorLevels, paymentDialog, payment, performClearForm, chart_dialog
        - computed: headers
        - متون UI:  نمودار هزینه ها  |  عنوان حساب کل | مبلغ کل | نمودار | عنوان | مبلغ
      - **کامپوننت** `PayrollHome~dV>CostAndBenefit` (obj=1372, render=353)
        - data: chartData
        - methods: getChartFromApi, success, setData, setChart
        - API: reports/costAndBenefitChartReport
        - متون UI:  نمودار سود و زیان ویژه 
    - data: internalActiveTab
    - computed: filteredTabs
    - watch: activeTab, internalActiveTab, $route


### ListOfPayItem — `listOfPayItem`

- **کامپوننت** `ListOfPayItem` (obj=5000, render=16141)
  - data: dialog, ULTIMATE_TYPES, CALCULATE_TYPES, url, exportUrl, export_url, filters, export_filter, accept_dialog, un_accept_dialog, delete_dialog, workshop_dialog, un_ultimate_dialog, list_of_pay, my_list, create_sanad
  - computed: headers
  - methods: to, printThis, getListOfPay, success, goPay, goReport, printInsurance, printTax, printTaxWorkshop, printCardex, goToList, UltimateList, success, error, UnUltimateList, success, DeleteList, success
  - فیلدها (labels): صدور سند سیستمی حقوق و دستمزد
  - v-model: accept_dialog | create_sanad | un_accept_dialog | workshop_dialog | delete_dialog | un_ultimate_dialog | dialog | false
  - API: payroll/paylist/simple/ | payroll/listOfPay/ultimate/ | payroll/paylist/
  - متون UI:  چاپ  |  خروجی PDF  |  خروجی اکسل  |  لیست  |  گزارش بیمه و مالیات  | مشاهده بیمه و مالیات پرداختی | پرداخت بیمه و مالیات |  پرداخت حقوق  |  مشاهده حقوق پرداختی  |  توجه!  |  آیا برای نهایی کردن این لیست اطمینان دارید؟  |  بستن  |  ثبت نهایی  |  برای این لیست پرداخت حقوق ثبت شده | برای نهایی کردن یا تغییر لیست نباید لیست دیگری از ماه های بعد نهایی باشد |  ابتدا تمام لیست های حقوق مربوط به ماه های بعد امسال را غیر نهایی کنید  |  ابتدا کارگاه را به حالت نهایی بازگردانید  |  آیا از حذف این لیست اطمینان دارید؟  |  باتوجه به اینکه با حذف این لیست امکان بازگردانی مجدد اطلاعات نیست آیا اطمینان دارید؟  |  خیر  |  بلی  |  توجه  |  آیا از غیر نهایی کردن این لیست اطمینان دارید؟  |  خروج از وضعیت نهایی  | جمع
  - **کامپوننت** `ListOfPayItem>KindPaymentCard` (obj=1726, render=2160)
    - data: status, source, pay_date, pay_explanation
    - computed: url, isPaid, hasAmount, fieldLabels, canPay, paidSourceText
    - methods: setStatus, getStatus, success, pay, success, deletePayment, success
    - فیلدها (labels): منبع پرداخت | تاریخ پرداخت | توضیحات  | توضیحات
    - v-model: source | pay_date | pay_explanation
      - data: local, sourceTypes, sourceLabels, accountTypes
      - computed: fieldLabels
      - methods: changeSourceType, update, emitLocal
      - watch: value


### PayList — `payList`

- **کامپوننت** `PayList` (obj=976, render=0)
  - data: url, filters
  - computed: title, headers
  - methods: to


### ListOfPayDetail — `:id`

- **کامپوننت** `ListOfPayDetail` (obj=5000, render=16141)
  - data: dialog, ULTIMATE_TYPES, CALCULATE_TYPES, url, exportUrl, export_url, filters, export_filter, accept_dialog, un_accept_dialog, delete_dialog, workshop_dialog, un_ultimate_dialog, list_of_pay, my_list, create_sanad
  - computed: headers
  - methods: to, printThis, getListOfPay, success, goPay, goReport, printInsurance, printTax, printTaxWorkshop, printCardex, goToList, UltimateList, success, error, UnUltimateList, success, DeleteList, success
  - فیلدها (labels): صدور سند سیستمی حقوق و دستمزد
  - v-model: accept_dialog | create_sanad | un_accept_dialog | workshop_dialog | delete_dialog | un_ultimate_dialog | dialog | false
  - API: payroll/paylist/simple/ | payroll/listOfPay/ultimate/ | payroll/paylist/
  - متون UI:  چاپ  |  خروجی PDF  |  خروجی اکسل  |  لیست  |  گزارش بیمه و مالیات  | مشاهده بیمه و مالیات پرداختی | پرداخت بیمه و مالیات |  پرداخت حقوق  |  مشاهده حقوق پرداختی  |  توجه!  |  آیا برای نهایی کردن این لیست اطمینان دارید؟  |  بستن  |  ثبت نهایی  |  برای این لیست پرداخت حقوق ثبت شده | برای نهایی کردن یا تغییر لیست نباید لیست دیگری از ماه های بعد نهایی باشد |  ابتدا تمام لیست های حقوق مربوط به ماه های بعد امسال را غیر نهایی کنید  |  ابتدا کارگاه را به حالت نهایی بازگردانید  |  آیا از حذف این لیست اطمینان دارید؟  |  باتوجه به اینکه با حذف این لیست امکان بازگردانی مجدد اطلاعات نیست آیا اطمینان دارید؟  |  خیر  |  بلی  |  توجه  |  آیا از غیر نهایی کردن این لیست اطمینان دارید؟  |  خروج از وضعیت نهایی  | جمع
  - **کامپوننت** `ListOfPayDetail>KindPaymentCard` (obj=1726, render=2160)
    - data: status, source, pay_date, pay_explanation
    - computed: url, isPaid, hasAmount, fieldLabels, canPay, paidSourceText
    - methods: setStatus, getStatus, success, pay, success, deletePayment, success
    - فیلدها (labels): منبع پرداخت | تاریخ پرداخت | توضیحات  | توضیحات
    - v-model: source | pay_date | pay_explanation
      - data: local, sourceTypes, sourceLabels, accountTypes
      - computed: fieldLabels
      - methods: changeSourceType, update, emitLocal
      - watch: value


### Payslip — `Payslip`

- **کامپوننت** `Payslip` (obj=1693, render=24599)
  - data: time, url, type, entitlement, permissionBasename, exportUrl, exportBaseUrl, appendSlash, hasList, hasIdProp, hasLock, isDefinable, myClass, PathLevels, item_id, export_filter, VisitorLevels, paymentDialog, payment, performClearForm, list_of_pay_item
  - computed: headers
  - methods: to, unConfirm, printPayslip, printInsurance, printTax, printPersonTax
  - v-model: list_of_pay_item.hoghoogh_roozane | list_of_pay_item.sanavat_base  | list_of_pay_item.get_kasre_kar_time | list_of_pay_item.get_ezafe_kari_time | list_of_pay_item.get_tatil_kari_time | list_of_pay_item.get_shab_kari_time | list_of_pay_item.nobat_kari_sob_shab | list_of_pay_item.nobat_kari_sob_asr | list_of_pay_item.nobat_kari_asr_shab | list_of_pay_item.nobat_kari_sob_asr_shab | list_of_pay_item.hoghoogh_mahane_real_work | list_of_pay_item.sanavat_mahane_real_work | list_of_pay_item.ezafe_kari_total | list_of_pay_item.tatil_kari_total | list_of_pay_item.shab_kari_total | list_of_pay_item.get_nobat_kari_sob_shab_total | list_of_pay_item.get_nobat_kari_sob_asr_total | list_of_pay_item.get_nobat_kari_asr_shab_total | list_of_pay_item.get_nobat_kari_sob_asr_shab_total | list_of_pay_item.get_mission_total | list_of_pay_item.aele_mandi |  list_of_pay_item.info.additions.kharo_bar | list_of_pay_item.info.additions.hagh_maskan | list_of_pay_item.info.additions.hagh_jazb | list_of_pay_item.info.additions.hagh_sarparasti | list_of_pay_item.info.additions.hagh_modiriat | list_of_pay_item.info.additions.fogholade_shoghl | list_of_pay_item.info.additions.haghe_tahsilat | list_of_pay_item.info.additions.fogholade_sakhti_kar | list_of_pay_item.info.additions.haghe_ankal | list_of_pay_item.info.additions.fogholade_badi_abohava | list_of_pay_item.info.additions.mahroomiat_tashilat_zendegi | list_of_pay_item.info.additions.fogholade_mahal_khedmat | list_of_pay_item.info.additions.fogholade_sharayet_mohit_kar | list_of_pay_item.info.additions.ayabo_zahab | list_of_pay_item.info.additions.yarane_ghaza | list_of_pay_item.info.additions.haghe_shir | list_of_pay_item.info.additions.haghe_taahol | list_of_pay_item.info.additions.komakhazine_mahdekoodak | list_of_pay_item.info.additions.komakhazine_varzesh | list_of_pay_item.info.additions.mazaya_mostamar_gheyre_naghdi | list_of_pay_item.info.additions.mazaya_gheyr_mostamar | list_of_pay_item.haghe_sanavat_total | list_of_pay_item.padash_total | list_of_pay_item.commission | list_of_pay_item.sayer_ezafat | list_of_pay_item.total_payment | list_of_pay_item.get_haghe_bime_bime_shavande | list_of_pay_item.get_month_tax | list_of_pay_item.get_dept | list_of_pay_item.get_loan | list_of_pay_item.get_deduction | list_of_pay_item.kasre_kar_total | list_of_pay_item.sayer_kosoorat | list_of_pay_item.get_payable | false
  - API: payroll/paylist/item/detail/
  - متون UI: حکم کارگزینی | برای مشاهده حکم این لیست کلیک کنید | fa-eye | لیست حقوق | برای مشاهده لیست حقوق این ماه کلیک کنید | قرارداد | برای مشاهده قرارداد این لیست کلیک کنید | پرسنل در کارگاه | برای مشاهده پرسنل در کارگاه این لیست کلیک کنید | حقوق و دستمزد جامع | برای مشاهده حقوق و دستمزد جامع این لیست کلیک کنید |  فیش حقوقی | fa-print | fa-file-pdf | fa-file-excel |  اطلاعات پایه  |  عنوان شغل  |  حداقل مزد روزانه  |  پایه سنوات روزانه  |  کارکرد عادی  |  جمع مرخصی استحقاقی  |  مرخصی استعلاجی  |  مرخصی ماده 73  |  مرخصی بدون حقوق  |  غیبت 
  - **کامپوننت** `Payslip>LoanList` (obj=1762, render=0)
    - data: url, filters, workshops, personnel, filter_workshops, filter_personnel
    - computed: title, headers
    - methods: to, setFilterWithWorkshop, setFilterWithPersonnel
    - API: payroll/companyWorkshop/ | payroll/companyPersonnel/
    - data: url, filters
    - computed: title, headers
    - methods: to
    - data: localValue, mask, isDirty, id
    - methods: change, setToday
    - watch: value
    - data: selectedLevels
    - computed: nodes, levelText
    - methods: buildTree, getTitle, getItems, clearSelectedLevels, emit, getItemText
    - data: item
    - computed: items
    - methods: setItem
    - watch: value, item
    - data: url, filters
    - computed: headers
    - methods: to
  - **کامپوننت** `Payslip>TransactionForm` (obj=11201, render=0)
    - data: baseUrl, appendSlash, isDefinable, hasList, hasIdProp, hasLock, accountWatched, factorsDialog, submitChequeDialog, item, rows, itemsToDelete, chequeRowIndex, chequeType, factors, factorTypes, mobileNewRowDialog, mobileDeleteRowDialog, mobileDeleteAllRowDialog, mobileRow, mobileRowIndex, mobileNewRowDialogTitle
    - computed: isLoanPay, hasChequeInRows, inputTableHeight, loanAccount, accountsType, title, permissionBasename, isReceive, isPayment, isImprest, isBankTransfer, isGuarantee, accountLabel, rowAccountLabel, itemPaymentMethods, itemAccounts, isPaymentsValid
    - methods: partnerAccountFilter, getItemByCode, success, rowAccountFilter, getAccountSelectItemsType, goToFactor, validatePaidValues, selectNotPaidFactor, getNotPaidFactors, success, getItemByPosition, success, setAccount, defineItem, success, validate, getSerialized, isChequeType, hasCheque, openSubmitChequeDialog, addCheque, clearForm, getItemTemplate, splitValue, getRowTemplate, setItem, explanationPlaceHolder
    - watch: handler
    - API: transactions/byCode | transactions/factors
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, change
    - watch: value


### PayslipDetail — `:id`

- **کامپوننت** `PayslipDetail` (obj=1693, render=24599)
  - data: time, url, type, entitlement, permissionBasename, exportUrl, exportBaseUrl, appendSlash, hasList, hasIdProp, hasLock, isDefinable, myClass, PathLevels, item_id, export_filter, VisitorLevels, paymentDialog, payment, performClearForm, list_of_pay_item
  - computed: headers
  - methods: to, unConfirm, printPayslip, printInsurance, printTax, printPersonTax
  - v-model: list_of_pay_item.hoghoogh_roozane | list_of_pay_item.sanavat_base  | list_of_pay_item.get_kasre_kar_time | list_of_pay_item.get_ezafe_kari_time | list_of_pay_item.get_tatil_kari_time | list_of_pay_item.get_shab_kari_time | list_of_pay_item.nobat_kari_sob_shab | list_of_pay_item.nobat_kari_sob_asr | list_of_pay_item.nobat_kari_asr_shab | list_of_pay_item.nobat_kari_sob_asr_shab | list_of_pay_item.hoghoogh_mahane_real_work | list_of_pay_item.sanavat_mahane_real_work | list_of_pay_item.ezafe_kari_total | list_of_pay_item.tatil_kari_total | list_of_pay_item.shab_kari_total | list_of_pay_item.get_nobat_kari_sob_shab_total | list_of_pay_item.get_nobat_kari_sob_asr_total | list_of_pay_item.get_nobat_kari_asr_shab_total | list_of_pay_item.get_nobat_kari_sob_asr_shab_total | list_of_pay_item.get_mission_total | list_of_pay_item.aele_mandi |  list_of_pay_item.info.additions.kharo_bar | list_of_pay_item.info.additions.hagh_maskan | list_of_pay_item.info.additions.hagh_jazb | list_of_pay_item.info.additions.hagh_sarparasti | list_of_pay_item.info.additions.hagh_modiriat | list_of_pay_item.info.additions.fogholade_shoghl | list_of_pay_item.info.additions.haghe_tahsilat | list_of_pay_item.info.additions.fogholade_sakhti_kar | list_of_pay_item.info.additions.haghe_ankal | list_of_pay_item.info.additions.fogholade_badi_abohava | list_of_pay_item.info.additions.mahroomiat_tashilat_zendegi | list_of_pay_item.info.additions.fogholade_mahal_khedmat | list_of_pay_item.info.additions.fogholade_sharayet_mohit_kar | list_of_pay_item.info.additions.ayabo_zahab | list_of_pay_item.info.additions.yarane_ghaza | list_of_pay_item.info.additions.haghe_shir | list_of_pay_item.info.additions.haghe_taahol | list_of_pay_item.info.additions.komakhazine_mahdekoodak | list_of_pay_item.info.additions.komakhazine_varzesh | list_of_pay_item.info.additions.mazaya_mostamar_gheyre_naghdi | list_of_pay_item.info.additions.mazaya_gheyr_mostamar | list_of_pay_item.haghe_sanavat_total | list_of_pay_item.padash_total | list_of_pay_item.commission | list_of_pay_item.sayer_ezafat | list_of_pay_item.total_payment | list_of_pay_item.get_haghe_bime_bime_shavande | list_of_pay_item.get_month_tax | list_of_pay_item.get_dept | list_of_pay_item.get_loan | list_of_pay_item.get_deduction | list_of_pay_item.kasre_kar_total | list_of_pay_item.sayer_kosoorat | list_of_pay_item.get_payable | false
  - API: payroll/paylist/item/detail/
  - متون UI: حکم کارگزینی | برای مشاهده حکم این لیست کلیک کنید | fa-eye | لیست حقوق | برای مشاهده لیست حقوق این ماه کلیک کنید | قرارداد | برای مشاهده قرارداد این لیست کلیک کنید | پرسنل در کارگاه | برای مشاهده پرسنل در کارگاه این لیست کلیک کنید | حقوق و دستمزد جامع | برای مشاهده حقوق و دستمزد جامع این لیست کلیک کنید |  فیش حقوقی | fa-print | fa-file-pdf | fa-file-excel |  اطلاعات پایه  |  عنوان شغل  |  حداقل مزد روزانه  |  پایه سنوات روزانه  |  کارکرد عادی  |  جمع مرخصی استحقاقی  |  مرخصی استعلاجی  |  مرخصی ماده 73  |  مرخصی بدون حقوق  |  غیبت 
  - **کامپوننت** `PayslipDetail>LoanList` (obj=1762, render=0)
    - data: url, filters, workshops, personnel, filter_workshops, filter_personnel
    - computed: title, headers
    - methods: to, setFilterWithWorkshop, setFilterWithPersonnel
    - API: payroll/companyWorkshop/ | payroll/companyPersonnel/
    - data: url, filters
    - computed: title, headers
    - methods: to
    - data: localValue, mask, isDirty, id
    - methods: change, setToday
    - watch: value
    - data: selectedLevels
    - computed: nodes, levelText
    - methods: buildTree, getTitle, getItems, clearSelectedLevels, emit, getItemText
    - data: item
    - computed: items
    - methods: setItem
    - watch: value, item
    - data: url, filters
    - computed: headers
    - methods: to
  - **کامپوننت** `PayslipDetail>TransactionForm` (obj=11201, render=0)
    - data: baseUrl, appendSlash, isDefinable, hasList, hasIdProp, hasLock, accountWatched, factorsDialog, submitChequeDialog, item, rows, itemsToDelete, chequeRowIndex, chequeType, factors, factorTypes, mobileNewRowDialog, mobileDeleteRowDialog, mobileDeleteAllRowDialog, mobileRow, mobileRowIndex, mobileNewRowDialogTitle
    - computed: isLoanPay, hasChequeInRows, inputTableHeight, loanAccount, accountsType, title, permissionBasename, isReceive, isPayment, isImprest, isBankTransfer, isGuarantee, accountLabel, rowAccountLabel, itemPaymentMethods, itemAccounts, isPaymentsValid
    - methods: partnerAccountFilter, getItemByCode, success, rowAccountFilter, getAccountSelectItemsType, goToFactor, validatePaidValues, selectNotPaidFactor, getNotPaidFactors, success, getItemByPosition, success, setAccount, defineItem, success, validate, getSerialized, isChequeType, hasCheque, openSubmitChequeDialog, addCheque, clearForm, getItemTemplate, splitValue, getRowTemplate, setItem, explanationPlaceHolder
    - watch: handler
    - API: transactions/byCode | transactions/factors
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, change
    - watch: value


### PersonnelList — `personnelList`

- **کامپوننت** `PersonnelList` (obj=699, render=591)
  - data: url, filters
  - computed: title, headers
  - methods: to
    - computed: selectedTab, tabs, visibleTabs
    - methods: changeRoute


### PersonnelInfoList — `personnelInfoList`

- **کامپوننت** `PersonnelInfoList` (obj=1941, render=525)
  - data: url, filters
  - computed: headers, title
  - methods: to


### PersonnelFamilyList — `personnelFamilyList`

- **کامپوننت** `PersonnelFamilyList` (obj=931, render=0)
  - data: url, filters
  - computed: title, headers
  - methods: to


### AddPersonnelData — `addPersonnelData`

- **کامپوننت** `AddPersonnelData` (obj=2758, render=3791)
  - data: report_url, report_filter, MONTHS, TYPES, TYPES_DISPLAY, year, type, personnel_info, workshop, workshopPersonnel, closeMenu, not_settlement_dialog, settlement_dialog, months_string, years, workshops, workshopPersonnels
  - computed: title, toUrl, display
  - methods: getPersonnel, success, getPersonnelInfo, success
  - فیلدها (labels):   کارگاه |  پرسنل |  نام پدر |  کد ملی
  - v-model: workshop | workshopPersonnel
  - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/workshop_personnel/ | payroll/workshop/personnel/
  - متون UI: ثبت مرخصی یا غیبت | ثبت ماموریت | ثبت وام یا مساعده | ثبت کسورات اختیاری
  - **کامپوننت** `AddPersonnelData>AbsenceForm` (obj=4754, render=0)
    - data: cols, ABSENCE_TYPES, MALE_ABSENCE_TYPES, MATTER_73_LEAVE_TYPES, F_MATTER_73_LEAVE_TYPES, C_MATTER_73_LEAVE_TYPES, SINGLE_MATTER_73_LEAVE_TYPES, ENTITLEMENT_LEAVE_TYPES, time, menu1, modal2, printUrl, baseUrl, type, entitlement, permissionBasename, appendSlash, hasList, serverProcessing, hasIdProp, workshop, workshops, error_dialog, gender, marital, error_message, hasLock, isDefinable, first, filters, myClass, workshopPersonnels, PathLevels, VisitorLevels, paymentDialog, payment, performClearForm, rules
    - computed: title, headers
    - methods: NumbersOnly, NoneNumbersOnly, setValues, to, unConfirm, verifyAbsence, success, error, getItem, success, UnVerifyAbsence, success, error, getPersonnel, success
    - watch: workshopPersonnel
    - API: payroll/absence/verify/ | payroll/absence/unverify/ | payroll/workshop/workshop_personnel/
      - data: isIntersecting
      - methods: onObserve
  - **کامپوننت** `AddPersonnelData>DeductionForm` (obj=3599, render=0)
    - data: cols, TYPES, filters, time, tem_id, dept_episode, menu1, modal2, printUrl, isWorkshopConfirmed, baseUrl, type, entitlement, permissionBasename, url, appendSlash, hasList, serverProcessing, hasIdProp, un_editable_dialog, error_dialog, error_message, workshop, workshops, myClass, templates, template, workshopPersonnels, paymentDialog, payment, performClearForm
    - computed: title
    - methods: to, getItem, success, getPersonnel, success, unConfirm, verifyDeduction, success, error, UnVerifyDeduction, success, error, UnActiveDeduction, success, error, ActiveDeduction, success, error, getTemplates, success
    - watch: workshopPersonnel
    - API: payroll/workshop/workshop_personnel/ | payroll/deduction/verify/ | payroll/deduction/unverify/ | payroll/deduction/unactive/ | payroll/deduction/active/ | payroll/deduction/template/
    - **کامپوننت** `AddPersonnelData>DeductionForm>SummeryDeductionList` (obj=3397, render=6530)
      - data: hasList, hasIdProp, baseUrl, appendSlash, permissionBasename
      - computed: rowsTaxPrice, rowsComplicationPrice
      - methods: getItemTemplate, getData, getRowTemplate, taxPrice, complicationPrice, rowSum, netPrice, companyCommission, carIncome, getItemByPosition, success, setItem, deleteRow, getSerialized
      - watch: handler
      - فیلدها (labels): عطف | ماه | تاریخ ثبت | تاریخ سیاهه | خروجی | حمل کننده | توضیحات | کاربر
      - v-model: item.local_id | item.month | item.date | item.list_date | item.export_date | item.driving | item.explanation | item.created_by.name | row.date | row.bill_number | row.origin | row.destination | row.weight | row.gross_price | row.insurance_price | row.tax_percent | row.complication_percent
      - API: dashtbashi/oilCompanyLadings/byPosition
      - متون UI: # | تاریخ بارگیری | شماره بارنامه | مبدا | مقصد | وزن | مبلغ ناخالص | حق بیمه تامین اجتماعی | درصد مالیات بر ارزش افزوده | مبلغ مالیات بر ارزش افزوده | درصد عوارض بر ارزش افزوده | مبلغ عوارض بر ارزش افزوده | مبلغ کل با ارزش افزوده | مبلغ خالص | کمیسیون شرکت | درآمد ماشین | delete | مجموع: | delete_sweep
      - data: isIntersecting
      - methods: onObserve
      - data: url, filters
      - computed: title, headers
      - methods: to
    - **کامپوننت** `AddPersonnelData>LoanForm@LoanForm` (obj=3075, render=0)
      - data: cols, LOAN_TYPES, is_item, is_req, time, ex, dept_episode, menu1, modal2, exportUrl, isWorkshopConfirmed, baseUrl, type, entitlement, permissionBasename, url, appendSlash, hasList, serverProcessing, un_editable_dialog, workshop, workshops, hasIdProp, exportsDialog, filters, error_dialog, my_title, error_message, hasLock, isDefinable, myClass, workshopPersonnels, PathLevels, VisitorLevels, first, paymentDialog, payment, performClearForm
      - computed: title
      - methods: toTransaction, verifyLoan, success, error, UnVerifyLoan, success, error, getItem, success, getPersonnel, success, to, unConfirm
      - watch: workshopPersonnel
      - API: payroll/loan/verify/ | payroll/loan/unverify/ | payroll/workshop/workshop_personnel/
  - **کامپوننت** `AddPersonnelData>MissionForm` (obj=2736, render=0)
    - data: cols, MISSION_TYPES, menu1, modal2, printUrl, baseUrl, permissionBasename, appendSlash, hasList, serverProcessing, hasIdProp, filters, error_dialog, workshop, workshops, error_message, myClass, workshopPersonnels, paymentDialog, payment, performClearForm, rules
    - computed: title
    - methods: NumbersOnly, NoneNumbersOnly, to, getItem, success, unConfirm, verifyMission, success, error, UnVerifyMission, success, error, getPersonnel, success
    - watch: workshopPersonnel
    - API: payroll/mission/verify/ | payroll/mission/unverify/ | payroll/workshop/workshop_personnel/
        - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
        - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
        - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
        - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
        - data: interval, timeout, intervalDelay
        - methods: click, down, up, intervalFn


### ImportPersonnel — `importPersonnel`

- **کامپوننت** `ImportPersonnel` (obj=2815, render=2330)
  - data: items, hasConfirmation, formData, error_dialog, error_message, baseUrl, headers
  - computed: templateUrl, title
  - methods: clearForm, storeItem, success, error, setItem, handleVerifyPersonnel, verifyPersonnel, success, error, setErrorMessages
  - فیلدها (labels): فایل
  - v-model: item.file | error_dialog
  - API: payroll/personnel/verify/
  - متون UI:  دانلود قالب  | ثبت نهایی  | اطلاعات های وارد شده |  لطفا موارد زیر را تکمیل یا اصلاح کنید!  |  بستن 


### Mission — `mission`

- **کامپوننت** `Mission` (obj=2736, render=0)
  - data: cols, MISSION_TYPES, menu1, modal2, printUrl, baseUrl, permissionBasename, appendSlash, hasList, serverProcessing, hasIdProp, filters, error_dialog, workshop, workshops, error_message, myClass, workshopPersonnels, paymentDialog, payment, performClearForm, rules
  - computed: title
  - methods: NumbersOnly, NoneNumbersOnly, to, getItem, success, unConfirm, verifyMission, success, error, UnVerifyMission, success, error, getPersonnel, success
  - watch: workshopPersonnel
  - API: payroll/mission/verify/ | payroll/mission/unverify/ | payroll/workshop/workshop_personnel/
      - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
      - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
      - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
      - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
      - data: interval, timeout, intervalDelay
      - methods: click, down, up, intervalFn


### MissionDetail — `:id`

- **کامپوننت** `MissionDetail` (obj=2736, render=0)
  - data: cols, MISSION_TYPES, menu1, modal2, printUrl, baseUrl, permissionBasename, appendSlash, hasList, serverProcessing, hasIdProp, filters, error_dialog, workshop, workshops, error_message, myClass, workshopPersonnels, paymentDialog, payment, performClearForm, rules
  - computed: title
  - methods: NumbersOnly, NoneNumbersOnly, to, getItem, success, unConfirm, verifyMission, success, error, UnVerifyMission, success, error, getPersonnel, success
  - watch: workshopPersonnel
  - API: payroll/mission/verify/ | payroll/mission/unverify/ | payroll/workshop/workshop_personnel/
      - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
      - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
      - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
      - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
      - data: interval, timeout, intervalDelay
      - methods: click, down, up, intervalFn


### MissionList — `missionList`

- **کامپوننت** `MissionList` (obj=1720, render=1192)
  - data: url, filters, workshops, personnel, filter_workshops, filter_personnel
  - computed: title, headers
  - methods: setFilterWithWorkshop, setFilterWithPersonnel, to
  - فیلدها (labels): کارگاه | پرسنل
  - v-model: filter_workshops | filter_personnel
  - API: payroll/companyWorkshop/ | payroll/companyPersonnel/


### Loan — `loan`

- **کامپوننت** `Loan` (obj=None, render=None)
    - data: url, filters
    - computed: title, headers
    - methods: to
  - **کامپوننت** `Loan@LoanForm` (obj=3075, render=0)
    - data: cols, LOAN_TYPES, is_item, is_req, time, ex, dept_episode, menu1, modal2, exportUrl, isWorkshopConfirmed, baseUrl, type, entitlement, permissionBasename, url, appendSlash, hasList, serverProcessing, un_editable_dialog, workshop, workshops, hasIdProp, exportsDialog, filters, error_dialog, my_title, error_message, hasLock, isDefinable, myClass, workshopPersonnels, PathLevels, VisitorLevels, first, paymentDialog, payment, performClearForm
    - computed: title
    - methods: toTransaction, verifyLoan, success, error, UnVerifyLoan, success, error, getItem, success, getPersonnel, success, to, unConfirm
    - watch: workshopPersonnel
    - API: payroll/loan/verify/ | payroll/loan/unverify/ | payroll/workshop/workshop_personnel/


### LoanDetail — `:id`

- **کامپوننت** `LoanDetail` (obj=None, render=None)
    - data: url, filters
    - computed: title, headers
    - methods: to
  - **کامپوننت** `LoanDetail@LoanForm` (obj=3075, render=0)
    - data: cols, LOAN_TYPES, is_item, is_req, time, ex, dept_episode, menu1, modal2, exportUrl, isWorkshopConfirmed, baseUrl, type, entitlement, permissionBasename, url, appendSlash, hasList, serverProcessing, un_editable_dialog, workshop, workshops, hasIdProp, exportsDialog, filters, error_dialog, my_title, error_message, hasLock, isDefinable, myClass, workshopPersonnels, PathLevels, VisitorLevels, first, paymentDialog, payment, performClearForm
    - computed: title
    - methods: toTransaction, verifyLoan, success, error, UnVerifyLoan, success, error, getItem, success, getPersonnel, success, to, unConfirm
    - watch: workshopPersonnel
    - API: payroll/loan/verify/ | payroll/loan/unverify/ | payroll/workshop/workshop_personnel/


### LoanList — `loanList`

- **کامپوننت** `LoanList` (obj=1762, render=0)
  - data: url, filters, workshops, personnel, filter_workshops, filter_personnel
  - computed: title, headers
  - methods: to, setFilterWithWorkshop, setFilterWithPersonnel
  - API: payroll/companyWorkshop/ | payroll/companyPersonnel/


### Deduction — `deduction`

- **کامپوننت** `Deduction` (obj=3599, render=0)
  - data: cols, TYPES, filters, time, tem_id, dept_episode, menu1, modal2, printUrl, isWorkshopConfirmed, baseUrl, type, entitlement, permissionBasename, url, appendSlash, hasList, serverProcessing, hasIdProp, un_editable_dialog, error_dialog, error_message, workshop, workshops, myClass, templates, template, workshopPersonnels, paymentDialog, payment, performClearForm
  - computed: title
  - methods: to, getItem, success, getPersonnel, success, unConfirm, verifyDeduction, success, error, UnVerifyDeduction, success, error, UnActiveDeduction, success, error, ActiveDeduction, success, error, getTemplates, success
  - watch: workshopPersonnel
  - API: payroll/workshop/workshop_personnel/ | payroll/deduction/verify/ | payroll/deduction/unverify/ | payroll/deduction/unactive/ | payroll/deduction/active/ | payroll/deduction/template/
  - **کامپوننت** `Deduction>SummeryDeductionList` (obj=3397, render=6530)
    - data: hasList, hasIdProp, baseUrl, appendSlash, permissionBasename
    - computed: rowsTaxPrice, rowsComplicationPrice
    - methods: getItemTemplate, getData, getRowTemplate, taxPrice, complicationPrice, rowSum, netPrice, companyCommission, carIncome, getItemByPosition, success, setItem, deleteRow, getSerialized
    - watch: handler
    - فیلدها (labels): عطف | ماه | تاریخ ثبت | تاریخ سیاهه | خروجی | حمل کننده | توضیحات | کاربر
    - v-model: item.local_id | item.month | item.date | item.list_date | item.export_date | item.driving | item.explanation | item.created_by.name | row.date | row.bill_number | row.origin | row.destination | row.weight | row.gross_price | row.insurance_price | row.tax_percent | row.complication_percent
    - API: dashtbashi/oilCompanyLadings/byPosition
    - متون UI: # | تاریخ بارگیری | شماره بارنامه | مبدا | مقصد | وزن | مبلغ ناخالص | حق بیمه تامین اجتماعی | درصد مالیات بر ارزش افزوده | مبلغ مالیات بر ارزش افزوده | درصد عوارض بر ارزش افزوده | مبلغ عوارض بر ارزش افزوده | مبلغ کل با ارزش افزوده | مبلغ خالص | کمیسیون شرکت | درآمد ماشین | delete | مجموع: | delete_sweep
      - data: formattedAmount
      - computed: listeners
      - methods: setAmount, getAmount, change
      - watch: value
      - data: localValue, mask, isDirty, id
      - methods: getValue, change, setToday
      - watch: value
    - data: isIntersecting
    - methods: onObserve


### DeductionDetail — `:id`

- **کامپوننت** `DeductionDetail` (obj=3599, render=0)
  - data: cols, TYPES, filters, time, tem_id, dept_episode, menu1, modal2, printUrl, isWorkshopConfirmed, baseUrl, type, entitlement, permissionBasename, url, appendSlash, hasList, serverProcessing, hasIdProp, un_editable_dialog, error_dialog, error_message, workshop, workshops, myClass, templates, template, workshopPersonnels, paymentDialog, payment, performClearForm
  - computed: title
  - methods: to, getItem, success, getPersonnel, success, unConfirm, verifyDeduction, success, error, UnVerifyDeduction, success, error, UnActiveDeduction, success, error, ActiveDeduction, success, error, getTemplates, success
  - watch: workshopPersonnel
  - API: payroll/workshop/workshop_personnel/ | payroll/deduction/verify/ | payroll/deduction/unverify/ | payroll/deduction/unactive/ | payroll/deduction/active/ | payroll/deduction/template/
  - **کامپوننت** `DeductionDetail>SummeryDeductionList` (obj=3397, render=6530)
    - data: hasList, hasIdProp, baseUrl, appendSlash, permissionBasename
    - computed: rowsTaxPrice, rowsComplicationPrice
    - methods: getItemTemplate, getData, getRowTemplate, taxPrice, complicationPrice, rowSum, netPrice, companyCommission, carIncome, getItemByPosition, success, setItem, deleteRow, getSerialized
    - watch: handler
    - فیلدها (labels): عطف | ماه | تاریخ ثبت | تاریخ سیاهه | خروجی | حمل کننده | توضیحات | کاربر
    - v-model: item.local_id | item.month | item.date | item.list_date | item.export_date | item.driving | item.explanation | item.created_by.name | row.date | row.bill_number | row.origin | row.destination | row.weight | row.gross_price | row.insurance_price | row.tax_percent | row.complication_percent
    - API: dashtbashi/oilCompanyLadings/byPosition
    - متون UI: # | تاریخ بارگیری | شماره بارنامه | مبدا | مقصد | وزن | مبلغ ناخالص | حق بیمه تامین اجتماعی | درصد مالیات بر ارزش افزوده | مبلغ مالیات بر ارزش افزوده | درصد عوارض بر ارزش افزوده | مبلغ عوارض بر ارزش افزوده | مبلغ کل با ارزش افزوده | مبلغ خالص | کمیسیون شرکت | درآمد ماشین | delete | مجموع: | delete_sweep
      - data: formattedAmount
      - computed: listeners
      - methods: setAmount, getAmount, change
      - watch: value
      - data: localValue, mask, isDirty, id
      - methods: getValue, change, setToday
      - watch: value
    - data: isIntersecting
    - methods: onObserve


### DeductionList — `deductionList`

- **کامپوننت** `DeductionList` (obj=1662, render=1193)
  - data: url, filters, workshops, personnel, filter_workshops, filter_personnel
  - computed: title, headers
  - methods: setFilterWithWorkshop, setFilterWithPersonnel, to
  - فیلدها (labels): کارگاه | پرسنل
  - v-model: filter_workshops | filter_personnel
  - API: payroll/companyWorkshop/ | payroll/companyPersonnel/


### DeductionTemplate — `deductionTemplate`

- **کامپوننت** `DeductionTemplate` (obj=2372, render=3914)
  - data: TYPES, filters, cols, time, tem_id, dept_episode, menu1, modal2, printUrl, isWorkshopConfirmed, baseUrl, type, entitlement, permissionBasename, url, appendSlash, hasList, hasIdProp, hasLock, first, error_dialog, error_message, isDefinable, myClass, templates, template, workshopPersonnel, workshopPersonnels, PathLevels, VisitorLevels, paymentDialog, payment, performClearForm
  - computed: title
  - methods: to, unConfirm, verifyDeduction, success, error, UnVerifyDeduction, success, error
  - فیلدها (labels): * نام قالب | * تاریخ شروع | * مبلغ |  * تعداد ماه  | توضیحات | مبلغ هر ماه | تاریخ اتمام 
  - v-model: false | item.is_template = true | item.template_name | item.start_date | item.amount | item.episode | item.explanation | item.monthly_pay | item.end_date | error_dialog
  - API: payroll/deduction/verify/ | payroll/deduction/unverify/
  - متون UI: ثبت نهایی  |  خروج از وضعیت نهایی  |  لطفا موارد زیر را تکمیل یا اصلاح کنید!  |  بستن 
    - computed: selectedTab, tabs
    - methods: changeRoute
    - data: url, filters
    - computed: title, headers
    - methods: to
      - computed: selectedTab, tabs
      - methods: changeRoute
    - data: url, filters
    - computed: title, headers
    - methods: to
  - **کامپوننت** `DeductionTemplate>LoanList` (obj=1762, render=0)
    - data: url, filters, workshops, personnel, filter_workshops, filter_personnel
    - computed: title, headers
    - methods: to, setFilterWithWorkshop, setFilterWithPersonnel
    - API: payroll/companyWorkshop/ | payroll/companyPersonnel/
    - data: url, filters
    - computed: title, headers
    - methods: to
    - data: localValue, mask, isDirty, id
    - methods: change, setToday
    - watch: value
    - data: selectedLevels
    - computed: nodes, levelText
    - methods: buildTree, getTitle, getItems, clearSelectedLevels, emit, getItemText
    - data: item
    - computed: items
    - methods: setItem
    - watch: value, item
    - data: url, filters
    - computed: headers
    - methods: to
  - **کامپوننت** `DeductionTemplate>TransactionForm` (obj=11201, render=0)
    - data: baseUrl, appendSlash, isDefinable, hasList, hasIdProp, hasLock, accountWatched, factorsDialog, submitChequeDialog, item, rows, itemsToDelete, chequeRowIndex, chequeType, factors, factorTypes, mobileNewRowDialog, mobileDeleteRowDialog, mobileDeleteAllRowDialog, mobileRow, mobileRowIndex, mobileNewRowDialogTitle
    - computed: isLoanPay, hasChequeInRows, inputTableHeight, loanAccount, accountsType, title, permissionBasename, isReceive, isPayment, isImprest, isBankTransfer, isGuarantee, accountLabel, rowAccountLabel, itemPaymentMethods, itemAccounts, isPaymentsValid
    - methods: partnerAccountFilter, getItemByCode, success, rowAccountFilter, getAccountSelectItemsType, goToFactor, validatePaidValues, selectNotPaidFactor, getNotPaidFactors, success, getItemByPosition, success, setAccount, defineItem, success, validate, getSerialized, isChequeType, hasCheque, openSubmitChequeDialog, addCheque, clearForm, getItemTemplate, splitValue, getRowTemplate, setItem, explanationPlaceHolder
    - watch: handler
    - API: transactions/byCode | transactions/factors
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value


### DeductionTemplateDetail — `:id`

- **کامپوننت** `DeductionTemplateDetail` (obj=2372, render=3914)
  - data: TYPES, filters, cols, time, tem_id, dept_episode, menu1, modal2, printUrl, isWorkshopConfirmed, baseUrl, type, entitlement, permissionBasename, url, appendSlash, hasList, hasIdProp, hasLock, first, error_dialog, error_message, isDefinable, myClass, templates, template, workshopPersonnel, workshopPersonnels, PathLevels, VisitorLevels, paymentDialog, payment, performClearForm
  - computed: title
  - methods: to, unConfirm, verifyDeduction, success, error, UnVerifyDeduction, success, error
  - فیلدها (labels): * نام قالب | * تاریخ شروع | * مبلغ |  * تعداد ماه  | توضیحات | مبلغ هر ماه | تاریخ اتمام 
  - v-model: false | item.is_template = true | item.template_name | item.start_date | item.amount | item.episode | item.explanation | item.monthly_pay | item.end_date | error_dialog
  - API: payroll/deduction/verify/ | payroll/deduction/unverify/
  - متون UI: ثبت نهایی  |  خروج از وضعیت نهایی  |  لطفا موارد زیر را تکمیل یا اصلاح کنید!  |  بستن 
    - computed: selectedTab, tabs
    - methods: changeRoute
    - data: url, filters
    - computed: title, headers
    - methods: to
      - computed: selectedTab, tabs
      - methods: changeRoute
    - data: url, filters
    - computed: title, headers
    - methods: to
  - **کامپوننت** `DeductionTemplateDetail>LoanList` (obj=1762, render=0)
    - data: url, filters, workshops, personnel, filter_workshops, filter_personnel
    - computed: title, headers
    - methods: to, setFilterWithWorkshop, setFilterWithPersonnel
    - API: payroll/companyWorkshop/ | payroll/companyPersonnel/
    - data: url, filters
    - computed: title, headers
    - methods: to
    - data: localValue, mask, isDirty, id
    - methods: change, setToday
    - watch: value
    - data: selectedLevels
    - computed: nodes, levelText
    - methods: buildTree, getTitle, getItems, clearSelectedLevels, emit, getItemText
    - data: item
    - computed: items
    - methods: setItem
    - watch: value, item
    - data: url, filters
    - computed: headers
    - methods: to
  - **کامپوننت** `DeductionTemplateDetail>TransactionForm` (obj=11201, render=0)
    - data: baseUrl, appendSlash, isDefinable, hasList, hasIdProp, hasLock, accountWatched, factorsDialog, submitChequeDialog, item, rows, itemsToDelete, chequeRowIndex, chequeType, factors, factorTypes, mobileNewRowDialog, mobileDeleteRowDialog, mobileDeleteAllRowDialog, mobileRow, mobileRowIndex, mobileNewRowDialogTitle
    - computed: isLoanPay, hasChequeInRows, inputTableHeight, loanAccount, accountsType, title, permissionBasename, isReceive, isPayment, isImprest, isBankTransfer, isGuarantee, accountLabel, rowAccountLabel, itemPaymentMethods, itemAccounts, isPaymentsValid
    - methods: partnerAccountFilter, getItemByCode, success, rowAccountFilter, getAccountSelectItemsType, goToFactor, validatePaidValues, selectNotPaidFactor, getNotPaidFactors, success, getItemByPosition, success, setAccount, defineItem, success, validate, getSerialized, isChequeType, hasCheque, openSubmitChequeDialog, addCheque, clearForm, getItemTemplate, splitValue, getRowTemplate, setItem, explanationPlaceHolder
    - watch: handler
    - API: transactions/byCode | transactions/factors
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value


### DeductionTemplateList — `deductionTemplateList`

- **کامپوننت** `DeductionTemplateList` (obj=672, render=565)
  - data: url, filters
  - computed: title, headers
  - methods: to
    - computed: selectedTab, tabs
    - methods: changeRoute


### BonusReport — `bonusReport`

- **کامپوننت** `BonusReport` (obj=3498, render=3762)
  - data: report_url, report_filter, TYPES, MONTHS, months, year, type, workshop, closeMenu, months_string, years, workshops
  - computed: canReport, canReportWithPersonnel, headers, getAllMonth, getSomeMonth, icon
  - methods: closeMenuChange, toggle, bonusReport, personnelBonusReport
  - فیلدها (labels): کارگاه | نوع | سال | انتخاب ماه
  - v-model: workshop | type | type != 'c' | year | months | false
  - API: payroll/workshop/ | payroll/workshop/default/
  - متون UI:  گزارش جامع عیدی و پاداش  |  انتخاب همه  |  fa-plus  |  همه ماه ها  |  تعداد ماه  |  ماه انتخاب نشده  |  برای گزارش حداقل یک ماه نیاز است  |  تایید  | گزارش 


### SeverancePayReport — `severancePayReport`

- **کامپوننت** `SeverancePayReport` (obj=4609, render=4187)
  - data: report_url, report_filter, TYPES, MONTHS, months, year, type, workshop, haghe_sanavat_type, closeMenu, months_string, on_account_title, years, workshops
  - computed: canReport, canReportWithPersonnel, headers, getAllMonth, getSomeMonth, icon
  - methods: set_hagh_sanavat_type_by_workshop_personnel, success, set_hagh_sanavat_type_by_workshop, success, closeMenuChange, toggle, severanceReport, personSeveranceReport
  - watch: workshop_personnel, workshop
  - فیلدها (labels): کارگاه | نوع | سال | انتخاب ماه
  - v-model: workshop | type | type != 'c' | year | months | on_account_title | false
  - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/
  - متون UI:  گزارش جامع حق سنوات  |  قطعی  |  علی الحساب  |  انتخاب همه  |  fa-plus  |  همه ماه ها  |  تعداد ماه  |  ماه انتخاب نشده  |  برای گزارش حداقل یک ماه نیاز است  |  تایید  | گزارش 


### PersonnelReport — `personnelReport`

- **کامپوننت** `PersonnelReport` (obj=3393, render=9520)
  - data: report_url, report_filter, TYPES, MONTHS, months, year, type, personnel_info, workshop, workshopPersonnel, closeMenu, not_settlement_dialog, settlement_dialog, months_string, years, workshops, workshopPersonnels
  - computed: headers, getAllMonth, getSomeMonth, icon, title
  - methods: closeMenuChange, toggle, severanceReport, getPersonnel, success, getPersonnelInfo, success
  - فیلدها (labels):   کارگاه |  پرسنل |  نام پدر |  کد ملی
  - v-model: workshop | workshopPersonnel | openTab
  - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/workshop_personnel/ | payroll/workshop/personnel/
  - متون UI: اطلاعات پرسنلی | قرارداد ها | حکم های کارگزینی | ماموریت ها | مرخصی | غیبت | عیدی و پاداش | حق سنوات | ذخیره ایام مرخصی | گزارش جامع مرخصی |  تسویه حساب | خلاصه گردش حساب  | ریز گردش حساب  | ماموریت :  | روز  | ماموریت تجمیعی:  | جمع کل ماموریت ها:  | مرخصی استعلاجی :  | مرخصی استعلاجی تجمیعی:  | جمع کل مرخصی استعلاجی:  | مرخصی بدون حقوق :  | مرخصی بدون حقوق تجمیعی:  | جمع کل مرخصی بدون حقوق:  | مرخصی استحقاقی ساعتی :  | مرخصی استحقاقی روزانه : 
  - **کامپوننت** `PersonnelReport>PersonnelBalance` (obj=497, render=2931)
    - data: list_of_pay_item, list_of_pay_items, reportData, export_url, export_filter
    - methods: getDataFromApi, success
    - v-model: false
    - API: payroll/workshopPersonnelBalanceView/
    - متون UI: خلاصه گردش حساب  |  چاپ خلاصه گردش حساب  |  خروجی PDF خلاصه گردش حساب  |  خروجی اکسل خلاصه گردش حساب  |  ردیف  |  تاریخ  |  شرح  |  شناسایی  |  پرداخت  |  مانده 
  - **کامپوننت** `PersonnelReport>PersonnelBalanceDetail` (obj=1128, render=3434)
    - data: list_of_pay_item, list_of_pay_items, reportData, export_url, export_filter
    - methods: getPersonnelWorkMonths, success, getDataFromApi, success, printReport, toDetail
    - فیلدها (labels): ماه
    - v-model: list_of_pay_item | false
    - API: payroll/personnel/workMonths/ | payroll/listOfPayItem/balanceDetail/
    - متون UI: ریز گردش حساب  |  چاپ ریز گردش حساب  |  خروجی PDF ریز گردش حساب  |  خروجی اکسل ریز گردش حساب  |  نمایش جزئیات  |  ردیف  |  شرح  |  اضافات  |  کسورات  |  مانده 
  - **کامپوننت** `PersonnelReport>SettlementForm` (obj=790, render=3306)
    - data: report_date, personnel_info, settlement_dialog, not_settlement_dialog
    - computed: headers
    - methods: getPersonnelInfo, success, getData
    - watch: workshop_personnel
    - فیلدها (labels): تاریخ تسویه 
    - v-model: report_date | not_settlement_dialog | settlement_dialog
    - API: payroll/workshop/personnel/
    - متون UI:  دریافت فرم تسویه  |  ترک کار ثبت نشده است  |  توجه!  |  به علت این که برای ماه که ترک کار ثبت شده لیست حقوق نهایی ثبت نشده و امکان صدور فرم تسویه نیست  |  بستن  |  برای اینکه محاسبه حقوق بصورت صحیح انجام شود، باید تمامی پرداختی های حقوق در این سامانه ثبت شده باشد 
    - **کامپوننت** `PersonnelReport>SettlementForm>SettlementList` (obj=1247, render=1653)
      - data: url, settlement_id, filters
      - computed: headers
      - methods: printSettlement, pdfSettlement, clearFilters, deleteSettlement, success
      - watch: workshop_personnel
      - API: payroll/settlementDetail/
      - متون UI:  چاپ تسویه حساب  |  خروجی PDF تسویه حساب  |  حذف تسویه حساب 
  - **کامپوننت** `PersonnelReport>PersonnelAbsenceReport` (obj=3204, render=3760)
    - data: report_url, report_filter, TYPES, MONTHS, months, year, type, workshop, closeMenu, months_string, years, workshops
    - computed: canReport, canReportWithPersonnel, headers, getAllMonth, getSomeMonth, icon
    - methods: closeMenuChange, toggle, severanceReport, personSeveranceReport
    - فیلدها (labels): کارگاه | نوع | سال | انتخاب ماه
    - v-model: workshop | type | type != 'c' | year | months | false
    - API: payroll/workshop/ | payroll/workshop/default/
    - متون UI:  گزارش جامع مرخصی  |  انتخاب همه  |  fa-plus  |  همه ماه ها  |  تعداد ماه  |  ماه انتخاب نشده  |  برای گزارش حداقل یک ماه نیاز است  |  تایید  | گزارش 
  - **کامپوننت** `PersonnelReport>SeverancePayReport` (obj=4609, render=4187)
    - data: report_url, report_filter, TYPES, MONTHS, months, year, type, workshop, haghe_sanavat_type, closeMenu, months_string, on_account_title, years, workshops
    - computed: canReport, canReportWithPersonnel, headers, getAllMonth, getSomeMonth, icon
    - methods: set_hagh_sanavat_type_by_workshop_personnel, success, set_hagh_sanavat_type_by_workshop, success, closeMenuChange, toggle, severanceReport, personSeveranceReport
    - watch: workshop_personnel, workshop
    - فیلدها (labels): کارگاه | نوع | سال | انتخاب ماه
    - v-model: workshop | type | type != 'c' | year | months | on_account_title | false
    - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/
    - متون UI:  گزارش جامع حق سنوات  |  قطعی  |  علی الحساب  |  انتخاب همه  |  fa-plus  |  همه ماه ها  |  تعداد ماه  |  ماه انتخاب نشده  |  برای گزارش حداقل یک ماه نیاز است  |  تایید  | گزارش 
  - **کامپوننت** `PersonnelReport>SaveLeaveReport` (obj=3271, render=2469)
    - data: report_url, report_filter, TYPES, MONTHS, MONTHS_STRINGS, months, year, type, workshop, month, closeMenu, months_string, years, workshops
    - computed: headers, getAllMonth, getSomeMonth, icon
    - methods: closeMenuChange, toggle, reportSaveLeave, reportPersonnelSaveLeave, report, reportWithWorkshop
    - فیلدها (labels): کارگاه | نوع | سال | تا ماه
    - v-model: workshop | type | type != 'c' | year | month | false
    - API: payroll/workshop/ | payroll/workshop/default/
    - متون UI:  گزارش جامع ذخیره ایام مرخصی  | گزارش 
  - **کامپوننت** `PersonnelReport>BonusReport` (obj=3498, render=3762)
    - data: report_url, report_filter, TYPES, MONTHS, months, year, type, workshop, closeMenu, months_string, years, workshops
    - computed: canReport, canReportWithPersonnel, headers, getAllMonth, getSomeMonth, icon
    - methods: closeMenuChange, toggle, bonusReport, personnelBonusReport
    - فیلدها (labels): کارگاه | نوع | سال | انتخاب ماه
    - v-model: workshop | type | type != 'c' | year | months | false
    - API: payroll/workshop/ | payroll/workshop/default/
    - متون UI:  گزارش جامع عیدی و پاداش  |  انتخاب همه  |  fa-plus  |  همه ماه ها  |  تعداد ماه  |  ماه انتخاب نشده  |  برای گزارش حداقل یک ماه نیاز است  |  تایید  | گزارش 
  - **کامپوننت** `PersonnelReport>HRLetterList` (obj=2430, render=0)
    - data: url, filters, workshops, personnel, filter_workshops, filter_personnel, active_dialog, active_id
    - computed: title, headers
    - methods: activeHrLetter, success, activeDialog, setFilterWithWorkshop, setFilterWithPersonnel, to
    - API: payroll/companyWorkshop/ | payroll/companyPersonnel/ | payroll/hrletter/active/
        - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
        - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
        - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
        - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
        - data: interval, timeout, intervalDelay
        - methods: click, down, up, intervalFn
    - data: url, filters
    - computed: title, headers
    - methods: to
    - data: url, filters
    - computed: title, headers
    - methods: to
    - data: url, filters
    - computed: headers
    - methods: to
    - data: url
    - computed: headers
    - methods: to
    - data: url, filters
    - computed: headers
    - methods: to


### PayrollReportTabs — `payrollReportTabs`

- **کامپوننت** `PayrollReportTabs` (obj=275, render=963)
  - computed: title
  - v-model: false
  - متون UI: گزارش خلاصه حقوق و دستمزد | گزارش حقوق و پرداختی پرسنل | گزارش جزئیات حقوق و دستمزد | گزارش تجمیعی جزئیات حقوق و دستمزد
  - **کامپوننت** `PayrollReportTabs>WorkshopPersonnelListOfPayItemsReport` (obj=3185, render=881)
    - data: delete_dialog, delete_id, url, filters, workshops, filter_workshops
    - computed: headers
    - methods: to, getWorkshops, success, setDefaultWorkshops, success, setFilterWithWorkshop
    - فیلدها (labels): کارگاه
    - v-model: filter_workshops
    - API: payroll/companyWorkshop/ | payroll/workshop/default/
    - متون UI:  گزارش تجمیعی جزئیات حقوق و دستمزد 
  - **کامپوننت** `PayrollReportTabs>ListOfPayDetailReport` (obj=3049, render=874)
    - data: delete_dialog, delete_id, url, filters, workshops, filter_workshops
    - computed: headers
    - methods: to, getWorkshops, success, setDefaultWorkshops, success, setFilterWithWorkshop
    - فیلدها (labels): کارگاه
    - v-model: filter_workshops
    - API: payroll/companyWorkshop/ | payroll/workshop/default/
    - متون UI:  گزارش جزئیات حقوق و دستمزد 
  - **کامپوننت** `PayrollReportTabs>PersonnelPaymentList` (obj=2335, render=1126)
    - data: url, workshops, filters, filter_workshops, personnel, filter_personnel
    - computed: headers
    - methods: to, getWorkshops, success, getPersonnel, success, setDefaultWorkshops, success, setFilterWithWorkshop, setFilterWithPersonnel
    - فیلدها (labels): کارگاه | پرسنل
    - v-model: filter_workshops | filter_personnel
    - API: payroll/companyWorkshop/ | payroll/companyPersonnel/ | payroll/workshop/default/
    - متون UI:  حقوق و پرداختی پرسنل 
  - **کامپوننت** `PayrollReportTabs>ListOfPaySummaryReport` (obj=1752, render=873)
    - data: url, filters, workshops, filter_workshops
    - computed: headers
    - methods: setFilterWithWorkshop, to, getWorkshops, success, setDefaultWorkshops, success
    - فیلدها (labels): کارگاه
    - v-model: filter_workshops
    - API: payroll/companyWorkshop/ | payroll/workshop/default/
    - متون UI:  گزارش خلاصه حقوق و دستمزد 


### CommissionRanges — `commissionRanges`

- **کامپوننت** `CommissionRanges` (obj=459, render=0)
  - data: item, baseUrl, permissionBasename, rowKey, appendSlash, cols
  - computed: items
  - methods: getData, getRowTemplate, getItemTemplate


### Contract — `contract`

- **کامپوننت** `Contract` (obj=2137, render=0)
  - data: paymentDialog, receivedDialog, dialog, tender, hasLock, isDefinable, modalMode, payment, accounts, classification, baseUrl, permissionBasename, appendSlash, hasList, hasIdProp, tenders, PathLevels, VisitorLevels
  - computed: headers
  - API: contracting/tender/ | contracting/contract/received/ | contracting/contract/payment/
      - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
      - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
      - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
      - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
      - data: interval, timeout, intervalDelay
      - methods: click, down, up, intervalFn


### ContractDetail — `:id`

- **کامپوننت** `ContractDetail` (obj=2137, render=0)
  - data: paymentDialog, receivedDialog, dialog, tender, hasLock, isDefinable, modalMode, payment, accounts, classification, baseUrl, permissionBasename, appendSlash, hasList, hasIdProp, tenders, PathLevels, VisitorLevels
  - computed: headers
  - API: contracting/tender/ | contracting/contract/received/ | contracting/contract/payment/
      - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
      - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
      - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
      - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
      - data: interval, timeout, intervalDelay
      - methods: click, down, up, intervalFn


### ContractList — `contract/list`

- **کامپوننت** `ContractList` (obj=1164, render=0)
  - data: sumOfAmounts, localFilters, previousApiData, url, filters
  - computed: headers
  - methods: to, getSum


### ContractRow — `contractRow`

- **کامپوننت** `ContractRow` (obj=None, render=None)
    - data: url, exportUrl, filters
    - computed: headers
    - methods: to
  - **کامپوننت** `ContractRow@ContractRowFrom` (obj=4227, render=0)
    - data: STATUS_TYPE, cols, printUrl, isWorkshopConfirmed, baseUrl, permissionBasename, appendSlash, hasList, hasIdProp, hasLock, isDefinable, myClass, workshop, workshops, PathLevels, VisitorLevels, paymentDialog, payment, first, error_dialog, error_message, performClearForm
    - computed: title, headers
    - methods: NumbersOnly, NumbersToTenOnly, NumbersTo3Only, NoneNumbersOnly, verifyContract, success, error, UnVerifyContract, success, error, UnActiveContract, success, error, ActiveContract, success, error, to, goAdjustment, unConfirm
    - API: payroll/companyWorkshop/ | payroll/contract/row/verify/ | payroll/contract/row/unverify/ | payroll/contract/row/unactive/ | payroll/contract/row/active/


### ContractRowDetail — `:id`

- **کامپوننت** `ContractRowDetail` (obj=None, render=None)
    - data: url, exportUrl, filters
    - computed: headers
    - methods: to
  - **کامپوننت** `ContractRowDetail@ContractRowFrom` (obj=4227, render=0)
    - data: STATUS_TYPE, cols, printUrl, isWorkshopConfirmed, baseUrl, permissionBasename, appendSlash, hasList, hasIdProp, hasLock, isDefinable, myClass, workshop, workshops, PathLevels, VisitorLevels, paymentDialog, payment, first, error_dialog, error_message, performClearForm
    - computed: title, headers
    - methods: NumbersOnly, NumbersToTenOnly, NumbersTo3Only, NoneNumbersOnly, verifyContract, success, error, UnVerifyContract, success, error, UnActiveContract, success, error, ActiveContract, success, error, to, goAdjustment, unConfirm
    - API: payroll/companyWorkshop/ | payroll/contract/row/verify/ | payroll/contract/row/unverify/ | payroll/contract/row/unactive/ | payroll/contract/row/active/


### ContractRowList — `contractRowList`

- **کامپوننت** `ContractRowList` (obj=1206, render=590)
  - data: url, exportUrl, filters
  - computed: title, headers
  - methods: to
    - computed: selectedTab, tabs, visibleTabs
    - methods: changeRoute


### ContractRowAdjustment — `ContractRowAdjustment`

- **کامپوننت** `ContractRowAdjustment` (obj=1118, render=2634)
  - data: printUrl, isWorkshopConfirmed, baseUrl, permissionBasename, appendSlash, hasList, hasIdProp, contract_row, hasLock, isDefinable, ContractRow, ContractRowData, myClass, PathLevels, VisitorLevels, paymentDialog, payment, performClearForm, rules
  - computed: headers
  - methods: goToContractRow
  - API: payroll/contract/row/
  - متون UI:  ردیف پیمان  |  کد و نام کارگاه  |  تاریخ شروع قرارداد  |  تاریخ پایان قرارداد  |  مبلغ اولیه قرارداد  |  تاریخ پایان فعلی قرارداد  |  مبلغ فعلی قرارداد 
    - data: url, exportUrl, filters
    - computed: headers
    - methods: to
    - data: url, filters
    - computed: headers
    - methods: to
  - **کامپوننت** `ContractRowAdjustment>WorkshopContractList` (obj=1768, render=0)
    - data: url, filters, workshops, personnel, filter_workshops, filter_personnel
    - computed: title, headers
    - methods: setFilterWithWorkshop, setFilterWithPersonnel, to
    - API: payroll/companyWorkshop/ | payroll/companyPersonnel/
        - data: core, now, date, selectedDates, hoveredItem, visible, directionClass, directionClassDate, directionClassTime, classFastCounter, steps, step, shortCodes, time, timeData, minDate, maxDate, output, updateNowInterval, locales, localeData, windowWidth, popoverPlace
        - computed: vm, id, currentStep, selectedDate, formattedDate, month, monthDays, years, months, prevMonthDisabled, nextMonthDisabled, canGoToday, altFormatted, selfFormat, selfInputFormat, outputValue, selfDisplayFormat, displayValue, isDisableTime, timeAttributes, canSubmit, weekDays, lang, isPopover, isDataArray
        - methods: nextStep, goStep, checkScroll, fastUpdateCounter, nextMonth, prevMonth, selectDay, selectYear, selectMonth, setTime, wheelSetTime, submit, updateDates, goToday, setType, setView, setDirection, setMinMax, getMoment, focus, hasStep, setOutput, wrapperClick, applyDevFn, checkDisable, getHighlights, isLower, isMore, clearValue, setLocale, setTimezone, convertToLocaleNumber, onWindowResize, onWindowClick, setPlacement
        - watch: handler, handler, selectedDate, date, handler, visible, show, handler, handler
        - data: interval, timeout, intervalDelay
        - methods: click, down, up, intervalFn
    - data: localValue, mask, isDirty, id
    - methods: change, setToday
    - watch: value
    - data: selectedLevels
    - computed: nodes, levelText
    - methods: buildTree, getTitle, getItems, clearSelectedLevels, emit, getItemText
    - data: item
    - computed: items
    - methods: setItem
    - watch: value, item
    - data: url, filters
    - computed: headers
    - methods: to
  - **کامپوننت** `ContractRowAdjustment>TransactionForm` (obj=11201, render=0)
    - data: baseUrl, appendSlash, isDefinable, hasList, hasIdProp, hasLock, accountWatched, factorsDialog, submitChequeDialog, item, rows, itemsToDelete, chequeRowIndex, chequeType, factors, factorTypes, mobileNewRowDialog, mobileDeleteRowDialog, mobileDeleteAllRowDialog, mobileRow, mobileRowIndex, mobileNewRowDialogTitle
    - computed: isLoanPay, hasChequeInRows, inputTableHeight, loanAccount, accountsType, title, permissionBasename, isReceive, isPayment, isImprest, isBankTransfer, isGuarantee, accountLabel, rowAccountLabel, itemPaymentMethods, itemAccounts, isPaymentsValid
    - methods: partnerAccountFilter, getItemByCode, success, rowAccountFilter, getAccountSelectItemsType, goToFactor, validatePaidValues, selectNotPaidFactor, getNotPaidFactors, success, getItemByPosition, success, setAccount, defineItem, success, validate, getSerialized, isChequeType, hasCheque, openSubmitChequeDialog, addCheque, clearForm, getItemTemplate, splitValue, getRowTemplate, setItem, explanationPlaceHolder
    - watch: handler
    - API: transactions/byCode | transactions/factors
    - data: formattedAmount
    - computed: listeners
    - methods: setAmount, getAmount, change
    - watch: value


### ContractAllDetails — `contract/details/:id?`

- **کامپوننت** `ContractAllDetails` (obj=2526, render=6375)
  - data: paymentDialog, receivedDialog, tabs, text, dialog, hasLock, isDefinable, modalMode, payment, accounts, classification, baseUrl, permissionBasename, url, appendSlash, hasList, hasIdProp, isEditing, tenders, PathLevels, VisitorLevels, localFilters, filters
  - computed: headers
  - فیلدها (labels): مناقصه | عنوان قرارداد | شماره قرارداد |  مبلغ قرارداد | حداکثر میزان تغییر مبلغ قرارداد (درصد) | پیمانکار | از تاریخ | تا تاریخ | تاریخ ثبت | تاریخ شروع | حسن انجام کار | علی الحساب بیمه | سایر
  - v-model: item.tender | item.title | item.code | item.amount | item.max_change_amount | item.contractor | item.from_date | item.to_date | item.registration | item.inception | item.doing_job_well | item.insurance_payment | item.other | dialog | paymentDialog | receivedDialog | tabs
  - API: contracting/tender/ | contracting/contract/received/ | contracting/contract/payment/
  - متون UI: ثبت صورت وضعیت  | ثبت الحاقیه  | ثبت سند ضمانتی پرداخت  | ثبت دریافت  |  دریافت ها  |  اسناد ضمانتی پرداختی  |  الحاقیه ها  |  صورت وضعیت ها 
    - data: localValue, mask, isDirty, id
    - methods: change, setToday
    - watch: value
    - data: selectedLevels
    - computed: nodes, levelText
    - methods: buildTree, getTitle, getItems, clearSelectedLevels, emit, getItemText
  - **کامپوننت** `ContractAllDetails>accountSelect` (obj=4723, render=0)
    - data: item, localFloatAccount1, localFloatAccount2, localFloatAccount3, localFloatAccount4, balanceDialog
    - computed: mainSelectItemText, items, hasDeepSelect, hasLedger
    - methods: openBalanceDialog, success, setItem, emitChange, setLocalFloatAccounts
    - watch: value, floatAccount1, floatAccount2, floatAccount3, floatAccount4, item, localFloatAccount1, localFloatAccount2, localFloatAccount3, localFloatAccount4, visitorId
    - API: accounts/accounts/
    - data: sumOfAmounts, localFilters, previousApiData, url, filters
    - computed: headers
    - methods: to, getSum
  - **کامپوننت** `ContractAllDetails>SupplementForm` (obj=1804, render=0)
    - data: receive, receivedDialog, contracts, contract, hasLock, isDefinable, value, modalMode, type, baseUrl, permissionBasename, appendSlash, hasList, hasIdProp, filters, minValue, maxValue, changeValueRule
    - computed: headers
    - methods: setValues, success
    - API: contracting/contract/ | contracting/contract/received/ | contracting/contract/change/
      - data: isIntersecting
      - methods: onObserve
  - **کامپوننت** `ContractAllDetails>TransactionForm` (obj=11201, render=0)
    - data: baseUrl, appendSlash, isDefinable, hasList, hasIdProp, hasLock, accountWatched, factorsDialog, submitChequeDialog, item, rows, itemsToDelete, chequeRowIndex, chequeType, factors, factorTypes, mobileNewRowDialog, mobileDeleteRowDialog, mobileDeleteAllRowDialog, mobileRow, mobileRowIndex, mobileNewRowDialogTitle
    - computed: isLoanPay, hasChequeInRows, inputTableHeight, loanAccount, accountsType, title, permissionBasename, isReceive, isPayment, isImprest, isBankTransfer, isGuarantee, accountLabel, rowAccountLabel, itemPaymentMethods, itemAccounts, isPaymentsValid
    - methods: partnerAccountFilter, getItemByCode, success, rowAccountFilter, getAccountSelectItemsType, goToFactor, validatePaidValues, selectNotPaidFactor, getNotPaidFactors, success, getItemByPosition, success, setAccount, defineItem, success, validate, getSerialized, isChequeType, hasCheque, openSubmitChequeDialog, addCheque, clearForm, getItemTemplate, splitValue, getRowTemplate, setItem, explanationPlaceHolder
    - watch: handler
    - API: transactions/byCode | transactions/factors
    - data: filters, url
    - computed: title, headers
    - methods: to, toSettle
    - watch: $route
    - متون UI: تسویه
      - computed: selectedTab, filteredTabs, tabs
      - methods: changeRoute
    - data: sumOfAmounts, url, filters
    - computed: headers
    - methods: to, getSum
    - data: sumOfAmounts, url, filters
    - computed: headers
    - methods: to, getSum
    - متون UI: لیست صورت وضییت ها | جمع 


### ExpiredContractTable — `expiredContractReport`

- **کامپوننت** `ExpiredContractTable` (obj=1320, render=2819)
  - data: contracts, workshops
  - computed: workshopDisplay
  - methods: getContracts, success
  - watch: defaultWorkshop
  - فیلدها (labels):   کارگاه
  - v-model: main | workshop
  - API: payroll/workshop/ | payroll/workshop/default/ | payroll/expiredContract/?limit=
  - متون UI:  قرارداد های درحال  | انقضا |  مشاهده کامل  |  ثبت قرارداد جدید  |  شماره قرارداد  |  پرسنل  |  کارگاه  |  پایان قرارداد  |  مشاهده  |  جزییات قرارداد 


### Statement — `statement`

- **کامپوننت** `Statement` (obj=1986, render=0)
  - data: receive, receivedDialog, contracts, contract, value, hasLock, isDefinable, previous_statement_value, present_statement_value, type, baseUrl, permissionBasename, appendSlash, hasList, hasIdProp, filters, factors, factor, isFullDelivery, PathLevels, VisitorLevels
  - computed: headers
  - methods: setValues, success
  - API: contracting/contract/ | contracting/contract/received/ | contracting/supplement/previous/


### StatementList — `statement/list`

- **کامپوننت** `StatementList` (obj=1028, render=613)
  - data: sumOfAmounts, url, filters
  - computed: headers
  - methods: to, getSum
  - متون UI: لیست صورت وضییت ها | جمع 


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


### MinDayPayment — `minDayPayment`

- **کامپوننت** `MinDayPayment` (obj=1165, render=2506)
  - data: cols, printUrl, isWorkshopConfirmed, worshopId, baseUrl, permissionBasename, appendSlash, hasList, no_edit_dialog, hasIdProp, show_setting, hasLock, error_dialog, error_message, isDefinable, myClass, ss, factors, PathLevels, VisitorLevels, paymentDialog, payment, performClearForm, first
  - computed: title, headers
  - فیلدها (labels): نام | از تاریخ | تا تاریخ | حداقل حقوق روزانه اداره کار | حداقل پایه سنوات اداره کار | حداقل حق مسکن اداره کار | حداقل بن خواروبار اداره کار | حداقل حق تاهل اداره کار
  - v-model: item.name | item.from_date | item.to_date | item.amount | item.min_paye_sanavt | item.min_hagh_maskan | item.min_bon_kharobar | item.min_hagh_taahol


### PersonPaymentBigChart — `personnelPaymentChart`

- **کامپوننت** `PersonPaymentBigChart` (obj=206, render=172)
  - data: workshop, workshop_name, search_workshop, workshops
  - **کامپوننت** `PersonPaymentBigChart>PersonnelPaymentChart` (obj=3398, render=1804)
    - data: workshop, workshop_name, search_workshop, workshops, personnel, chartData
    - computed: titleSize
    - methods: workshopDisplay, getChartFromApi, success, getData, getChart
    - watch: defaultWorkshop
    - فیلدها (labels):   کارگاه
    - v-model: main | workshop
    - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/total/chart?workshop=
    - متون UI:  حقوق و پرداختی پرسنل  |  نمودار کامل  |  مشاهده جزییات  |  ثبت لیست حقوق جدید 
      - methods: downloadChartAsPng
      - متون UI:  دریافت PDF  |  دریافت نمودار 


### PayrollBigChart — `payrollBigChart`

- **کامپوننت** `PayrollBigChart` (obj=356, render=168)
  - data: workshop, workshop_name, search_workshop, workshops
  - **کامپوننت** `PayrollBigChart>PersonnelPaymentChart` (obj=3398, render=1804)
    - data: workshop, workshop_name, search_workshop, workshops, personnel, chartData
    - computed: titleSize
    - methods: workshopDisplay, getChartFromApi, success, getData, getChart
    - watch: defaultWorkshop
    - فیلدها (labels):   کارگاه
    - v-model: main | workshop
    - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/total/chart?workshop=
    - متون UI:  حقوق و پرداختی پرسنل  |  نمودار کامل  |  مشاهده جزییات  |  ثبت لیست حقوق جدید 
      - methods: downloadChartAsPng
      - متون UI:  دریافت PDF  |  دریافت نمودار 
  - **کامپوننت** `PayrollBigChart>PersonnelChildBenefitIncluded` (obj=1492, render=3246)
    - data: personnel, workshops, workshop
    - computed: workshopDisplay
    - methods: getPersonnel, success
    - watch: defaultWorkshop
    - فیلدها (labels):   کارگاه
    - v-model: main | workshop
    - API: payroll/workshop/ | payroll/workshop/default/ | payroll/childBenefitIncludedPersonnel/?limit=
    - متون UI:  پرسنل مشمول  | حق اولاد |  مشاهده کامل  |  ثبت خانواده پرسنل جدید  |  ردیف  |  نام و نام خانوادگی  |  کد ملی  |  کارگاه  |  مجموع سوابق بیمه ای به ماه  |  تعداد فرزندان مشمول  |  مشاهده  | ماه |  مشاهده پرسنل 
  - **کامپوننت** `PayrollBigChart>PersonnelSanavatIncluded` (obj=1488, render=4027)
    - data: personnel, workshops, workshop
    - computed: workshopDisplay
    - methods: getPersonnel, success
    - watch: defaultWorkshop
    - فیلدها (labels):   کارگاه
    - v-model: main | workshop
    - API: payroll/workshop/ | payroll/workshop/default/ | payroll/sanavatIncludedPersonnelApi/?limit=
    - متون UI:  پرسنل مشمول  | پایه سنوات |  مشاهده کامل  |  ثبت حکم کارگزینی جدید  |  ردیف  |  نام و نام خانوادگی  |  کد ملی  |  کارگاه  |  سابقه بیمه  |  وضعییت  | fa-times |  قرارداد فعال ندارد  |  حکم کارگزینی فعال ندارد  |  پایه سنوات در حکم کارگزینی ثبت نشده  | fa-check |  پایه سنوات در حکم کارگزینی ثبت شده 
  - **کامپوننت** `PayrollBigChart>PersonnelOverTimeChart` (obj=3997, render=1461)
    - data: workshop, workshop_name, search_workshop, workshops, personnel, chartData
    - computed: titleSize
    - methods: workshopDisplay, getChartFromApi, success, getData, getChart
    - watch: defaultWorkshop
    - فیلدها (labels):   کارگاه
    - v-model: main | workshop
    - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/overTime/chart?workshop=
    - متون UI:  اضافه کاری و کسر کار پرسنل  |  نمودار کامل  |  مشاهده جزییات 
      - methods: downloadChartAsPng
      - متون UI:  دریافت PDF  |  دریافت نمودار 
  - **کامپوننت** `PayrollBigChart>PersonnelLeavesChart` (obj=4228, render=1782)
    - data: workshop, workshop_name, search_workshop, workshops, personnel, chartData
    - computed: titleSize
    - methods: workshopDisplay, getChartFromApi, success, getData, getChart
    - watch: defaultWorkshop
    - فیلدها (labels):   کارگاه
    - v-model: main | workshop
    - API: payroll/workshop/ | payroll/workshop/default/ | payroll/workshop/personnel/leave/chart?workshop=
    - متون UI:  مرخصی و کارکرد پرسنل  |  نمودار کامل  |  مشاهده جزییات  |  ثبت مرخصی یا غیبت جدید 
      - methods: downloadChartAsPng
      - متون UI:  دریافت PDF  |  دریافت نمودار 
  - **کامپوننت** `PayrollBigChart>ExpiredContractTable` (obj=1320, render=2819)
    - data: contracts, workshops
    - computed: workshopDisplay
    - methods: getContracts, success
    - watch: defaultWorkshop
    - فیلدها (labels):   کارگاه
    - v-model: main | workshop
    - API: payroll/workshop/ | payroll/workshop/default/ | payroll/expiredContract/?limit=
    - متون UI:  قرارداد های درحال  | انقضا |  مشاهده کامل  |  ثبت قرارداد جدید  |  شماره قرارداد  |  پرسنل  |  کارگاه  |  پایان قرارداد  |  مشاهده  |  جزییات قرارداد 
  - **کامپوننت** `PayrollBigChart>MonthPaymentChart` (obj=3701, render=1769)
    - data: months, workshop, workshops, payrollChartData
    - computed: titleSize
    - methods: getChartData, success, workshopDisplay, updateChart, getData
    - watch: defaultWorkshop
    - فیلدها (labels):   کارگاه
    - v-model: main | workshop
    - API: payroll/workshop/ | payroll/workshop/default/ | payroll/payrollChartApi/
    - متون UI:  حقوق و دستمزد  |  نمودار کامل  |  مشاهده جزییات  |  ثبت لیست حقوق جدید 
      - methods: downloadChartAsPng
      - متون UI:  دریافت PDF  |  دریافت نمودار 


### PersonnelPaymentList — `personnelPaymentList`

- **کامپوننت** `PersonnelPaymentList` (obj=2335, render=1126)
  - data: url, workshops, filters, filter_workshops, personnel, filter_personnel
  - computed: headers
  - methods: to, getWorkshops, success, getPersonnel, success, setDefaultWorkshops, success, setFilterWithWorkshop, setFilterWithPersonnel
  - فیلدها (labels): کارگاه | پرسنل
  - v-model: filter_workshops | filter_personnel
  - API: payroll/companyWorkshop/ | payroll/companyPersonnel/ | payroll/workshop/default/
  - متون UI:  حقوق و پرداختی پرسنل 


### ListOfPaySummaryReport — `listOfPaySummaryReport`

- **کامپوننت** `ListOfPaySummaryReport` (obj=1752, render=873)
  - data: url, filters, workshops, filter_workshops
  - computed: headers
  - methods: setFilterWithWorkshop, to, getWorkshops, success, setDefaultWorkshops, success
  - فیلدها (labels): کارگاه
  - v-model: filter_workshops
  - API: payroll/companyWorkshop/ | payroll/workshop/default/
  - متون UI:  گزارش خلاصه حقوق و دستمزد 


### ListOfPayDetailReport — `listOfPayDetailReport`

- **کامپوننت** `ListOfPayDetailReport` (obj=3049, render=874)
  - data: delete_dialog, delete_id, url, filters, workshops, filter_workshops
  - computed: headers
  - methods: to, getWorkshops, success, setDefaultWorkshops, success, setFilterWithWorkshop
  - فیلدها (labels): کارگاه
  - v-model: filter_workshops
  - API: payroll/companyWorkshop/ | payroll/workshop/default/
  - متون UI:  گزارش جزئیات حقوق و دستمزد 


### WorkshopPersonnelListOfPayItemsReport — `workshopPersonnelListOfPayItemsReport`

- **کامپوننت** `WorkshopPersonnelListOfPayItemsReport` (obj=3185, render=881)
  - data: delete_dialog, delete_id, url, filters, workshops, filter_workshops
  - computed: headers
  - methods: to, getWorkshops, success, setDefaultWorkshops, success, setFilterWithWorkshop
  - فیلدها (labels): کارگاه
  - v-model: filter_workshops
  - API: payroll/companyWorkshop/ | payroll/workshop/default/
  - متون UI:  گزارش تجمیعی جزئیات حقوق و دستمزد 
