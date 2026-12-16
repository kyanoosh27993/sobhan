# نقشه کامل مسیرها (Route Map)

> مجموع مسیرها: **275**  |  فرانت: `app.sobhan.cloud` (Vue 2 + Vuetify)  |  بک‌اند API: `api.app.sobhan.net` (REST)

هر مسیر شامل: مسیر URL و نام کامپوننت روتر (نام‌ها به انگلیسی، بر اساس همان نام‌گذاری سامانه اصلی برای قابلیت رجوع).

## احراز هویت و ورود (5 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/` | Login |
| `/register` | Register |
| `/forgetPassword` | ForgetPassword |
| `/support/guest` | GuestSupport |
| `/panel` | Panel |

## خانه و داشبورد (9 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/dashboardMizban` | dashboardMizban |
| `/panel/home` | Home |
| `/panel/accounting` | AccountingHome |
| `/panel/treasury` | TreasuryHome |
| `/panel/commerce` | CommerceHome |
| `/panel/warehouseHome` | WareHouseHome |
| `/panel/reportHome` | ReportHome |
| `/panel/payrollHome` | PayrollHome |
| `/panel/dashboard` | DashboardTabs |

## پنل کاربری و اشتراک (12 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/profile` | Profile |
| `/panel/package/upgrade` | UserUpgrade |
| `/panel/package` | UserPackage |
| `/panel/subscriptionFactorForm/:id` | SubscriptionFactorForm |
| `/panel/subscriptionFactorDetail/:id` | SubscriptionFactorDetail |
| `/panel/subscriptionFactorDetail/:id/official-invoice` | OfficialInvoiceInformation |
| `/panel/subscriptionFactorsList` | SubscriptionFactorsList |
| `/panel/userTurnover` | UserTurnover |
| `/panel/wallet` | Wallet |
| `/panel/transactionFailed` | TransactionFailed |
| `/panel/installments` | Installments |
| `/panel/i/:token` | InstallmentCompletion |

## مدیریت کسب‌وکار و کاربران (18 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/support` | SupportCenter |
| `/panel/support/new` | SupportNewTicket |
| `/panel/support/:number(\d+)` | SupportTicket |
| `/panel/notificationForm/:type` | NotificationForm |
| `/panel/notificationsList` | NotificationsList |
| `/panel/users/:id?` | Users |
| `/panel/userInvitations` | UserInvitations |
| `/panel/roles` | Roles |
| `/panel/cities` | Cities |
| `/panel/companies` | Companies |
| `/panel/financialYears` | FinancialYears |
| `/panel/defaultTexts/:usage` | DefaultTexts |
| `/panel/basicInformation` | BasicInformation |
| `/panel/createNewCompany` | CreateNewCompany |
| `/panel/initialize` | Initialize |
| `/panel/settingUps` | Wizard |
| `/panel/config/:module?` | ConfigForm |
| `/panel/store/config` | StoreConfig |

## حساب‌ها (کدینگ حسابداری) (6 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/accounts/tree` | AccountsTree |
| `/panel/accounts/:level/:accountType?` | Accounts |
| `/panel/floatAccountGroups/:is_cost_center?` | FloatAccountGroups |
| `/panel/floatAccounts/:isGroup/:is_cost_center?` | FloatAccounts |
| `/panel/defaultAccounts/:usage` | DefaultAccounts |
| `/panel/defaultAccountsWoocommerce` | defaultAccountsWoocommerce |

## کالا و خدمات (10 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/wares/tree` | WaresTree |
| `/panel/Services/tree` | ServicesTree |
| `/panel/wares/import` | ImportWares |
| `/panel/wares/:level` | Wares |
| `/panel/services/:level` | Services |
| `/panel/units` | Units |
| `/panel/salePriceTypes` | SalePriceTypes |
| `/panel/Services/units` | Units |
| `/panel/Services/salePriceTypes` | SalePriceTypes |
| `/panel/woocommerce-product-import` | WoocommerceProductImport |

## خزانه‌داری و تراکنش‌ها (6 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/transaction` | Transaction |
| `/panel/transaction/bankingOperations` | BankingOperations |
| `/panel/transaction/:type/:id?` | TransactionForm |
| `/panel/imprestSettlement/:id?` | ImprestSettlementForm |
| `/panel/imprest/ledger` | ImprestLedger |
| `/panel/imprest/balance` | ImprestBalance |

## چک‌ها (4 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/cheque` | Cheque |
| `/panel/cheque/:id/detail` | ChequeDetail |
| `/panel/cheque/form/:type/:isPaid/:id?` | ChequeForm |
| `/panel/chequebooks/:id?` | ChequebookForm |

## اسناد حسابداری (5 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/sanad` | Sanad |
| `/panel/sanad/form/:id?` | SanadForm |
| `/panel/exportVerifiers` | ExportVerifiers |
| `/panel/closing` | Closing |
| `/panel/opening-balance` | OpeningBalance |

## فاکتورها (5 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/factor` | Factor |
| `/panel/factor/form/:isPreFactor/:type/:id?` | FactorForm |
| `/panel/factor/expenses/:factorType` | FactorExpenses |
| `/panel/factor/aggregatedSanadForm/:type/:id?` | FactorsAggregatedSanadForm |
| `/report/lists/factors/aggregatedSanads/:type` | FactorsAggregatedSanadsList |

## عملیات انبار (5 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/warehouses` | Warehouses |
| `/panel/inventoryClerk` | InventoryClerk |
| `/panel/transfer/form/:id?` | TransferForm |
| `/panel/adjustment/form/:type/:id?` | AdjustmentForm |
| `/panel/warehouseHandling/form/:id?` | WarehouseHandlingForm |

## گزارش‌ها (39 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/report` | Reports |
| `/report/lists/transfers` | TransfersList |
| `/report/lists/sanads/:type?` | SanadsList |
| `/report/lists/sanadItems` | SanadItemsList |
| `/report/lists/factors/:type/:isPreFactor` | FactorsList |
| `/report/lists/transactions/:type` | TransactionsList |
| `/report/lists/imprestSettlements` | ImprestSettlementsList |
| `/report/lists/cheques/:type/:isPaid` | ChequesList |
| `/report/lists/adjustments/:type` | AdjustmentsList |
| `/report/lists/warehouseHandling` | WarehouseHandlingList |
| `/report/lists/salePrices` | SalePricesList |
| `/report/lists/Services/salePrices` | SalePricesList |
| `/report/accountsCoding` | AccountsCoding |
| `/report/balance/accounts` | AccountsBalanceReport |
| `/report/balance/review` | AccountReviewBalance |
| `/report/balance/floatAccountsByGroup/:is_cost_center?` | FloatAccountsBalanceReportByGroup |
| `/report/balance/floatAccounts/:is_cost_center?` | FloatAccountsBalanceReport |
| `/report/ledger/:level?` | LedgerReport |
| `/report/bill/:accountId?` | BillReport |
| `/report/inventory/ware/detailed` | DetailedWareInventoryReport |
| `/report/inventory/warehouse/detailed` | DetailedWarehouseInventoryReport |
| `/report/inventory/ware/all` | AllWaresInventoryReport |
| `/report/inventory/warehouse/all` | AllWarehousesInventoryReport |
| `/report/journal` | JournalReport |
| `/report/incomeStatement/:detailed?` | IncomeStatementReport |
| `/report/balanceSheet/:detailed?` | BalanceSheetReport |
| `/report/buySaleReport/:type` | BuySaleReport |
| `/report/distributionClaimsReport` | DistributionClaimsReport |
| `/report/inventoryProfitReport` | InventoryProfitReport |
| `/report/lastSanadList` | SanadListTabs |
| `/report/lastChequesList` | LastChequeTabs |
| `/report/lastFactorsList` | LastFactorTabs |
| `/report/personReport/:buyerOrSeller?` | personReport |
| `/report/contraryToNatureAccountsBalance` | ContraryToNatureAccountsBalance |
| `/report/buyChartReport` | BuyChartReport |
| `/report/saleChartReport` | SaleChartReport |
| `/report/wareProfit/:mode` | WareProfitReport |
| `/report/servicesProfit` | ServicesProfitReport |
| `/report/newBalanceSheet` | NewBalanceSheet |

## حقوق و دستمزد (133 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/dashtbashiCars` | DashtbashiCars |
| `/panel/dashtbashiDrivers` | DashtbashiDrivers |
| `/panel/drivings` | Drivings |
| `/panel/associations` | Associations |
| `/panel/revokeLadingBillNumber` | RevokeLadingBillNumber |
| `/panel/ladingBillSeries/:id?` | LadingBillSeries |
| `/panel/remittance/:id?` | Remittance |
| `/panel/Lading/:id?` | Lading |
| `/panel/oilCompanyLading/:id?` | OilCompanyLading |
| `/panel/otherDriverPayment/:id?` | OtherDriverPayment |
| `/panel/OtherDriverPaymentReport` | OtherDriverPaymentReport |
| `/panel/remittancesList` | RemittancesList |
| `/panel/ladingBillSeriesList` | LadingBillSeriesList |
| `/panel/ladingsList` | LadingsList |
| `/panel/OilCompanyLadingsList/:detailed?` | OilCompanyLadingsList |
| `/panel/ladingNumberReport` | LadingNumberReport |
| `/panel/ladingReportForContractor` | LadingsReportForContractor |
| `/panel/ladingReportForDriver` | LadingsReportForDriver |
| `/panel/transportationCommissionReport` | TransportationCommissionReport |
| `/panel/otherDriverPaymentsList` | OtherDriverPaymentsList |
| `/panel/visitors/:level` | Visitors |
| `/panel/commissionRanges` | CommissionRanges |
| `/panel/paths/:level` | Paths |
| `/panel/drivers` | Drivers |
| `/panel/cars` | Cars |
| `/panel/distribution/:id?` | DistributionForm |
| `/panel/distributionRemittance/:id` | DistributionRemittance |
| `/panel/lists/distributions` | DistributionsList |
| `/panel/tender` | Tender |
| `/panel/tender/:id` | TenderDetail |
| `/panel/contract` | Contract |
| `/panel/contract/:id` | ContractDetail |
| `/panel/contract/details/:id?` | ContractAllDetails |
| `/panel/statement` | Statement |
| `/panel/statement/:id` | StatementDetail |
| `/panel/supplement` | Supplement |
| `/panel/supplement/:id` | SupplementDetail |
| `/panel/tender/list` | TenderList |
| `/panel/contract/list` | ContractList |
| `/panel/statement/list` | StatementList |
| `/panel/supplement/list` | SupplementList |
| `/panel/workshop` | Workshop |
| `/panel/workshop/:id` | WorkshopDetail |
| `/panel/allWorkshopList` | AllWorkshopList |
| `/panel/setting` | WorkshopSetting |
| `/panel/setting/:id` | WorkshopSettingDetail |
| `/panel/personnel` | Personnel |
| `/panel/personnel/:id` | PersonnelDetail |
| `/panel/personnelList` | PersonnelList |
| `/panel/importPersonnel` | ImportPersonnel |
| `/panel/tax_row` | TaxRow |
| `/panel/tax_row/:id` | TaxRowDetail |
| `/panel/tax_row/list` | TaxRowList |
| `/panel/contractRow` | ContractRow |
| `/panel/contractRow/:id` | ContractRowDetail |
| `/panel/contractRowList` | ContractRowList |
| `/panel/personnelFamily` | PersonnelFamily |
| `/panel/personnelFamily/:id` | PersonnelFamilyDetail |
| `/panel/personnelFamilyList` | PersonnelFamilyList |
| `/panel/workshopContract` | WorkshopContract |
| `/panel/workshopContract/:id` | WorkshopContractDetail |
| `/panel/workshopContractList` | WorkshopContractList |
| `/panel/workshopPersonnel` | WorkshopPersonnel |
| `/panel/workshopPersonnel/:id` | WorkshopPersonnelDetail |
| `/panel/workshopPersonnelList` | WorkshopPersonnelList |
| `/panel/absence` | Absence |
| `/panel/absence/:id` | AbsenceDetail |
| `/panel/absence/list` | AbsenceList |
| `/panel/hrLetter` | HRLetter |
| `/panel/hrLetter/:id` | HRLetterDetail |
| `/panel/hrLetterList` | HRLetterList |
| `/panel/mission` | Mission |
| `/panel/mission/:id` | MissionDetail |
| `/panel/missionList` | MissionList |
| `/panel/payment` | Payment |
| `/panel/payment/:id` | PaymentDetail |
| `/panel/ListOfPay` | PaymentList |
| `/panel/listOfPayItem` | ListOfPayItem |
| `/panel/listOfPayItem/:id` | ListOfPayDetail |
| `/panel/info/workshop` | WorkshopInfo |
| `/panel/loan` | Loan |
| `/panel/loan/:id` | LoanDetail |
| `/panel/loanList` | LoanList |
| `/panel/deduction` | Deduction |
| `/panel/deduction/:id` | DeductionDetail |
| `/panel/deductionList` | DeductionList |
| `/panel/listOfPayItemForm` | ListOfPayItemForm |
| `/panel/listOfPayItemForm/:id` | ListOfPayItemForm |
| `/panel/Payslip` | Payslip |
| `/panel/Payslip/:id` | PayslipDetail |
| `/panel/pay` | payForm |
| `/panel/pay/:id` | pay |
| `/panel/adjustment` | Adjustment |
| `/panel/adjustment/:id` | AdjustmentDetail |
| `/panel/adjustmentList` | AdjustmentList |
| `/panel/ContractRowAdjustment` | ContractRowAdjustment |
| `/panel/HRTemplate` | HRTemplate |
| `/panel/HRTemplate/:id` | HRTemplateDetail |
| `/panel/payList/edit` | PayListEdit |
| `/panel/deductionTemplate` | DeductionTemplate |
| `/panel/deductionTemplate` | DeductionTemplate |
| `/panel/deductionTemplate/:id` | DeductionTemplateDetail |
| `/panel/deductionTemplateList` | DeductionTemplateList |
| `/panel/payList` | PayList |
| `/panel/absenceReport` | AbsenceReport |
| `/panel/saveLeavesReport` | SaveLeavesReport |
| `/panel/bonusReport` | BonusReport |
| `/panel/severancePayReport` | SeverancePayReport |
| `/panel/personnelReport` | PersonnelReport |
| `/panel/minDayPayment` | MinDayPayment |
| `/panel/personnelInfoList` | PersonnelInfoList |
| `/panel/addPersonnelData` | AddPersonnelData |
| `/panel/listOfPaySummaryReport` | ListOfPaySummaryReport |
| `/panel/personnelPaymentList` | PersonnelPaymentList |
| `/panel/personnelChildBenefitIncluded` | PersonnelChildBenefitIncluded |
| `/panel/expiredContractReport` | ExpiredContractTable |
| `/panel/personnelSanavatIncluded` | PersonnelSanavatIncluded |
| `/panel/personnelPaymentChart` | PersonPaymentBigChart |
| `/panel/payrollBigChart` | PayrollBigChart |
| `/panel/personnelOverallLeavesReport` | PersonnelOverallLeavesReport |
| `/panel/leaveOrAbsenceChart` | LeaveOrAbsenceChart |
| `/panel/personnelOverTimeReport` | PersonnelOverTimeReport |
| `/panel/personnelOverTimeReport` | PersonnelOverTimeReport |
| `/panel/overtimeChart` | OvertimeChart |
| `/panel/personnelOvertimeReportForm` | PersonnelOvertimeReportForm |
| `/panel/realWorkTimeChart` | PersonnelRealWorkTimeChart |
| `/panel/personnelRealWorkTimeReport` | PersonnelRealWorkTimeReport |
| `/panel/listOfPayDetailReport` | ListOfPayDetailReport |
| `/panel/personnelOperation` | PersonnelOperationTabs |
| `/panel/payrollReportTabs` | PayrollReportTabs |
| `/panel/leaveRemainChart` | LeaveRemainChart |
| `/panel/workshopPersonnelListOfPayItemsReport` | WorkshopPersonnelListOfPayItemsReport |
| `/panel/reservationsList` | reservationsList |

## سامانه مودیان (4 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/moadian/config` | MoadianConfig |
| `/panel/moadian/factors` | MoadianFactorsList |
| `/panel/moadian/submit` | MoadianSubmitFactors |
| `/panel/moadian/factorDetail/:id` | MoadianFactorDetail |

## افزونه‌ها (هتل، حمل‌ونقل، مناقصه...) (6 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/distributors` | Distributors |
| `/panel/checkIn/:id?` | checkIn |
| `/panel/checkOut/:id?` | checkOut |
| `/panel/rooms` | rooms |
| `/panel/guests` | guests |
| `/panel/reservation` | reservation |

## سایر (8 مسیر)

| مسیر | نام کامپوننت |
|---|---|
| `/panel/options` | Options |
| `/panel/workshopSetting` | Setting |
| `/panel/workshopSetting/:id` | SettingDetail |
| `/panel/HRTemplateList` | TemplateList |
| `/panel/reportList` | ReportList |
| `/panel/reportList/:id` | ReportListDetail |
| `/panel/endOfSessionBenefitTabs` | EndOfSessionBenefitTabs |
| `/panel/myEextensions` | — |
