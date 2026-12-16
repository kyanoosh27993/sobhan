# 28. داده‌های زنده API (حساب قدرتمند FOUR — اسفند ۱۴۰۴)

این فایل خلاصه‌ی ساختار پاسخ‌های واقعی API است (بودی کامل در `raw/live_api_payloads/payloads.json`).

## 28.1 ساختار پاسخ‌ها

- `accounts/accounts` → **200**, list[496] — فیلدهای آیتم: id, title, floatAccountGroup, costCenterGroup, type, created_by, name, code, level, person_type, buyer_or_seller, parent, account_type, defaultSalePriceType, path, floatAccount1Groups, floatAccount2Groups, floatAccount3Groups, floatAccount4Groups, show_in_receive_transaction, show_in_payment_transaction, created_at
- `accounts/defaultAccounts` → **200**, list[109] — فیلدهای آیتم: id, created_by, account, floatAccount1, floatAccount2, floatAccount3, floatAccount4, name, usage, warehouse_system, account_level, codename, created_at, updated_at, is_auto_created, explanation, is_editable, financial_year, baseDefaultAccount
- `accounts/floatAccountGroups` → **200**, list[0] — فیلدهای آیتم: 
- `accounts/floatAccounts` → **200**, list[0] — فیلدهای آیتم: 
- `cheques/cheques/meta` → **200**, dict — کلیدها: types, guarantee_types, owner_types, statuses, tree
- `companies/companyUsers/` → **200**, list[1] — فیلدهای آیتم: id, created_by, user, created_at, updated_at, is_auto_created, is_active, nickname, is_visitor, company, active_financial_year, financialYears, roles
- `companies/financialYears/` → **200**, list[1] — فیلدهای آیتم: id, created_by, is_closed, operations, created_at, updated_at, is_auto_created, name, start, end, warehouse_system, explanation, are_factors_sorted, company, openingSanad, fpiClosingSanad, endOfPeriodClosingSanad, buyAccountClosingSanad, backFromBuyAndDiscountsClosingSanad, temporaryClosingSanad, currentEarningsClosingSanad, permanentsClosingSanad
- `companies/list` → **200**, list[1] — فیلدهای آیتم: id, created_by, logo, current_extensions, remaining_sanads, superuser_name, stocktaking_gift, created_at, updated_at, is_auto_created, name, address1, address2, country, sabt_number, phone1, phone2, fax, email, website, postal_code, eghtesadi_code, shenase, explanation, ceo_name
- `home/options` → **200**, list[3] — فیلدهای آیتم: id, created_by, created_at, updated_at, is_auto_created, name, codename, usage, value
- `home/time` → **200**, dict — کلیدها: time
- `installments/access/` → **200**, dict — کلیدها: access_level, restricting_contract_id, payment_url, overdue_amount, overdue_count, nearest_due
- `installments/contracts/` → **200**, list[0] — فیلدهای آیتم: 
- `installments/requests/` → **200**, list[0] — فیلدهای آیتم: 
- `moadian/keysan/config/` → **200**, dict — کلیدها: 
- `payroll/paylist/simple/undefined/` → **404**, str
- `reports/exportVerifiers/` → **200**, list[0] — فیلدهای آیتم: 
- `reports/inventory/warehouse/all?level=3&status=all&limit=1000000&offset=0` → **200**, dict — کلیدها: count, next, previous, results
- `reports/lists/factors?limit=15&offset=0&search=&type=sale&is_pre_factor=false&is_defined=true&is_moadian_back_factor=false` → **200**, dict — کلیدها: count, next, previous, results
- `store/woocommerce-products?limit=15&offset=0&search=` → **400**, list[1] — فیلدهای آیتم: field, messages
- `subscriptions/campaign/current/` → **200**, dict — کلیدها: active, installment_summary, max_discount_by_cycle, id, ends_at, show_countdown, banner, hero, home_slide, popup, server_now
- `transactions/bankingOperations/` → **200**, list[7] — فیلدهای آیتم: id, created_by, created_at, updated_at, is_auto_created, name, explanation, is_system_predefined, company
- `users/currentUser/` → **200**, dict — کلیدها: id, created_by, active_company, active_financial_year, roles, financialYears, companies, name, has_two_factor_authentication, unread_notifications_count, pop_up_notifications, profile_picture, wallet, set_up, did_survey, survey_stage2_due, has_password, unread_support_count, last_login, is_superuser, email, is_staff, is_active, date_joined, created_at
- `users/permissions/list` → **200**, list[1135] — فیلدهای آیتم: id, created_by, contentType, name, codename
- `users/roles/list` → **200**, list[3] — فیلدهای آیتم: id, created_by, permissions, created_at, updated_at, is_auto_created, name, company
- `wares/inventory_clerk/` → **200**, list[0] — فیلدهای آیتم: 
- `wares/units` → **200**, list[93] — فیلدهای آیتم: id, created_by, created_at, updated_at, is_auto_created, name, code, explanation
- `wares/warehouses` → **200**, list[1] — فیلدهای آیتم: id, created_by, title, created_at, updated_at, is_auto_created, local_id, name, explanation, financial_year, inventory_clerk
- `wares/wares` → **200**, list[6] — فیلدهای آیتم: id, iran_code, code, name, barcode, level, warehouse, parent, salePrices, main_unit_name, is_service, base_ware, value_added_tax, name_barcode, is_active, price

## 28.2 ساختار کامل حساب (accounts/accounts)

تعداد: 496
```json
{
 "id": 17674132,
 "title": "1 - دارایی های جاری",
 "floatAccountGroup": null,
 "costCenterGroup": null,
 "type": {
  "id": 37,
  "title": "بدون نوع",
  "name": "بدون نوع"
 },
 "created_by": null,
 "name": "دارایی های جاری",
 "code": "1",
 "level": 0,
 "person_type": null,
 "buyer_or_seller": null,
 "parent": null,
 "account_type": "o",
 "defaultSalePriceType": null,
 "path": null,
 "floatAccount1Groups": [],
 "floatAccount2Groups": [],
 "floatAccount3Groups": [],
 "floatAccount4Groups": [],
 "show_in_receive_transaction": false,
 "show_in_payment_transaction": false,
 "created_at": null
}
```

توزیع سطوح (level → تعداد): {"0": 9, "1": 50, "2": 198, "3": 239}

نمونه کدها: 1 | 101 | 10101 | 10102 | 10103 | 10104 | 10105 | 10106 | 10107 | 10108 | 10109 | 102 | 10201 | 10202 | 10203 | 10204 | 10205 | 10206 | 103 | 10301

## 28.3 حساب‌های پیش‌فرض (accounts/defaultAccounts)

تعداد: 109
```json
[
 {
  "id": 3867257,
  "created_by": "تست تست برنامه",
  "account": {
   "id": 17674391,
   "title": "103030001 - اسناد درجریان وصول نزد بانكها",
   "floatAccountGroup": null,
   "costCenterGroup": null,
   "type": {
    "id": 16,
    "title": "حساب ها و اسناد دریافتنی تجاری - بدهکار - ترازنامه",
    "name": "حساب ها و اسناد دریافتنی تجاری"
   },
   "created_by": null,
   "name": "اسناد درجریان وصول نزد بانكها",
   "code": "103030001",
   "level": 3,
   "person_type": null,
   "buyer_or_seller": null,
   "parent": 17674208,
   "account_type": "o",
   "defaultSalePriceType": null,
   "path": null,
   "floatAccount1Groups": [],
   "floatAccount2Groups": [],
   "floatAccount3Groups": [],
   "floatAccount4Groups": [],
   "show_in_receive_transaction": false,
   "show_in_payment_transaction": false,
   "created_at": null
  },
  "floatAccount1": null,
  "floatAccount2": null,
  "floatAccount3": null,
  "floatAccount4": null,
  "name": "اسناد در جریان وصول",
  "usage": "other",
  "warehouse_system": null,
  "account_level": 3,
  "codename": "inFlowDocuments",
  "created_at": "1405/09/22 18:06",
  "updated_at": "1405/09/22 18:06",
  "is_auto_created": false,
  "explanation": null,
  "is_editable": false,
  "financial_year": 36260,
  "baseDefaultAccount": 3
 },
 {
  "id": 3867256,
  "created_by": "تست تست برنامه",
  "account": {
   "id": 17674468,
   "title": "701010001 - خرید کالا",
   "floatAccountGroup": null,
   "costCenterGroup": null,
   "type": {
    "id": 4,
    "title": "بهای تمام شده کالای فروش رفته و خدمات ارائه شده - بدهکار - سود و زیان",
    "name": "بهای تمام شده کالای فروش رفته و خدمات ارائه شده"
   },
   "created_by": null,
   "name": "خرید کالا",
   "code": "701010001",
   "level": 3,
   "person_type": null,
   "buyer_or_seller": null,
   "parent": 17674348,
   "account_type": "o",
   "defaultSalePriceType": null,
   "path": null,
   "floatAccount1Groups": [],
   "floatAccount2Groups": [],
   "floatAccount3Groups": [],
   "floatAccount4Groups": [],
   "show_in_receive_transaction": false,
   "show_in_payment_transaction": false,
   "created_at": null
  },
  "floatAccount1": null,
  "floatAccount2": null,
  "floatAccount3": null,
  "floatAccount4": null,
```

## 28.4 متادیتای چک (cheques/cheques/meta)

```json
{
 "types": [
  [
   "c",
   "چک"
  ],
  [
   "gc",
   "چک ضمانتی"
  ],
  [
   "pn",
   "سفته"
  ],
  [
   "bg",
   "ضمانت نامه بانکی"
  ]
 ],
 "guarantee_types": [
  "gc",
  "pn",
  "bg"
 ],
 "owner_types": [
  [
   "p",
   "شخصی"
  ],
  [
   "op",
   "شخصی سایرین"
  ],
  [
   "c",
   "شرکت"
  ],
  [
   "oc",
   "شرکت سایرین"
  ]
 ],
 "statuses": [
  [
   "blank",
   "سفید"
  ],
  [
   "notPassed",
   "پاس نشده"
  ],
  [
   "guarantee",
   "ضمانتی"
  ],
  [
   "inFlow",
   "در جریان وصول"
  ],
  [
   "passed",
   "پاس شده"
  ],
  [
   "bounced",
   "برگشتی"
  ],
  [
   "cashed",
   "نقد شده"
  ],
  [
   "revoked",
   "باطل شده"
  ],
  [
   "transferred",
   "انتقالی"
  ],
  [
   "extended",
   "تمدید شده"
  ]
 ],
 "tree": {
  "r": {
   "blank": [
    "notPassed",
    "guarantee",
    "revoked"
   ],
   "notPassed": [
    "inFlow",
    "passed",
    "bounced",
    "cashed",
    "revoked",
    "transferred"
   ],
   "guarantee": [
    "revoked",
    "notPassed",
    "extended"
   ],
   "inFlow": [
    "passed"
   ],
   "bounced": [
    "inFlow",
    "passed",
    "cashed",
    "revoked",
    "transferred"
   ],
   "extended": [
    "notPassed",
    "extended"
   ]
  },
  "p": {
   "blank": [
    "guarantee",
    "notPassed",
    "revoked"
   ],
   "guarantee": [
    "revoked",
    "notPassed",
    "extended"
   ],
   "notPassed": [
    "passed",
    "bounced",
    "cashed",
    "revoked"
   ],
   "inFlow": [
    "passed"
   ],
   "bounced": [
    "inFlow",
    "passed",
    "cashed",
    "revoked",
    "transferred"
   ],
   "extended": [
    "notPassed",
    "extended"
   ]
  }
 }
}
```

## 28.5 عملیات بانکی (transactions/bankingOperations)

```json
[
 {
  "id": 10,
  "created_by": null,
  "created_at": null,
  "updated_at": null,
  "is_auto_created": false,
  "name": "رسید بانکی",
  "explanation": "",
  "is_system_predefined": true,
  "company": null
 },
 {
  "id": 11,
  "created_by": null,
  "created_at": null,
  "updated_at": null,
  "is_auto_created": false,
  "name": "پایا",
  "explanation": "",
  "is_system_predefined": true,
  "company": null
 },
 {
  "id": 12,
  "created_by": null,
  "created_at": null,
  "updated_at": null,
  "is_auto_created": false,
  "name": "ساتنا",
  "explanation": "",
  "is_system_predefined": true,
  "company": null
 },
 {
  "id": 13,
  "created_by": null,
  "created_at": null,
  "updated_at": null,
  "is_auto_created": false,
  "name": "کارت به کارت",
  "explanation": "",
  "is_system_predefined": true,
  "company": null
 },
 {
  "id": 14,
  "created_by": null,
  "created_at": null,
  "updated_at": null,
  "is_auto_created": false,
  "name": "چک",
  "explanation": "",
  "is_system_predefined": true,
  "company": null
 },
 {
  "id": 15,
  "created_by": null,
  "created_at": null,
  "updated_at": null,
  "is_auto_created": false,
  "name": "پل",
  "explanation": "",
  "is_system_predefined": true,
  "company": null
 },
 {
  "id": 16,
  "created_by": null,
  "created_at": null,
  "updated_at": null,
  "is_auto_created": false,
  "name": "سایر",
  "explanation": "",
  "is_system_predefined": true,
  "company": null
 }
]
```

## 28.6 واحدهای کالا (wares/units)

تعداد: 93 — نمونه: [{"id": 170, "created_by": null, "created_at": "1402/10/13 10:27", "updated_at": null, "is_auto_created": false, "name": "لنگه", "code": "1611", "explanation": null}, {"id": 171, "created_by": null, "created_at": "1402/10/13 10:27", "updated_at": null, "is_auto_created": false, "name": "عدل", "code": "1612", "explanation": null}, {"id": 172, "created_by": null, "created_at": "1402/10/13 10:27", "updated_at": null, "is_auto_created": false, "name": "جعبه", "code": "1613", "explanation": null}, {"id": 173, "created_by": null, "created_at": "1402/10/13 10:27", "updated_at": null, "is_auto_created": false, "name": "توپ", "code": "1618", "explanation": null}, {"id": 174, "created_by": null, "created_at": "1402/10/13 10:27", "updated_at": null, "is_auto_created": false, "name": "ست", "code": "1619", "explanation": null}, {"id": 175, "created_by": null, "created_at": "1402/10/13 10:27", "updated_at": null, "is_auto_created": false, "name": "دست", "code": "1620", "explanation": null}]

## 28.7 دسترسی اقساط (installments/access/)

```json
{
 "access_level": "FULL",
 "restricting_contract_id": null,
 "payment_url": "https://app.sobhan.cloud/panel/installments",
 "overdue_amount": 0,
 "overdue_count": 0,
 "nearest_due": null
}
```