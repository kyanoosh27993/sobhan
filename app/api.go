package main

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
)

// ---------- کمکی‌های HTTP ----------

func wJSON(w http.ResponseWriter, v interface{}) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	json.NewEncoder(w).Encode(v)
}

func wErr(w http.ResponseWriter, msg string, code int) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(code)
	json.NewEncoder(w).Encode(map[string]string{"error": msg})
}

func body(r *http.Request, v interface{}) error {
	return json.NewDecoder(r.Body).Decode(v)
}

func qID(r *http.Request, name string) int {
	v, _ := strconv.Atoi(r.URL.Query().Get(name))
	return v
}

func idFromPath(path, prefix string) int {
	s := strings.TrimPrefix(path, prefix)
	s = strings.SplitN(s, "/", 2)[0]
	return atoi(s)
}

func requireAuth(s *Store, w http.ResponseWriter, r *http.Request) bool {
	if s.DB.Active.UserID != 0 {
		return true
	}
	wErr(w, "unauthorized", 401)
	return false
}

// ---------- handlers ----------

func handleLogin(s *Store, w http.ResponseWriter, r *http.Request) {
	var req struct{ Username, Password string }
	if err := body(r, &req); err != nil {
		wErr(w, "bad request", 400)
		return
	}
	for _, u := range s.DB.Users {
		if u.Username == req.Username && u.Password == req.Password {
			s.mu.Lock()
			s.DB.Active.UserID = u.ID
			s.save()
			s.mu.Unlock()
			wJSON(w, map[string]interface{}{"ok": true, "user": map[string]interface{}{"id": u.ID, "username": u.Username, "fullName": u.FullName, "role": u.Role}})
			return
		}
	}
	wErr(w, "نام کاربری یا رمز عبور نادرست است", 401)
}

func handleMe(s *Store, w http.ResponseWriter, r *http.Request) {
	var u *User
	for i := range s.DB.Users {
		if s.DB.Users[i].ID == s.DB.Active.UserID {
			u = &s.DB.Users[i]
		}
	}
	resp := map[string]interface{}{}
	if u != nil {
		resp["user"] = map[string]interface{}{"id": u.ID, "username": u.Username, "fullName": u.FullName, "role": u.Role}
	}
	resp["active"] = s.DB.Active
	// نام کسب‌وکار و سال فعال
	for _, c := range s.DB.Companies {
		if c.ID == s.DB.Active.CompanyID {
			resp["company"] = c.Name
		}
	}
	for _, f := range s.DB.FinancialYears {
		if f.ID == s.DB.Active.FinancialYearID {
			resp["fy"] = f.Title
		}
	}
	wJSON(w, resp)
}

func handleLogout(s *Store, w http.ResponseWriter, r *http.Request) {
	s.mu.Lock()
	s.DB.Active.UserID = 0
	s.save()
	s.mu.Unlock()
	wJSON(w, map[string]bool{"ok": true})
}

func handleCompanies(s *Store, w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var c Company
		if err := body(r, &c); err != nil || c.Name == "" {
			wErr(w, "نام کسب‌وکار لازم است", 400)
			return
		}
		s.mu.Lock()
		c.ID = s.Next("company")
		s.DB.Companies = append(s.DB.Companies, c)
		s.save()
		s.mu.Unlock()
	}
	wJSON(w, s.DB.Companies)
}

func handleFY(s *Store, w http.ResponseWriter, r *http.Request) {
	companyId := qID(r, "companyId")
	if r.Method == "POST" {
		var f FinancialYear
		if err := body(r, &f); err != nil || f.Title == "" {
			wErr(w, "عنوان سال مالی لازم است", 400)
			return
		}
		s.mu.Lock()
		f.ID = s.Next("fy")
		if f.CompanyID == 0 {
			f.CompanyID = s.DB.Active.CompanyID
		}
		s.DB.FinancialYears = append(s.DB.FinancialYears, f)
		s.save()
		s.mu.Unlock()
	}
	ys := []FinancialYear{}
	for _, f := range s.DB.FinancialYears {
		if companyId == 0 || f.CompanyID == companyId {
			ys = append(ys, f)
		}
	}
	wJSON(w, ys)
}

func handleActivate(s *Store, w http.ResponseWriter, r *http.Request) {
	var req struct{ CompanyID, FYID int }
	if err := body(r, &req); err != nil {
		wErr(w, "bad request", 400)
		return
	}
	s.mu.Lock()
	if req.CompanyID > 0 {
		s.DB.Active.CompanyID = req.CompanyID
	}
	if req.FYID > 0 {
		s.DB.Active.FinancialYearID = req.FYID
	}
	s.save()
	s.mu.Unlock()
	wJSON(w, s.DB.Active)
}

// ---------- حساب‌ها ----------

func handleAccounts(s *Store, w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var a Account
		if err := body(r, &a); err != nil || a.Name == "" {
			wErr(w, "نام حساب لازم است", 400)
			return
		}
		s.mu.Lock()
		a.ID = s.Next("account")
		s.DB.Accounts = append(s.DB.Accounts, a)
		s.save()
		s.mu.Unlock()
		wJSON(w, a)
		return
	}
	level := qID(r, "level")
	out := []Account{}
	for _, a := range s.DB.Accounts {
		if level == 0 || a.Level == level {
			out = append(out, a)
		}
	}
	wJSON(w, out)
}

func handleAccountItem(s *Store, w http.ResponseWriter, r *http.Request, id int) {
	switch r.Method {
	case "PUT":
		var a Account
		if err := body(r, &a); err != nil {
			wErr(w, "bad request", 400)
			return
		}
		s.mu.Lock()
		for i := range s.DB.Accounts {
			if s.DB.Accounts[i].ID == id {
				a.ID = id
				s.DB.Accounts[i] = a
			}
		}
		s.save()
		s.mu.Unlock()
		wJSON(w, map[string]bool{"ok": true})
	case "DELETE":
		s.mu.Lock()
		keep := s.DB.Accounts[:0]
		for _, a := range s.DB.Accounts {
			if a.ID != id {
				keep = append(keep, a)
			}
		}
		s.DB.Accounts = keep
		s.save()
		s.mu.Unlock()
		wJSON(w, map[string]bool{"ok": true})
	default:
		wErr(w, "method not allowed", 405)
	}
}

func handleFloatGroups(s *Store, w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var g FloatGroup
		if err := body(r, &g); err != nil || g.Name == "" {
			wErr(w, "نام لازم است", 400)
			return
		}
		s.mu.Lock()
		g.ID = s.Next("floatGroup")
		s.DB.FloatGroups = append(s.DB.FloatGroups, g)
		s.save()
		s.mu.Unlock()
	}
	wJSON(w, s.DB.FloatGroups)
}

func handleFloatAccounts(s *Store, w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var f FloatAccount
		if err := body(r, &f); err != nil || f.Name == "" {
			wErr(w, "نام لازم است", 400)
			return
		}
		s.mu.Lock()
		f.ID = s.Next("floatAccount")
		s.DB.FloatAccounts = append(s.DB.FloatAccounts, f)
		s.save()
		s.mu.Unlock()
	}
	wJSON(w, s.DB.FloatAccounts)
}

// ---------- کالا و خدمات ----------

func handleWares(s *Store, w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var w4 Ware
		if err := body(r, &w4); err != nil || w4.Name == "" {
			wErr(w, "نام کالا لازم است", 400)
			return
		}
		s.mu.Lock()
		w4.ID = s.Next("ware")
		if w4.Level == 0 {
			w4.Level = 4
		}
		s.DB.Wares = append(s.DB.Wares, w4)
		s.save()
		s.mu.Unlock()
		wJSON(w, w4)
		return
	}
	isService := r.URL.Query().Get("isService")
	out := []Ware{}
	for _, x := range s.DB.Wares {
		if isService == "true" && !x.IsService {
			continue
		}
		if isService == "false" && x.IsService {
			continue
		}
		out = append(out, x)
	}
	wJSON(w, out)
}

func handleWareItem(s *Store, w http.ResponseWriter, r *http.Request, id int) {
	switch r.Method {
	case "PUT":
		var x Ware
		if err := body(r, &x); err != nil {
			wErr(w, "bad request", 400)
			return
		}
		s.mu.Lock()
		for i := range s.DB.Wares {
			if s.DB.Wares[i].ID == id {
				x.ID = id
				s.DB.Wares[i] = x
			}
		}
		s.save()
		s.mu.Unlock()
		wJSON(w, map[string]bool{"ok": true})
	case "DELETE":
		s.mu.Lock()
		keep := s.DB.Wares[:0]
		for _, x := range s.DB.Wares {
			if x.ID != id {
				keep = append(keep, x)
			}
		}
		s.DB.Wares = keep
		s.save()
		s.mu.Unlock()
		wJSON(w, map[string]bool{"ok": true})
	default:
		wErr(w, "method not allowed", 405)
	}
}

func handleSimpleList(s *Store, w http.ResponseWriter, r *http.Request, kind string) {
	switch r.Method {
	case "POST":
		var payload map[string]interface{}
		if err := body(r, &payload); err != nil {
			wErr(w, "bad request", 400)
			return
		}
		name, _ := payload["name"].(string)
		if name == "" {
			wErr(w, "نام لازم است", 400)
			return
		}
		s.mu.Lock()
		switch kind {
		case "units":
			s.DB.Units = append(s.DB.Units, Unit{ID: s.Next("unit"), Name: name})
		case "sale-price-types":
			s.DB.SalePriceTypes = append(s.DB.SalePriceTypes, SalePriceType{ID: s.Next("spt"), Name: name})
		case "warehouses":
			clerk, _ := payload["clerk"].(string)
			s.DB.Warehouses = append(s.DB.Warehouses, Warehouse{ID: s.Next("warehouse"), Name: name, Clerk: clerk, IsActive: true})
		case "users":
			un, _ := payload["username"].(string)
			pw, _ := payload["password"].(string)
			role, _ := payload["role"].(string)
			full, _ := payload["fullName"].(string)
			if un == "" || pw == "" {
				s.mu.Unlock()
				wErr(w, "نام کاربری و رمز لازم است", 400)
				return
			}
			s.DB.Users = append(s.DB.Users, User{ID: s.Next("user"), Username: un, Password: pw, Role: role, FullName: full})
		}
		s.save()
		s.mu.Unlock()
	}
	switch kind {
	case "units":
		wJSON(w, s.DB.Units)
	case "sale-price-types":
		wJSON(w, s.DB.SalePriceTypes)
	case "warehouses":
		wJSON(w, s.DB.Warehouses)
	case "users":
		// رمزها را ارسال نمی‌کنیم
		out := []map[string]interface{}{}
		for _, u := range s.DB.Users {
			out = append(out, map[string]interface{}{"id": u.ID, "username": u.Username, "fullName": u.FullName, "role": u.Role})
		}
		wJSON(w, out)
	}
}

// ---------- فاکتورها ----------

func handleFactors(s *Store, w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var f Factor
		if err := body(r, &f); err != nil || len(f.Lines) == 0 {
			wErr(w, "حداقل یک ردیف لازم است", 400)
			return
		}
		if _, _, _, ok := parseJalali(f.Date); !ok {
			wErr(w, "تاریخ نامعتبر است (الگو: 1404/01/01)", 400)
			return
		}
		s.mu.Lock()
		f.ID = s.Next("factor")
		f.Number = s.Next("factorNo_" + f.Type)
		factorTotals(&f)
		f.SanadID = autoSanadForFactor(s, &f)
		applyFactorInventory(s, &f)
		if f.Type == "sale" {
			s.DB.MoadianQueue = append(s.DB.MoadianQueue, MoadianItem{FactorID: f.ID, Status: "pending"})
		}
		s.DB.Factors = append(s.DB.Factors, f)
		s.save()
		s.mu.Unlock()
		wJSON(w, f)
		return
	}
	fType := r.URL.Query().Get("type")
	isPre := r.URL.Query().Get("isPre")
	out := []Factor{}
	for _, f := range s.DB.Factors {
		if fType != "" && f.Type != fType {
			continue
		}
		if isPre == "true" && !f.IsPre {
			continue
		}
		if isPre == "false" && f.IsPre {
			continue
		}
		out = append(out, f)
	}
	wJSON(w, out)
}

// ---------- تراکنش‌ها ----------

func handleTransactions(s *Store, w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var t Transaction
		if err := body(r, &t); err != nil || t.Amount <= 0 {
			wErr(w, "مبلغ باید بزرگ‌تر از صفر باشد", 400)
			return
		}
		if _, _, _, ok := parseJalali(t.Date); !ok {
			wErr(w, "تاریخ نامعتبر است", 400)
			return
		}
		s.mu.Lock()
		t.ID = s.Next("transaction")
		t.Number = s.Next("txnNo_" + t.Type)
		t.SanadID = autoSanadForTransaction(s, &t)
		s.DB.Transactions = append(s.DB.Transactions, t)
		s.save()
		s.mu.Unlock()
		wJSON(w, t)
		return
	}
	tType := r.URL.Query().Get("type")
	out := []Transaction{}
	for _, t := range s.DB.Transactions {
		if tType == "" || t.Type == tType {
			out = append(out, t)
		}
	}
	wJSON(w, out)
}

// ---------- چک‌ها ----------

func handleCheques(s *Store, w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var c Cheque
		if err := body(r, &c); err != nil || c.Amount <= 0 {
			wErr(w, "مبلغ نامعتبر", 400)
			return
		}
		if _, _, _, ok := parseJalali(c.DueDate); !ok {
			wErr(w, "تاریخ سررسید نامعتبر است", 400)
			return
		}
		s.mu.Lock()
		c.ID = s.Next("cheque")
		if c.Status == "" {
			c.Status = "in_progress"
		}
		s.DB.Cheques = append(s.DB.Cheques, c)
		s.save()
		s.mu.Unlock()
		wJSON(w, c)
		return
	}
	kind := r.URL.Query().Get("kind")
	status := r.URL.Query().Get("status")
	out := []Cheque{}
	for _, c := range s.DB.Cheques {
		if kind != "" && c.Kind != kind {
			continue
		}
		if status != "" && c.Status != status {
			continue
		}
		out = append(out, c)
	}
	wJSON(w, out)
}

func handleChequeStatus(s *Store, w http.ResponseWriter, r *http.Request, id int) {
	var req struct{ Status string }
	if err := body(r, &req); err != nil || req.Status == "" {
		wErr(w, "وضعیت لازم است", 400)
		return
	}
	allowed := map[string]bool{"in_progress": true, "spent": true, "collected": true, "bounced": true, "dishonored": true}
	if !allowed[req.Status] {
		wErr(w, "وضعیت مجاز نیست", 400)
		return
	}
	s.mu.Lock()
	for i := range s.DB.Cheques {
		if s.DB.Cheques[i].ID == id {
			s.DB.Cheques[i].Status = req.Status
			s.DB.Cheques[i].SanadID = autoSanadForChequeStatus(s, &s.DB.Cheques[i], req.Status)
		}
	}
	s.save()
	s.mu.Unlock()
	wJSON(w, map[string]bool{"ok": true})
}

// ---------- اسناد ----------

func handleSanads(s *Store, w http.ResponseWriter, r *http.Request) {
	if r.Method == "POST" {
		var sn Sanad
		if err := body(r, &sn); err != nil || len(sn.Items) == 0 {
			wErr(w, "حداقل یک ردیف لازم است", 400)
			return
		}
		if _, _, _, ok := parseJalali(sn.Date); !ok {
			wErr(w, "تاریخ نامعتبر است", 400)
			return
		}
		for i := range sn.Items {
			if sn.Items[i].AccountID == 0 {
				wErr(w, "حساب در همه ردیف‌ها الزامی است", 400)
				return
			}
			sn.Items[i].AccountName = accName(s, sn.Items[i].AccountID)
		}
		s.mu.Lock()
		sn.ID = s.Next("sanad")
		sn.Number = s.Next("sanadNo")
		sumD, sumC := 0.0, 0.0
		for _, it := range sn.Items {
			sumD += it.Debit
			sumC += it.Credit
		}
		if abs(sumD-sumC) >= 0.5 {
			sn.Status = "draft"
		} else {
			sn.Status = "final"
		}
		sn.Source = "manual"
		s.DB.Sanads = append(s.DB.Sanads, sn)
		s.save()
		s.mu.Unlock()
		wJSON(w, sn)
		return
	}
	status := r.URL.Query().Get("status")
	out := []Sanad{}
	for _, sn := range s.DB.Sanads {
		if status != "" && sn.Status != status {
			continue
		}
		out = append(out, sn)
	}
	// جدیدترین اول
	for i, j := 0, len(out)-1; i < j; i, j = i+1, j-1 {
		out[i], out[j] = out[j], out[i]
	}
	wJSON(w, out)
}

func handleSanadAction(s *Store, w http.ResponseWriter, r *http.Request, id int, action string) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for i := range s.DB.Sanads {
		if s.DB.Sanads[i].ID != id {
			continue
		}
		switch action {
		case "finalize":
			sumD, sumC := 0.0, 0.0
			for _, it := range s.DB.Sanads[i].Items {
				sumD += it.Debit
				sumC += it.Credit
			}
			if abs(sumD-sumC) >= 0.5 {
				s.mu.Unlock()
				wErr(w, "سند نامتوازن قابل قطعی‌شدن نیست", 400)
				return
			}
			s.DB.Sanads[i].Status = "final"
		case "void":
			s.DB.Sanads[i].Status = "void"
		}
	}
	s.save()
	wJSON(w, map[string]bool{"ok": true})
}

// ---------- گزارش‌ها ----------

func handleReports(s *Store, w http.ResponseWriter, r *http.Request, name string) {
	switch name {
	case "journal":
		wJSON(w, s.DB.Sanads)
	case "balances":
		wJSON(w, accountBalances(s))
	case "income":
		wJSON(w, incomeStatement(s))
	case "balance-sheet":
		wJSON(w, balanceSheet(s))
	case "inventory":
		wJSON(w, inventoryReport(s, qID(r, "warehouseId")))
	default:
		wErr(w, "report not found", 404)
	}
}

// ---------- داشبورد ----------

func handleDashboard(s *Store, w http.ResponseWriter, r *http.Request) {
	lastSanads := []Sanad{}
	n := len(s.DB.Sanads)
	for i := n - 1; i >= 0 && len(lastSanads) < 5; i-- {
		lastSanads = append(lastSanads, s.DB.Sanads[i])
	}
	balanced, unbalanced := 0, 0
	for _, sn := range s.DB.Sanads {
		if sn.Status == "final" {
			balanced++
		}
		if sn.Status == "draft" {
			unbalanced++
		}
	}
	wJSON(w, map[string]interface{}{
		"sanads": len(s.DB.Sanads), "balanced": balanced, "unbalanced": unbalanced,
		"factors": len(s.DB.Factors), "transactions": len(s.DB.Transactions), "cheques": len(s.DB.Cheques),
		"lastSanads": lastSanads,
	})
}

// ---------- رجیستری مسیرها ----------

func (s *Store) route(w http.ResponseWriter, r *http.Request) {
	path := r.URL.Path
	if !strings.HasPrefix(path, "/api/") {
		http.NotFound(w, r)
		return
	}
	rest := strings.TrimPrefix(path, "/api")

	switch {
	case rest == "/login" && r.Method == "POST":
		handleLogin(s, w, r)
	case rest == "/logout":
		handleLogout(s, w, r)
	case rest == "/me":
		handleMe(s, w, r)
	case rest == "/companies":
		handleCompanies(s, w, r)
	case rest == "/financial-years":
		handleFY(s, w, r)
	case rest == "/activate":
		handleActivate(s, w, r)
	case rest == "/accounts":
		handleAccounts(s, w, r)
	case strings.HasPrefix(rest, "/accounts/"):
		if !requireAuth(s, w, r) {
			return
		}
		handleAccountItem(s, w, r, idFromPath(rest, "/accounts/"))
	case rest == "/float-groups":
		handleFloatGroups(s, w, r)
	case rest == "/float-accounts":
		handleFloatAccounts(s, w, r)
	case rest == "/wares":
		handleWares(s, w, r)
	case strings.HasPrefix(rest, "/wares/"):
		handleWareItem(s, w, r, idFromPath(rest, "/wares/"))
	case rest == "/units" || rest == "/sale-price-types" || rest == "/warehouses" || rest == "/users":
		kind := strings.TrimPrefix(rest, "/")
		handleSimpleList(s, w, r, kind)
	case rest == "/factors":
		handleFactors(s, w, r)
	case rest == "/transactions":
		handleTransactions(s, w, r)
	case rest == "/cheques":
		handleCheques(s, w, r)
	case strings.HasPrefix(rest, "/cheques/") && strings.HasSuffix(rest, "/status"):
		idStr := strings.TrimSuffix(strings.TrimPrefix(rest, "/cheques/"), "/status")
		handleChequeStatus(s, w, r, atoi(idStr))
	case rest == "/sanads":
		handleSanads(s, w, r)
	case strings.HasPrefix(rest, "/sanads/"):
		parts := strings.Split(strings.TrimPrefix(rest, "/sanads/"), "/")
		if len(parts) == 2 {
			handleSanadAction(s, w, r, atoi(parts[0]), parts[1])
		} else {
			wErr(w, "not found", 404)
		}
	case strings.HasPrefix(rest, "/reports/"):
		if !requireAuth(s, w, r) {
			return
		}
		handleReports(s, w, r, strings.TrimPrefix(rest, "/reports/"))
	case rest == "/dashboard":
		handleDashboard(s, w, r)
	default:
		wErr(w, "not found", 404)
	}
}
