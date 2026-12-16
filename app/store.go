package main

import (
	"encoding/json"
	"os"
	"path/filepath"
	"sync"
)

// ---------- مدل‌های داده ----------

type User struct {
	ID       int    `json:"id"`
	Username string `json:"username"`
	FullName string `json:"fullName"`
	Role     string `json:"role"`
	Password string `json:"password"` // فقط لوکال
	Phone    string `json:"phone"`
}

type Company struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
}

type FinancialYear struct {
	ID        int    `json:"id"`
	CompanyID int    `json:"companyId"`
	Title     string `json:"title"`
	StartDate string `json:"startDate"` // شمسی
}

type ActiveSession struct {
	UserID          int `json:"userId"`
	CompanyID       int `json:"companyId"`
	FinancialYearID int `json:"fyId"`
}

type Account struct {
	ID       int    `json:"id"`
	Code     string `json:"code"`
	Name     string `json:"name"`
	Level    int    `json:"level"` // 1 کلاس، 2 گروه، 3 کل، 4 معین
	ParentID int    `json:"parentId"`
	Nature   string `json:"nature"` // debit | credit
	Class    int    `json:"class"`  // 1 دارایی 2 بدهی 3 سرمایه 4 درآمد 5 هزینه
}

type FloatGroup struct {
	ID           int    `json:"id"`
	Name         string `json:"name"`
	IsCostCenter bool   `json:"isCostCenter"`
}

type FloatAccount struct {
	ID      int    `json:"id"`
	GroupID int    `json:"groupId"`
	Name    string `json:"name"`
}

type Unit struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
}

type SalePriceType struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
}

type Ware struct {
	ID        int     `json:"id"`
	Code      string  `json:"code"`
	Name      string  `json:"name"`
	Level     int     `json:"level"`
	ParentID  int     `json:"parentId"`
	IsService bool    `json:"isService"`
	UnitID    int     `json:"unitId"`
	BuyPrice  float64 `json:"buyPrice"`
	SalePrice float64 `json:"salePrice"`
	MinStock  float64 `json:"minStock"`
}

type Warehouse struct {
	ID      int    `json:"id"`
	Name    string `json:"name"`
	Clerk   string `json:"clerk"`
	IsActive bool  `json:"isActive"`
}

type FactorLine struct {
	WareID      int     `json:"wareId"`
	WareName    string  `json:"wareName"`
	UnitName    string  `json:"unitName"`
	WarehouseID int     `json:"warehouseId"`
	Qty         float64 `json:"qty"`
	Price       float64 `json:"price"`
	Discount    float64 `json:"discount"`
	Desc        string  `json:"desc"`
}

type Factor struct {
	ID        int         `json:"id"`
	Type      string      `json:"type"` // sale buy rc rs ia fpi
	IsPre     bool        `json:"isPre"`
	Number    int         `json:"number"`
	Date      string      `json:"date"`
	PartyID   int         `json:"partyId"`
	PartyName string      `json:"partyName"`
	Visitor   string      `json:"visitor"`
	HasTax    bool        `json:"hasTax"`
	Desc      string      `json:"desc"`
	Lines     []FactorLine `json:"lines"`
	Total     float64     `json:"total"`
	TaxAmount float64     `json:"taxAmount"`
	Net       float64     `json:"net"`
	SanadID   int         `json:"sanadId"`
	Canceled  bool        `json:"canceled"`
}

type Transaction struct {
	ID          int     `json:"id"`
	Type        string  `json:"type"` // receive | pay
	Number      int     `json:"number"`
	Date        string  `json:"date"`
	TreasuryID  int     `json:"treasuryId"`
	TreasuryName string `json:"treasuryName"`
	PartyID     int     `json:"partyId"`
	PartyName   string  `json:"partyName"`
	Amount      float64 `json:"amount"`
	Method      string  `json:"method"` // cash | transfer | cheque
	Desc        string  `json:"desc"`
	SanadID     int     `json:"sanadId"`
}

type Cheque struct {
	ID         int     `json:"id"`
	Kind       string  `json:"kind"` // c دریافتی | d پرداختی
	Number     string  `json:"number"`
	SeriesID   int     `json:"seriesId"`
	Bank       string  `json:"bank"`
	DueDate    string  `json:"dueDate"`
	Amount     float64 `json:"amount"`
	PartyID    int     `json:"partyId"`
	PartyName  string  `json:"partyName"`
	Status     string  `json:"status"` // in_progress spent collected bounced dishonored
	SanadID    int     `json:"sanadId"`
}

type ChequeSeries struct {
	ID     int    `json:"id"`
	Title  string `json:"title"`
	Bank   string `json:"bank"`
	Count  int    `json:"count"`
}

type SanadItem struct {
	AccountID   int     `json:"accountId"`
	AccountName string  `json:"accountName"`
	FloatID     int     `json:"floatId"`
	FloatName   string  `json:"floatName"`
	Debit       float64 `json:"debit"`
	Credit      float64 `json:"credit"`
	Desc        string  `json:"desc"`
}

type Sanad struct {
	ID       int         `json:"id"`
	Number   int         `json:"number"`
	Date     string      `json:"date"`
	Desc     string      `json:"desc"`
	Items    []SanadItem `json:"items"`
	Status   string      `json:"status"` // final | draft | void
	IsAuto   bool        `json:"isAuto"`
	Source   string      `json:"source"` // factor:... transaction:... manual
}

type DefaultAcc struct {
	DebitID  int `json:"debitId"`
	CreditID int `json:"creditId"`
}

type MoadianItem struct {
	FactorID  int    `json:"factorId"`
	Status    string `json:"status"` // pending sent
	TrackNo   string `json:"trackNo"`
}

type StockMove struct {
	ID          int     `json:"id"`
	Date        string  `json:"date"`
	Type        string  `json:"type"` // rc rs transfer_in transfer_out ia fpi
	FactorID    int     `json:"factorId"`
	WarehouseID int     `json:"warehouseId"`
	WareID      int     `json:"wareId"`
	Qty         float64 `json:"qty"`
}

type DB struct {
	Users           []User                 `json:"users"`
	Companies       []Company              `json:"companies"`
	FinancialYears  []FinancialYear        `json:"financialYears"`
	Active          ActiveSession          `json:"active"`
	Accounts        []Account              `json:"accounts"`
	FloatGroups     []FloatGroup           `json:"floatGroups"`
	FloatAccounts   []FloatAccount         `json:"floatAccounts"`
	Units           []Unit                 `json:"units"`
	SalePriceTypes  []SalePriceType        `json:"salePriceTypes"`
	Wares           []Ware                 `json:"wares"`
	Warehouses      []Warehouse            `json:"warehouses"`
	Inventory       map[string]float64     `json:"inventory"`
	StockMoves      []StockMove            `json:"stockMoves"`
	Factors         []Factor               `json:"factors"`
	Transactions    []Transaction          `json:"transactions"`
	Cheques         []Cheque               `json:"cheques"`
	ChequeSeries    []ChequeSeries         `json:"chequeSeries"`
	Sanads          []Sanad                `json:"sanads"`
	DefaultAccounts map[string]DefaultAcc  `json:"defaultAccounts"`
	MoadianQueue    []MoadianItem          `json:"moadianQueue"`
	Seq             map[string]int         `json:"seq"`
}

// ---------- ذخیره‌سازی ----------

type Store struct {
	mu   sync.Mutex
	path string
	DB   *DB
}

func NewStore(path string) *Store {
	s := &Store{path: path, DB: &DB{Inventory: map[string]float64{}, Seq: map[string]int{}}}
	if err := s.load(); err != nil {
		s.seed()
		s.save()
	}
	return s
}

func dataDir() string {
	// کنار فایل اجرایی ذخیره می‌شود تا برنامه کاملاً لوکال و قابل‌حمل باشد
	exe, err := os.Executable()
	if err != nil {
		return "data"
	}
	return filepath.Join(filepath.Dir(exe), "data")
}

func (s *Store) load() error {
	b, err := os.ReadFile(filepath.Join(dataDir(), "db.json"))
	if err != nil {
		return err
	}
	db := &DB{}
	if err := json.Unmarshal(b, db); err != nil {
		return err
	}
	if db.Inventory == nil {
		db.Inventory = map[string]float64{}
	}
	if db.Seq == nil {
		db.Seq = map[string]int{}
	}
	s.DB = db
	return nil
}

func (s *Store) save() {
	_ = os.MkdirAll(dataDir(), 0755)
	b, _ := json.MarshalIndent(s.DB, "", " ")
	_ = os.WriteFile(filepath.Join(dataDir(), "db.json"), b, 0644)
}

func (s *Store) Lock()   { s.mu.Lock() }
func (s *Store) Unlock() { s.mu.Unlock() }

func (s *Store) Save() { s.save() }

func (s *Store) Next(kind string) int {
	s.DB.Seq[kind]++
	return s.DB.Seq[kind]
}

// ---------- داده اولیه (نمونه) ----------

func (s *Store) seed() {
	db := s.DB
	db.Users = []User{{ID: 1, Username: "admin", FullName: "مدیر سیستم", Role: "admin", Password: "admin123", Phone: ""}}
	db.Companies = []Company{{ID: 1, Name: "کسب‌وکار نمونه"}}
	db.FinancialYears = []FinancialYear{{ID: 1, CompanyID: 1, Title: "1404", StartDate: "1404/01/01"}}
	db.Active = ActiveSession{UserID: 1, CompanyID: 1, FinancialYearID: 1}

	// کدینگ حساب 5 کلاسی استاندارد حسابداری ایران
	accs := []Account{
		{ID: 1, Code: "1", Name: "دارایی‌ها", Level: 1, Nature: "debit", Class: 1},
		{ID: 2, Code: "2", Name: "بدهی‌ها", Level: 1, Nature: "credit", Class: 2},
		{ID: 3, Code: "3", Name: "سرمایه", Level: 1, Nature: "credit", Class: 3},
		{ID: 4, Code: "4", Name: "درآمد", Level: 1, Nature: "credit", Class: 4},
		{ID: 5, Code: "5", Name: "هزینه", Level: 1, Nature: "debit", Class: 5},
		{ID: 11, Code: "11", Name: "موجودی نقد و بانک", Level: 2, ParentID: 1, Nature: "debit", Class: 1},
		{ID: 12, Code: "12", Name: "حساب‌های دریافتنی", Level: 2, ParentID: 1, Nature: "debit", Class: 1},
		{ID: 13, Code: "13", Name: "موجودی کالا", Level: 2, ParentID: 1, Nature: "debit", Class: 1},
		{ID: 111, Code: "1101", Name: "صندوق", Level: 3, ParentID: 11, Nature: "debit", Class: 1},
		{ID: 112, Code: "1102", Name: "بانک", Level: 3, ParentID: 11, Nature: "debit", Class: 1},
		{ID: 121, Code: "1201", Name: "حساب‌های دریافتنی تجاری", Level: 3, ParentID: 12, Nature: "debit", Class: 1},
		{ID: 122, Code: "1202", Name: "چک‌های دریافتنی در جریان وصول", Level: 3, ParentID: 12, Nature: "debit", Class: 1},
		{ID: 21, Code: "21", Name: "حساب‌های پرداختنی", Level: 2, ParentID: 2, Nature: "credit", Class: 2},
		{ID: 22, Code: "22", Name: "مالیات و عوارض", Level: 2, ParentID: 2, Nature: "credit", Class: 2},
		{ID: 211, Code: "2101", Name: "حساب‌های پرداختنی تجاری", Level: 3, ParentID: 21, Nature: "credit", Class: 2},
		{ID: 221, Code: "2201", Name: "مالیات ارزش افزوده فروش", Level: 3, ParentID: 22, Nature: "credit", Class: 2},
		{ID: 31, Code: "31", Name: "سرمایه", Level: 2, ParentID: 3, Nature: "credit", Class: 3},
		{ID: 311, Code: "3101", Name: "سرمایه اول دوره", Level: 3, ParentID: 31, Nature: "credit", Class: 3},
		{ID: 41, Code: "41", Name: "درآمد عملیاتی", Level: 2, ParentID: 4, Nature: "credit", Class: 4},
		{ID: 42, Code: "42", Name: "سایر درآمدها", Level: 2, ParentID: 4, Nature: "credit", Class: 4},
		{ID: 411, Code: "4101", Name: "درآمد فروش کالا", Level: 3, ParentID: 41, Nature: "credit", Class: 4},
		{ID: 412, Code: "4102", Name: "درآمد فروش خدمات", Level: 3, ParentID: 41, Nature: "credit", Class: 4},
		{ID: 51, Code: "51", Name: "بهای تمام‌شده و هزینه عملیاتی", Level: 2, ParentID: 5, Nature: "debit", Class: 5},
		{ID: 52, Code: "52", Name: "هزینه‌های اداری و عمومی", Level: 2, ParentID: 5, Nature: "debit", Class: 5},
		{ID: 511, Code: "5101", Name: "بهای تمام‌شده کالای فروش‌رفته", Level: 3, ParentID: 51, Nature: "debit", Class: 5},
		{ID: 521, Code: "5201", Name: "هزینه‌های عمومی", Level: 3, ParentID: 52, Nature: "debit", Class: 5},
		// سطح معین نمونه برای طرف‌حساب‌ها
		{ID: 9001, Code: "1201-01", Name: "مشتری: فروشگاه البرز", Level: 4, ParentID: 121, Nature: "debit", Class: 1},
		{ID: 9002, Code: "1201-02", Name: "مشتری: شرکت پارس", Level: 4, ParentID: 121, Nature: "debit", Class: 1},
		{ID: 9101, Code: "2101-01", Name: "تامین‌کننده: پخش کیان", Level: 4, ParentID: 211, Nature: "credit", Class: 2},
		{ID: 9102, Code: "1101-01", Name: "صندوق اصلی", Level: 4, ParentID: 111, Nature: "debit", Class: 1},
		{ID: 9103, Code: "1102-01", Name: "بانک ملت - جاری", Level: 4, ParentID: 112, Nature: "debit", Class: 1},
		{ID: 9104, Code: "4101-01", Name: "درآمد فروش کالا - اصلی", Level: 4, ParentID: 411, Nature: "credit", Class: 4},
		{ID: 9105, Code: "2101-01x", Name: "درآمد فروش خدمات - اصلی", Level: 4, ParentID: 412, Nature: "credit", Class: 4},
		{ID: 9106, Code: "3101-01", Name: "سرمایه اول دوره - اصلی", Level: 4, ParentID: 311, Nature: "credit", Class: 3},
		{ID: 9107, Code: "2201-01", Name: "مالیات بر ارزش افزوده", Level: 4, ParentID: 221, Nature: "credit", Class: 2},
	}
	db.Accounts = accs

	db.FloatGroups = []FloatGroup{{ID: 1, Name: "پروژه‌ها", IsCostCenter: true}}
	db.FloatAccounts = []FloatAccount{{ID: 1, GroupID: 1, Name: "پروژه فروشگاه"}}
	db.Units = []Unit{{ID: 1, Name: "عدد"}, {ID: 2, Name: "کیلوگرم"}, {ID: 3, Name: "متر"}}
	db.SalePriceTypes = []SalePriceType{{ID: 1, Name: "قیمت مصرف‌کننده"}, {ID: 2, Name: "قیمت همکاری"}}
	db.Warehouses = []Warehouse{{ID: 1, Name: "انبار مرکزی", Clerk: "انباربان نمونه", IsActive: true}, {ID: 2, Name: "انبار شعبه", Clerk: "", IsActive: true}}
	db.Wares = []Ware{
		{ID: 1, Code: "W-001", Name: "کالای نمونه الف", Level: 4, UnitID: 1, BuyPrice: 250000, SalePrice: 320000, MinStock: 5},
		{ID: 2, Code: "W-002", Name: "کالای نمونه ب", Level: 4, UnitID: 1, BuyPrice: 800000, SalePrice: 990000, MinStock: 2},
		{ID: 3, Code: "S-001", Name: "خدمت نمونه نصب", Level: 4, UnitID: 1, IsService: true, SalePrice: 1500000},
	}
	db.DefaultAccounts = map[string]DefaultAcc{
		"sale":    {DebitID: 9001, CreditID: 9104},  // بدهکار: مشتری، بستانکار: درآمد فروش
		"buy":     {DebitID: 9107, CreditID: 9101},  // ساده‌شده در نسخه اول
		"receive": {DebitID: 9103, CreditID: 9001},  // بدهکار: بانک، بستانکار: مشتری
		"pay":     {DebitID: 9101, CreditID: 9103},
		"tax":     {DebitID: 9107, CreditID: 9107},
		"capital": {DebitID: 9103, CreditID: 9106},
	}
	db.ChequeSeries = []ChequeSeries{{ID: 1, Title: "دسته جاری بانک ملت", Bank: "بانک ملت", Count: 50}}
}
