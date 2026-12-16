# الگوی API بک‌اند (برداشت از ترافیک واقعی)

بک‌اند REST روی `https://api.app.sobhan.net` با احراز هویت توکن (Bearer). ساختار منابع به‌صورت زیر مشاهده شد:

```
https://api.app.sobhan.net/accounts/accountTypes
https://api.app.sobhan.net/accounts/accounts
https://api.app.sobhan.net/accounts/defaultAccounts
https://api.app.sobhan.net/accounts/floatAccountGroups
https://api.app.sobhan.net/accounts/floatAccounts
https://api.app.sobhan.net/companies/companyUserInvitations/
https://api.app.sobhan.net/companies/financialYears/
https://api.app.sobhan.net/companies/list
https://api.app.sobhan.net/home/options
https://api.app.sobhan.net/home/time
https://api.app.sobhan.net/installments/access/
https://api.app.sobhan.net/reports/lists/chequebooks
https://api.app.sobhan.net/subscriptions/campaign/current/
https://api.app.sobhan.net/subscriptions/extensions
https://api.app.sobhan.net/subscriptions/packages/
https://api.app.sobhan.net/users/currentUser/
https://api.app.sobhan.net/users/notifications
https://api.app.sobhan.net/users/roles/list
https://api.app.sobhan.net/wares/inventory_clerk/
https://api.app.sobhan.net/wares/salePriceTypes
https://api.app.sobhan.net/wares/units
```

## قواعد استخراج‌شده

- منابع به‌صورت جمع (REST): `/accounts/*`, `/wares/*`, `/users/*`, `/companies/*`, `/subscriptions/*`
- الگوی صفحه‌بندی مشاهده‌شده: `?limit=15&offset=0&search=`
- درخواست OPTIONS قبل از هر XHR (CORS)
- سرویس‌های جانبی: `home/time` (زمان سرور)، `home/options` (تنظیمات عمومی)، reCAPTCHA گوگل برای ورود
- پایگاه دامنه‌ی فرانت `.cloud` و بک‌اند `.net`