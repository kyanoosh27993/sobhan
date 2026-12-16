package main

// موتور منطق: سند خودکار، گردش انبار و محاسبه گزارش‌ها

func accName(s *Store, id int) string {
        for _, a := range s.DB.Accounts {
                if a.ID == id {
                        return a.Name
                }
        }
        return ""
}

func factorTotals(f *Factor) {
        total := 0.0
        for i := range f.Lines {
                l := &f.Lines[i]
                afterDisc := l.Qty*l.Price - l.Discount
                total += afterDisc
        }
        f.Total = total
        if f.HasTax {
                f.TaxAmount = total * 0.10 // مالیات بر ارزش افزوده 10% (نرخ قانونی فعلی)
        }
        f.Net = total + f.TaxAmount
}

// makeSanad ساخت سند با کنترل توازن
func makeSanad(s *Store, date, desc, source string, items []SanadItem, auto bool) (int, string) {
        sumD, sumC := 0.0, 0.0
        for _, it := range items {
                sumD += it.Debit
                sumC += it.Credit
        }
        status := "draft"
        if abs(sumD-sumC) < 0.5 {
                status = "final"
        }
        sanad := Sanad{
                ID: s.Next("sanad"), Number: s.Next("sanadNo"),
                Date: date, Desc: desc, Items: items, Status: status, IsAuto: auto, Source: source,
        }
        s.DB.Sanads = append(s.DB.Sanads, sanad)
        if abs(sumD-sumC) >= 0.5 {
                return sanad.ID, "نا متوازن"
        }
        return sanad.ID, "متوازن"
}

func abs(x float64) float64 {
        if x < 0 {
                return -x
        }
        return x
}

func invKey(fy, wh, ware int) string {
        return itoa(fy) + ":" + itoa(wh) + ":" + itoa(ware)
}

func moveStock(s *Store, fyID int, m StockMove) {
        key := invKey(fyID, m.WarehouseID, m.WareID)
        cur := s.DB.Inventory[key]
        switch m.Type {
        case "rc", "ia", "fpi", "transfer_in":
                s.DB.Inventory[key] = cur + m.Qty
        case "rs", "transfer_out":
                s.DB.Inventory[key] = cur - m.Qty
        }
        m.ID = s.Next("stockMove")
        s.DB.StockMoves = append(s.DB.StockMoves, m)
}

// autoSanadForFactor سند خودکار فاکتور بر اساس نوع
func autoSanadForFactor(s *Store, f *Factor) int {
        da := s.DB.DefaultAccounts
        var items []SanadItem
        desc := "بابت " + factorTypeTitle(f.Type) + " شماره " + itoa(f.Number)
        switch f.Type {
        case "sale":
                // بدهکار: مشتری | بستانکار: درآمد فروش + مالیات
                items = append(items, SanadItem{AccountID: da["sale"].DebitID, AccountName: accName(s, da["sale"].DebitID), Debit: f.Net, Desc: f.PartyName})
                items = append(items, SanadItem{AccountID: da["sale"].CreditID, AccountName: accName(s, da["sale"].CreditID), Credit: f.Total, Desc: desc})
                if f.TaxAmount > 0 {
                        items = append(items, SanadItem{AccountID: da["tax"].CreditID, AccountName: accName(s, da["tax"].CreditID), Credit: f.TaxAmount, Desc: "مالیات و عوارض"})
                }
        case "buy":
                // بدهکار: هزینه خرید | بستانکار: تامین‌کننده
                items = append(items, SanadItem{AccountID: da["buy"].DebitID, AccountName: accName(s, da["buy"].DebitID), Debit: f.Total, Desc: desc})
                items = append(items, SanadItem{AccountID: da["buy"].CreditID, AccountName: accName(s, da["buy"].CreditID), Credit: f.Net, Desc: f.PartyName})
        case "fpi":
                // موجودی اول دوره: بدهکار موجودی کالا، بستانکار سرمایه
                items = append(items, SanadItem{AccountID: 13, AccountName: accName(s, 13), Debit: f.Total, Desc: "موجودی اول دوره"})
                items = append(items, SanadItem{AccountID: da["capital"].CreditID, AccountName: accName(s, da["capital"].CreditID), Credit: f.Total, Desc: "افتتاحیه"})
        case "rc", "rs", "ia":
                // عملیات انبار بدون سند در نسخه اول (تنها گردش موجودی)
                return 0
        }
        if len(items) == 0 {
                return 0
        }
        id, _ := makeSanad(s, f.Date, desc, "factor:"+itoa(f.ID), items, true)
        return id
}

func factorTypeTitle(t string) string {
        switch t {
        case "sale":
                return "فاکتور فروش"
        case "buy":
                return "فاکتور خرید"
        case "rc":
                return "رسید انبار"
        case "rs":
                return "حواله انبار"
        case "ia":
                return "تعدیل انبار"
        case "fpi":
                return "موجودی اول دوره"
        }
        return "فاکتور"
}

func applyFactorInventory(s *Store, f *Factor) {
        fy := s.DB.Active.FinancialYearID
        moveType := ""
        switch f.Type {
        case "rc", "fpi":
                moveType = f.Type
        case "rs", "ia":
                moveType = f.Type
        case "buy":
                moveType = "rc" // خرید موجودی انبار را افزایش می‌دهد
        case "sale":
                if f.IsPre {
                        return // پیش‌فاکتور موجودی را تغییر نمی‌دهد
                }
                moveType = "rs" // فروش موجودی را کاهش می‌دهد
        default:
                return
        }
        for _, l := range f.Lines {
                if l.WareID == 0 || l.WarehouseID == 0 {
                        continue
                }
                moveStock(s, fy, StockMove{Date: f.Date, Type: moveType, FactorID: f.ID, WarehouseID: l.WarehouseID, WareID: l.WareID, Qty: l.Qty})
        }
}

// autoSanadForTransaction
func autoSanadForTransaction(s *Store, t *Transaction) int {
        da := s.DB.DefaultAccounts
        var items []SanadItem
        title := "دریافت از"
        if t.Type == "pay" {
                title = "پرداخت به"
        }
        desc := "بابت " + title + " " + t.PartyName
        if t.Type == "receive" {
                items = append(items,
                        SanadItem{AccountID: da["receive"].DebitID, AccountName: accName(s, da["receive"].DebitID), Debit: t.Amount, Desc: t.TreasuryName},
                        SanadItem{AccountID: da["receive"].CreditID, AccountName: accName(s, da["receive"].CreditID), Credit: t.Amount, Desc: t.PartyName})
        } else {
                items = append(items,
                        SanadItem{AccountID: da["pay"].DebitID, AccountName: accName(s, da["pay"].DebitID), Debit: t.Amount, Desc: t.PartyName},
                        SanadItem{AccountID: da["pay"].CreditID, AccountName: accName(s, da["pay"].CreditID), Credit: t.Amount, Desc: t.TreasuryName})
        }
        id, _ := makeSanad(s, t.Date, desc, "transaction:"+itoa(t.ID), items, true)
        return id
}

// autoSanadForChequeStatus سند تغییر وضعیت چک
func autoSanadForChequeStatus(s *Store, ch *Cheque, newStatus string) int {
        // ساده‌شده: وصول چک دریافتی → بدهکار بانک، بستانکار چک در جریان وصول
        if ch.Kind == "c" && newStatus == "collected" {
                items := []SanadItem{
                        {AccountID: 9103, AccountName: accName(s, 9103), Debit: ch.Amount, Desc: "وصول چک " + ch.Number},
                        {AccountID: 122, AccountName: accName(s, 122), Credit: ch.Amount, Desc: "چک " + ch.Number},
                }
                id, _ := makeSanad(s, todayJalali(), "بابت وصول چک دریافتی "+ch.Number, "cheque:"+itoa(ch.ID), items, true)
                return id
        }
        return 0
}

// ---------- گزارش‌ها ----------

type BalanceRow struct {
        AccountID   int     `json:"accountId"`
        Code        string  `json:"code"`
        Name        string  `json:"name"`
        Level       int     `json:"level"`
        Debit       float64 `json:"debit"`
        Credit      float64 `json:"credit"`
        Balance     float64 `json:"balance"` // مثبت = بدهکار
}

func accountBalances(s *Store) []BalanceRow {
        // فقط سطح 3 (کل) و 4 (معین) گردش دارند؛ تجمیع تا کلاس
        sum := map[int][2]float64{} // accountID -> [debit, credit]
        for _, sn := range s.DB.Sanads {
                if sn.Status == "void" {
                        continue
                }
                for _, it := range sn.Items {
                        v := sum[it.AccountID]
                        v[0] += it.Debit
                        v[1] += it.Credit
                        sum[it.AccountID] = v
                }
        }
        rows := []BalanceRow{}
        for _, a := range s.DB.Accounts {
                v := sum[a.ID]
                bal := v[0] - v[1]
                rows = append(rows, BalanceRow{AccountID: a.ID, Code: a.Code, Name: a.Name, Level: a.Level, Debit: v[0], Credit: v[1], Balance: bal})
        }
        return rows
}

func rollUpBalances(s *Store) map[int]*BalanceRow {
        byID := map[int]*BalanceRow{}
        for _, a := range s.DB.Accounts {
                byID[a.ID] = &BalanceRow{AccountID: a.ID, Code: a.Code, Name: a.Name, Level: a.Level}
        }
        for _, sn := range s.DB.Sanads {
                if sn.Status == "void" {
                        continue
                }
                for _, it := range sn.Items {
                        r := byID[it.AccountID]
                        if r == nil {
                                continue
                        }
                        r.Debit += it.Debit
                        r.Credit += it.Credit
                        cur := r
                        for cur != nil {
                                a := s.findAccount(cur.AccountID)
                                if a == nil || a.ParentID == 0 {
                                        break
                                }
                                p := byID[a.ParentID]
                                if p == nil {
                                        break
                                }
                                p.Debit += it.Debit
                                p.Credit += it.Credit
                                cur = p
                        }
                }
        }
        return byID
}

func (s *Store) findAccount(id int) *Account {
        for i := range s.DB.Accounts {
                if s.DB.Accounts[i].ID == id {
                        return &s.DB.Accounts[i]
                }
        }
        return nil
}

type IncomeRow struct {
        Name   string  `json:"name"`
        Amount float64 `json:"amount"`
}

func incomeStatement(s *Store) map[string]interface{} {
        // فقط گردش مستقیم حساب‌ها (بدون تجمیع والد) تا دوبار شمارش نشود
        rows := accountBalances(s)
        var incomes, expenses []IncomeRow
        totalIn, totalEx := 0.0, 0.0
        for i, a := range s.DB.Accounts {
                if a.Level != 3 && a.Level != 4 {
                        continue
                }
                r := rows[i]
                if a.Class == 4 && (r.Credit-r.Debit) > 0 {
                        incomes = append(incomes, IncomeRow{Name: a.Name, Amount: r.Credit - r.Debit})
                        totalIn += r.Credit - r.Debit
                }
                if a.Class == 5 && (r.Debit-r.Credit) > 0 {
                        expenses = append(expenses, IncomeRow{Name: a.Name, Amount: r.Debit - r.Credit})
                        totalEx += r.Debit - r.Credit
                }
        }
        return map[string]interface{}{"incomes": incomes, "expenses": expenses, "totalIncome": totalIn, "totalExpense": totalEx, "profit": totalIn - totalEx}
}

func balanceSheet(s *Store) map[string]interface{} {
        byID := rollUpBalances(s)
        assets := []IncomeRow{}
        liab := []IncomeRow{}
        equity := []IncomeRow{}
        tA, tL, tE := 0.0, 0.0, 0.0
        for _, a := range s.DB.Accounts {
                if a.Level != 2 {
                        continue
                }
                r := byID[a.ID]
                if r == nil {
                        continue
                }
                bal := r.Debit - r.Credit // تجمیع‌شده از فرزندان
                switch a.Class {
                case 1:
                        if bal != 0 {
                                assets = append(assets, IncomeRow{Name: a.Name, Amount: bal})
                                tA += bal
                        }
                case 2:
                        if -bal != 0 {
                                liab = append(liab, IncomeRow{Name: a.Name, Amount: -bal})
                                tL += -bal
                        }
                case 3:
                        if -bal != 0 {
                                equity = append(equity, IncomeRow{Name: a.Name, Amount: -bal})
                                tE += -bal
                        }
                }
        }
        // سود (زیان) دوره به سرمایه اضافه می‌شود
        inc := incomeStatement(s)
        profit := inc["profit"].(float64)
        if profit != 0 {
                equity = append(equity, IncomeRow{Name: "سود (زیان) دوره", Amount: profit})
                tE += profit
        }
        return map[string]interface{}{"assets": assets, "liabilities": liab, "equity": equity, "totalAssets": tA, "totalLiabilities": tL, "totalEquity": tE}
}

type InventoryRow struct {
        WareID   int     `json:"wareId"`
        Code     string  `json:"code"`
        Name     string  `json:"name"`
        Unit     string  `json:"unit"`
        Qty      float64 `json:"qty"`
        SalePrice float64 `json:"salePrice"`
        Value    float64 `json:"value"`
}

func inventoryReport(s *Store, warehouseID int) []InventoryRow {
        rows := []InventoryRow{}
        for _, w := range s.DB.Wares {
                if w.IsService {
                        continue
                }
                qty := 0.0
                if warehouseID > 0 {
                        qty = s.DB.Inventory[invKey(s.DB.Active.FinancialYearID, warehouseID, w.ID)]
                } else {
                        for _, wh := range s.DB.Warehouses {
                                qty += s.DB.Inventory[invKey(s.DB.Active.FinancialYearID, wh.ID, w.ID)]
                        }
                }
                unit := ""
                for _, u := range s.DB.Units {
                        if u.ID == w.UnitID {
                                unit = u.Name
                        }
                }
                rows = append(rows, InventoryRow{WareID: w.ID, Code: w.Code, Name: w.Name, Unit: unit, Qty: qty, SalePrice: w.SalePrice, Value: qty * w.SalePrice})
        }
        return rows
}
