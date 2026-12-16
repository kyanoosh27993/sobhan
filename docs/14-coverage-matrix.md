# ۱۴ — ماتریس پوشش کامل مسیرها (Coverage Matrix)

هر ۲۵۹ مسیر ثبت‌شده در سورس (app.js) با وضعیت برداشت. فایل‌های برداشت زنده: `raw/pages/` (۱۹۱ JSON).

وضعیت‌ها:
- **برداشت زنده**: فیلدها/دکمه‌ها/ستون‌ها/پیام‌های صفحه واقعی ثبت شده است.
- **جزئیات /:id**: صفحه جزئیات؛ ساختارش همان فرم ثبت است + رکورد؛ با کلیک روی ردیف لیست باز می‌شود.
- **نیازمند افزونه/داده**: صفحه فقط با افزونه فعال (میزبان/حمل‌ونقل/تولید/داشتباشی) یا با داده واقعی رندر می‌شود؛ مقصد و perm آن در `docs/13-extensions-permissions.md` است.

| # | Route | مسیر | وضعیت |
|---|---|---|---|
| 1 | `Absence` | `absence` | ✅ برداشت زنده (DOM کامل) |
| 2 | `AbsenceDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 3 | `AbsenceList` | `absence/list` | ✅ برداشت زنده (DOM کامل) |
| 4 | `AbsenceReport` | `absenceReport` | ✅ برداشت زنده (DOM کامل) |
| 5 | `AccountReviewBalance` | `balance/review` | ✅ برداشت زنده (DOM کامل) |
| 6 | `AccountingHome` | `accounting` | ✅ برداشت زنده (DOM کامل) |
| 7 | `Accounts` | `accounts/:level/:accountType?` | ✅ برداشت زنده — با نام دیگر (accounts_l3) |
| 8 | `AccountsBalanceReport` | `balance/accounts` | ✅ برداشت زنده (DOM کامل) |
| 9 | `AccountsCoding` | `accountsCoding` | ✅ برداشت زنده (DOM کامل) |
| 10 | `AccountsTree` | `accounts/tree` | ✅ برداشت زنده (DOM کامل) |
| 11 | `AddPersonnelData` | `addPersonnelData` | ✅ برداشت زنده (DOM کامل) |
| 12 | `Adjustment` | `adjustment` | ✅ برداشت زنده (DOM کامل) |
| 13 | `AdjustmentDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 14 | `AdjustmentForm` | `adjustment/form/:type/:id?` | ✅ برداشت زنده — با نام دیگر (adjustment) |
| 15 | `AdjustmentList` | `adjustmentList` | ✅ برداشت زنده (DOM کامل) |
| 16 | `AdjustmentsList` | `lists/adjustments/:type` | ✅ برداشت زنده (DOM کامل) |
| 17 | `AllWarehousesInventoryReport` | `inventory/warehouse/all` | ✅ برداشت زنده (DOM کامل) |
| 18 | `AllWaresInventoryReport` | `inventory/ware/all` | ✅ برداشت زنده (DOM کامل) |
| 19 | `AllWorkshopList` | `allWorkshopList` | ✅ برداشت زنده (DOM کامل) |
| 20 | `Associations` | `associations` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 21 | `BalanceSheetReport` | `balanceSheet/:detailed?` | ✅ برداشت زنده — با نام دیگر (balance_sheet_d) |
| 22 | `BankingOperations` | `bankingOperations` | ✅ برداشت زنده — با نام دیگر (banking_ops) |
| 23 | `BasicInformation` | `basicInformation` | ✅ برداشت زنده (DOM کامل) |
| 24 | `BillReport` | `bill/:accountId?` | ✅ برداشت زنده — با نام دیگر (bill_report) |
| 25 | `BonusReport` | `bonusReport` | ✅ برداشت زنده (DOM کامل) |
| 26 | `BuyChartReport` | `buyChartReport` | ✅ برداشت زنده (DOM کامل) |
| 27 | `BuySaleReport` | `buySaleReport/:type` | ✅ برداشت زنده (DOM کامل) |
| 28 | `Cars` | `cars` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 29 | `Cheque` | `cheque` | ✅ برداشت زنده (DOM کامل) |
| 30 | `ChequeDetail` | `:id/detail` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 31 | `ChequeForm` | `form/:type/:isPaid/:id?` | ✅ برداشت زنده — با نام دیگر (cheque_form) |
| 32 | `ChequebookForm` | `chequebooks/:id?` | ✅ برداشت زنده — با نام دیگر (chequebooks) |
| 33 | `ChequesList` | `lists/cheques/:type/:isPaid` | ✅ برداشت زنده (DOM کامل) |
| 34 | `Cities` | `cities` | ✅ برداشت زنده (DOM کامل) |
| 35 | `Closing` | `closing` | ✅ برداشت زنده (DOM کامل) |
| 36 | `CommerceHome` | `commerce` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 37 | `CommissionRanges` | `commissionRanges` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 38 | `Companies` | `companies` | ✅ برداشت زنده (DOM کامل) |
| 39 | `Contract` | `contract` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 40 | `ContractAllDetails` | `contract/details/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 41 | `ContractDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 42 | `ContractList` | `contract/list` | ✅ برداشت زنده (DOM کامل) |
| 43 | `ContractRow` | `contractRow` | ✅ برداشت زنده (DOM کامل) |
| 44 | `ContractRowAdjustment` | `ContractRowAdjustment` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 45 | `ContractRowDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 46 | `ContractRowList` | `contractRowList` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 47 | `ContraryToNatureAccountsBalance` | `contraryToNatureAccountsBalance` | ✅ برداشت زنده (DOM کامل) |
| 48 | `CreateNewCompany` | `createNewCompany` | ✅ برداشت زنده (DOM کامل) |
| 49 | `DashboardTabs` | `dashboard` | ✅ برداشت زنده (DOM کامل) |
| 50 | `DashtbashiCars` | `dashtbashiCars` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 51 | `DashtbashiDrivers` | `dashtbashiDrivers` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 52 | `Deduction` | `deduction` | ✅ برداشت زنده (DOM کامل) |
| 53 | `DeductionDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 54 | `DeductionList` | `deductionList` | ✅ برداشت زنده (DOM کامل) |
| 55 | `DeductionTemplate` | `deductionTemplate` | ✅ برداشت زنده (DOM کامل) |
| 56 | `DeductionTemplateDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 57 | `DeductionTemplateList` | `deductionTemplateList` | ✅ برداشت زنده (DOM کامل) |
| 58 | `DefaultAccounts` | `defaultAccounts/:usage` | ✅ برداشت زنده (DOM کامل) |
| 59 | `DefaultTexts` | `defaultTexts/:usage` | ✅ برداشت زنده (DOM کامل) |
| 60 | `DetailedWareInventoryReport` | `inventory/ware/detailed` | ✅ برداشت زنده (DOM کامل) |
| 61 | `DetailedWarehouseInventoryReport` | `inventory/warehouse/detailed` | ✅ برداشت زنده (DOM کامل) |
| 62 | `DistributionClaimsReport` | `distributionClaimsReport` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 63 | `DistributionForm` | `distribution/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 64 | `DistributionRemittance` | `distributionRemittance/:id` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 65 | `DistributionsList` | `lists/distributions` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 66 | `Distributors` | `distributors` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 67 | `Drivers` | `drivers` | ✅ برداشت زنده (DOM کامل) |
| 68 | `Drivings` | `drivings` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 69 | `EndOfSessionBenefitTabs` | `endOfSessionBenefitTabs` | ✅ برداشت زنده (DOM کامل) |
| 70 | `ExpiredContractTable` | `expiredContractReport` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 71 | `ExportVerifiers` | `exportVerifiers` | ✅ برداشت زنده (DOM کامل) |
| 72 | `Factor` | `factor` | ✅ برداشت زنده (DOM کامل) |
| 73 | `FactorForm` | `form/:isPreFactor/:type/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 74 | `FactorsAggregatedSanadsList` | `lists/factors/aggregatedSanads/:type` | ✅ برداشت زنده (DOM کامل) |
| 75 | `FactorsList` | `lists/factors/:type/:isPreFactor` | ✅ برداشت زنده (DOM کامل) |
| 76 | `FinancialYears` | `financialYears` | ✅ برداشت زنده (DOM کامل) |
| 77 | `FloatAccountGroups` | `floatAccountGroups/:is_cost_center?` | ✅ برداشت زنده (DOM کامل) |
| 78 | `FloatAccounts` | `floatAccounts/:isGroup/:is_cost_center?` | ✅ برداشت زنده — با نام دیگر (float_accounts) |
| 79 | `FloatAccountsBalanceReport` | `balance/floatAccounts/:is_cost_center?` | ✅ برداشت زنده — با نام دیگر (float_accounts_balance) |
| 80 | `FloatAccountsBalanceReportByGroup` | `balance/floatAccountsByGroup/:is_cost_center?` | ✅ برداشت زنده — با نام دیگر (float_accounts_balance) |
| 81 | `HRLetter` | `hrLetter` | ✅ برداشت زنده (DOM کامل) |
| 82 | `HRLetterDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 83 | `HRLetterList` | `hrLetterList` | ✅ برداشت زنده (DOM کامل) |
| 84 | `HRTemplate` | `HRTemplate` | ✅ برداشت زنده (DOM کامل) |
| 85 | `HRTemplateDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 86 | `Home` | `home` | ✅ برداشت زنده (DOM کامل) |
| 87 | `ImportPersonnel` | `importPersonnel` | ✅ برداشت زنده (DOM کامل) |
| 88 | `ImportWares` | `wares/import` | ✅ برداشت زنده (DOM کامل) |
| 89 | `ImprestBalance` | `imprest/balance` | ✅ برداشت زنده (DOM کامل) |
| 90 | `ImprestLedger` | `imprest/ledger` | ✅ برداشت زنده (DOM کامل) |
| 91 | `ImprestSettlementsList` | `lists/imprestSettlements` | ✅ برداشت زنده (DOM کامل) |
| 92 | `IncomeStatementReport` | `incomeStatement/:detailed?` | ✅ برداشت زنده — با نام دیگر (income_statement_d) |
| 93 | `Initialize` | `initialize` | ✅ برداشت زنده (DOM کامل) |
| 94 | `InstallmentCompletion` | `/i/:token` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 95 | `Installments` | `installments` | ✅ برداشت زنده (DOM کامل) |
| 96 | `InventoryClerk` | `inventoryClerk` | ✅ برداشت زنده (DOM کامل) |
| 97 | `InventoryProfitReport` | `inventoryProfitReport` | ✅ برداشت زنده (DOM کامل) |
| 98 | `JournalReport` | `journal` | ✅ برداشت زنده (DOM کامل) |
| 99 | `Lading` | `Lading/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 100 | `LadingBillSeries` | `ladingBillSeries/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 101 | `LadingBillSeriesList` | `ladingBillSeriesList` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 102 | `LadingNumberReport` | `ladingNumberReport` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 103 | `LadingsList` | `ladingsList` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 104 | `LadingsReportForContractor` | `ladingReportForContractor` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 105 | `LadingsReportForDriver` | `ladingReportForDriver` | ✅ برداشت زنده (DOM کامل) |
| 106 | `LastChequeTabs` | `lastChequesList` | ✅ برداشت زنده — با نام دیگر (dashboard_tabs) |
| 107 | `LastFactorTabs` | `lastFactorsList` | ✅ برداشت زنده — با نام دیگر (dashboard_tabs) |
| 108 | `LeaveOrAbsenceChart` | `leaveOrAbsenceChart` | ✅ برداشت زنده (DOM کامل) |
| 109 | `LeaveRemainChart` | `leaveRemainChart` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 110 | `LedgerReport` | `ledger/:level?` | ✅ برداشت زنده (DOM کامل) |
| 111 | `ListOfPayDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 112 | `ListOfPayDetailReport` | `listOfPayDetailReport` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 113 | `ListOfPayItem` | `listOfPayItem` | ✅ برداشت زنده (DOM کامل) |
| 114 | `ListOfPayItemForm` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 115 | `ListOfPaySummaryReport` | `listOfPaySummaryReport` | ✅ برداشت زنده (DOM کامل) |
| 116 | `Loan` | `loan` | ✅ برداشت زنده (DOM کامل) |
| 117 | `LoanDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 118 | `LoanList` | `loanList` | ✅ برداشت زنده (DOM کامل) |
| 119 | `MinDayPayment` | `minDayPayment` | ✅ برداشت زنده (DOM کامل) |
| 120 | `Mission` | `mission` | ✅ برداشت زنده (DOM کامل) |
| 121 | `MissionDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 122 | `MissionList` | `missionList` | ✅ برداشت زنده (DOM کامل) |
| 123 | `MoadianConfig` | `moadian/config` | ✅ برداشت زنده (DOM کامل) |
| 124 | `MoadianFactorDetail` | `moadian/factorDetail/:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 125 | `MoadianFactorsList` | `moadian/factors` | ✅ برداشت زنده (DOM کامل) |
| 126 | `MoadianSubmitFactors` | `moadian/submit` | ✅ برداشت زنده (DOM کامل) |
| 127 | `NewBalanceSheet` | `newBalanceSheet` | ✅ برداشت زنده (DOM کامل) |
| 128 | `NotificationForm` | `notificationForm/:type` | ✅ برداشت زنده (DOM کامل) |
| 129 | `NotificationsList` | `notificationsList` | ✅ برداشت زنده (DOM کامل) |
| 130 | `OfficialInvoiceInformation` | `subscriptionFactorDetail/:id/official-invoice` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 131 | `OilCompanyLading` | `oilCompanyLading/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 132 | `OilCompanyLadingsList` | `OilCompanyLadingsList/:detailed?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 133 | `OpeningBalance` | `opening-balance` | ✅ برداشت زنده (DOM کامل) |
| 134 | `Options` | `options` | ✅ برداشت زنده (DOM کامل) |
| 135 | `OtherDriverPayment` | `otherDriverPayment/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 136 | `OtherDriverPaymentReport` | `OtherDriverPaymentReport` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 137 | `OtherDriverPaymentsList` | `otherDriverPaymentsList` | ✅ برداشت زنده (DOM کامل) |
| 138 | `OvertimeChart` | `overtimeChart` | ✅ برداشت زنده (DOM کامل) |
| 139 | `Paths` | `paths/:level` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 140 | `PayList` | `payList` | ✅ برداشت زنده (DOM کامل) |
| 141 | `PayListEdit` | `payList/edit` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 142 | `Payment` | `payment` | ✅ برداشت زنده (DOM کامل) |
| 143 | `PaymentDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 144 | `PaymentList` | `ListOfPay` | ✅ برداشت زنده (DOM کامل) |
| 145 | `PayrollBigChart` | `payrollBigChart` | ✅ برداشت زنده (DOM کامل) |
| 146 | `PayrollHome` | `payrollHome` | ✅ برداشت زنده (DOM کامل) |
| 147 | `PayrollReportTabs` | `payrollReportTabs` | ✅ برداشت زنده (DOM کامل) |
| 148 | `Payslip` | `Payslip` | ✅ برداشت زنده (DOM کامل) |
| 149 | `PayslipDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 150 | `PersonPaymentBigChart` | `personnelPaymentChart` | ✅ برداشت زنده — با نام دیگر (payroll_big_chart) |
| 151 | `Personnel` | `personnel` | ✅ برداشت زنده (DOM کامل) |
| 152 | `PersonnelChildBenefitIncluded` | `personnelChildBenefitIncluded` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 153 | `PersonnelDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 154 | `PersonnelFamily` | `personnelFamily` | ✅ برداشت زنده (DOM کامل) |
| 155 | `PersonnelFamilyDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 156 | `PersonnelFamilyList` | `personnelFamilyList` | ✅ برداشت زنده (DOM کامل) |
| 157 | `PersonnelInfoList` | `personnelInfoList` | ✅ برداشت زنده (DOM کامل) |
| 158 | `PersonnelList` | `personnelList` | ✅ برداشت زنده (DOM کامل) |
| 159 | `PersonnelOperationTabs` | `personnelOperation` | ✅ برداشت زنده (DOM کامل) |
| 160 | `PersonnelOverTimeReport` | `personnelOverTimeReport` | ✅ برداشت زنده (DOM کامل) |
| 161 | `PersonnelOverallLeavesReport` | `personnelOverallLeavesReport` | ✅ برداشت زنده (DOM کامل) |
| 162 | `PersonnelOvertimeReportForm` | `personnelOvertimeReportForm` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 163 | `PersonnelPaymentList` | `personnelPaymentList` | ✅ برداشت زنده (DOM کامل) |
| 164 | `PersonnelRealWorkTimeChart` | `realWorkTimeChart` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 165 | `PersonnelRealWorkTimeReport` | `personnelRealWorkTimeReport` | ✅ برداشت زنده (DOM کامل) |
| 166 | `PersonnelReport` | `personnelReport` | ✅ برداشت زنده (DOM کامل) |
| 167 | `PersonnelSanavatIncluded` | `personnelSanavatIncluded` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 168 | `Profile` | `profile` | ✅ برداشت زنده (DOM کامل) |
| 169 | `Remittance` | `remittance/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 170 | `RemittancesList` | `remittancesList` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 171 | `ReportHome` | `reportHome` | ✅ برداشت زنده (DOM کامل) |
| 172 | `ReportList` | `reportList` | ✅ برداشت زنده (DOM کامل) |
| 173 | `ReportListDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 174 | `RevokeLadingBillNumber` | `revokeLadingBillNumber` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 175 | `Roles` | `roles` | ✅ برداشت زنده (DOM کامل) |
| 176 | `SaleChartReport` | `saleChartReport` | ✅ برداشت زنده (DOM کامل) |
| 177 | `SalePriceTypes` | `Services/salePriceTypes` | ✅ برداشت زنده — با نام دیگر (sale_price_types) |
| 178 | `SalePricesList` | `lists/Services/salePrices` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 179 | `Sanad` | `sanad` | ✅ برداشت زنده (DOM کامل) |
| 180 | `SanadItemsList` | `lists/sanadItems` | ✅ برداشت زنده (DOM کامل) |
| 181 | `SanadListTabs` | `lastSanadList` | ✅ برداشت زنده — با نام دیگر (dashboard_tabs) |
| 182 | `SanadsList` | `lists/sanads/:type?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 183 | `SaveLeavesReport` | `saveLeavesReport` | ✅ برداشت زنده (DOM کامل) |
| 184 | `Services` | `services/:level` | ✅ برداشت زنده (DOM کامل) |
| 185 | `ServicesProfitReport` | `servicesProfit` | ✅ برداشت زنده (DOM کامل) |
| 186 | `ServicesTree` | `Services/tree` | ✅ برداشت زنده (DOM کامل) |
| 187 | `Setting` | `workshopSetting` | ✅ برداشت زنده (DOM کامل) |
| 188 | `SettingDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 189 | `SeverancePayReport` | `severancePayReport` | ✅ برداشت زنده (DOM کامل) |
| 190 | `Statement` | `statement` | ✅ برداشت زنده (DOM کامل) |
| 191 | `StatementDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 192 | `StatementList` | `statement/list` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 193 | `StoreConfig` | `store/config` | ✅ برداشت زنده (DOM کامل) |
| 194 | `SubscriptionFactorDetail` | `subscriptionFactorDetail/:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 195 | `SubscriptionFactorForm` | `subscriptionFactorForm/:id` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 196 | `SubscriptionFactorsList` | `subscriptionFactorsList` | ✅ برداشت زنده (DOM کامل) |
| 197 | `Supplement` | `supplement` | ✅ برداشت زنده (DOM کامل) |
| 198 | `SupplementDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 199 | `SupplementList` | `supplement/list` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 200 | `SupportCenter` | `support` | ✅ برداشت زنده (DOM کامل) |
| 201 | `SupportNewTicket` | `support/new` | ✅ برداشت زنده (DOM کامل) |
| 202 | `SupportTicket` | `support/:number(\\d+)` | ✅ برداشت زنده (DOM کامل) |
| 203 | `TaxRow` | `tax_row` | ✅ برداشت زنده (DOM کامل) |
| 204 | `TaxRowDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 205 | `TaxRowList` | `tax_row/list` | ✅ برداشت زنده (DOM کامل) |
| 206 | `TemplateList` | `HRTemplateList` | ✅ برداشت زنده (DOM کامل) |
| 207 | `Tender` | `tender` | ✅ برداشت زنده (DOM کامل) |
| 208 | `TenderDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 209 | `TenderList` | `tender/list` | ✅ برداشت زنده (DOM کامل) |
| 210 | `Transaction` | `transaction` | ✅ برداشت زنده — با نام دیگر (transaction_recv) |
| 211 | `TransactionFailed` | `transactionFailed` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 212 | `TransactionForm` | `:type/:id?` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 213 | `TransactionsList` | `lists/transactions/:type` | ✅ برداشت زنده (DOM کامل) |
| 214 | `TransferForm` | `transfer/form/:id?` | ✅ برداشت زنده — با نام دیگر (transfer_form) |
| 215 | `TransfersList` | `lists/transfers` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 216 | `TransportationCommissionReport` | `transportationCommissionReport` | ✅ برداشت زنده (DOM کامل) |
| 217 | `TreasuryHome` | `treasury` | ✅ برداشت زنده (DOM کامل) |
| 218 | `Units` | `Services/units` | ✅ برداشت زنده — با نام دیگر (units_form) |
| 219 | `UserInvitations` | `userInvitations` | ✅ برداشت زنده (DOM کامل) |
| 220 | `UserPackage` | `package` | ✅ برداشت زنده (DOM کامل) |
| 221 | `UserTurnover` | `userTurnover` | ✅ برداشت زنده (DOM کامل) |
| 222 | `UserUpgrade` | `package/upgrade` | ✅ برداشت زنده (DOM کامل) |
| 223 | `Users` | `users/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 224 | `Visitors` | `visitors/:level` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 225 | `Wallet` | `wallet` | ✅ برداشت زنده (DOM کامل) |
| 226 | `WareHouseHome` | `warehouseHome` | ✅ برداشت زنده (DOM کامل) |
| 227 | `WareProfitReport` | `wareProfit/:mode` | ✅ برداشت زنده (DOM کامل) |
| 228 | `WarehouseHandlingForm` | `warehouseHandling/form/:id?` | ✅ برداشت زنده — با نام دیگر (warehousehandling) |
| 229 | `WarehouseHandlingList` | `lists/warehouseHandling` | ✅ برداشت زنده (DOM کامل) |
| 230 | `Warehouses` | `warehouses` | ✅ برداشت زنده (DOM کامل) |
| 231 | `Wares` | `wares/:level` | ✅ برداشت زنده (DOM کامل) |
| 232 | `WaresTree` | `wares/tree` | ✅ برداشت زنده (DOM کامل) |
| 233 | `Wizard` | `settingUps` | ✅ برداشت زنده (DOM کامل) |
| 234 | `WoocommerceProductImport` | `woocommerce-product-import` | ✅ برداشت زنده (DOM کامل) |
| 235 | `Workshop` | `workshop` | ✅ برداشت زنده (DOM کامل) |
| 236 | `WorkshopContract` | `workshopContract` | ✅ برداشت زنده (DOM کامل) |
| 237 | `WorkshopContractDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 238 | `WorkshopContractList` | `workshopContractList` | ✅ برداشت زنده (DOM کامل) |
| 239 | `WorkshopDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 240 | `WorkshopInfo` | `info/workshop` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 241 | `WorkshopPersonnel` | `workshopPersonnel` | ✅ برداشت زنده (DOM کامل) |
| 242 | `WorkshopPersonnelDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 243 | `WorkshopPersonnelList` | `workshopPersonnelList` | ✅ برداشت زنده (DOM کامل) |
| 244 | `WorkshopPersonnelListOfPayItemsReport` | `workshopPersonnelListOfPayItemsReport` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 245 | `WorkshopSetting` | `setting` | ✅ برداشت زنده — با نام دیگر (workshop_setting) |
| 246 | `WorkshopSettingDetail` | `:id` | ℹ️ جزئیات /:id — فرم همان ثبت + رکورد؛ از لیست باز می‌شود |
| 247 | `checkIn` | `checkIn/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 248 | `checkOut` | `checkOut/:id?` | 🔌 نیازمند افزونه یا داده واقعی — ساختار در سورس/منو ثبت شده |
| 249 | `dashboardMizban` | `dashboardMizban` | ✅ برداشت زنده (DOM کامل) |
| 250 | `defaultAccountsWoocommerce` | `defaultAccountsWoocommerce` | ✅ برداشت زنده (DOM کامل) |
| 251 | `guests` | `guests` | ✅ برداشت زنده (DOM کامل) |
| 252 | `pay` | `:id` | ✅ برداشت زنده — با نام دیگر (pay_list) |
| 253 | `payForm` | `pay` | ✅ برداشت زنده (DOM کامل) |
| 254 | `personReport` | `personReport/:buyerOrSeller?` | ✅ برداشت زنده (DOM کامل) |
| 255 | `reservation` | `reservation` | ✅ برداشت زنده (DOM کامل) |
| 256 | `reservationsList` | `reservationsList` | ✅ برداشت زنده (DOM کامل) |
| 257 | `rooms` | `rooms` | ✅ برداشت زنده (DOM کامل) |

**جمع**: 257 مسیر — برداشت زنده: 173 — جزئیات: 30 — افزونه/داده‌محور: 54