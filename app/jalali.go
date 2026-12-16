package main

// تبدیل تاریخ شمسی <-> میلادی (الگوریتم استاندارد تقویم جلالی، پیاده‌سازی مستقل)

var gMonthLens = [12]int{31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31}
var jMonthLens = [12]int{31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29}

func gregorianToJalali(gy, gm, gd int) (int, int, int) {
	g_day_no := 365*(gy-1600) + (gy-1600+3)/4 - (gy-1600+99)/100 + (gy-1600+399)/400
	for i := 0; i < gm-1; i++ {
		g_day_no += gMonthLens[i]
	}
	g_day_no += gd - 1
	if gm > 2 {
		gy4 := gy % 4
		gy100 := gy % 100
		gy400 := gy % 400
		if (gy4 == 0 && gy100 != 0) || gy400 == 0 {
			g_day_no++
		}
	}
	j_day_no := g_day_no - 79
	j_np := j_day_no / 12053
	j_day_no = j_day_no % 12053
	jy := 979 + 33*j_np + 4*(j_day_no/1461)
	j_day_no = j_day_no % 1461
	if j_day_no >= 366 {
		jy += (j_day_no - 1) / 365
		j_day_no = (j_day_no + 1) % 365
	}
	jm := 1
	for i := 0; i < 12; i++ {
		if j_day_no < jMonthLens[i] {
			break
		}
		j_day_no -= jMonthLens[i]
		jm++
	}
	return jy, jm, j_day_no + 1
}

func jalaliToGregorian(jy, jm, jd int) (int, int, int) {
	j_day_no := 365*(jy-979) + (jy-979)/33*8 + ((jy-979)%33+3)/4
	for i := 0; i < jm-1; i++ {
		j_day_no += jMonthLens[i]
	}
	j_day_no += jd - 1
	g_day_no := j_day_no + 79
	gy := 1600 + 400*(g_day_no/146097)
	g_day_no = g_day_no % 146097
	leap := true
	if g_day_no >= 36525 {
		g_day_no--
		gy += 100 * (g_day_no / 36524)
		g_day_no = g_day_no % 36524
		if g_day_no >= 365 {
			g_day_no++
		} else {
			leap = false
		}
	}
	gy += 4 * (g_day_no / 1461)
	g_day_no = g_day_no % 1461
	if g_day_no >= 366 {
		leap = false
		g_day_no--
		gy += g_day_no / 365
		g_day_no = g_day_no % 365
	}
	gm := 1
	for i := 0; i < 12; i++ {
		l := gMonthLens[i]
		if i == 1 && leap {
			l = 29
		}
		if g_day_no < l {
			break
		}
		g_day_no -= l
		gm++
	}
	return gy, gm, g_day_no + 1
}

// todayJalali تاریخ شمسی امروز به شکل 1404/09/22
func todayJalali() string {
	y, m, d := gregorianToJalali(timeNow().Year(), int(timeNow().Month()), timeNow().Day())
	return fmtJalali(y, m, d)
}

func fmtJalali(y, m, d int) string {
	return pad2(y, 4) + "/" + pad2(m, 2) + "/" + pad2(d, 2)
}

func pad2(v, width int) string {
	s := itoa(v)
	for len(s) < width {
		s = "0" + s
	}
	return s
}

// parseJalali رشته 1404/09/22 را به سال/ماه/روز تجزیه می‌کند
func parseJalali(s string) (int, int, int, bool) {
	if len(s) != 10 || s[4] != '/' || s[7] != '/' {
		return 0, 0, 0, false
	}
	y := atoi(s[0:4])
	m := atoi(s[5:7])
	d := atoi(s[8:10])
	if y < 1300 || y > 1500 || m < 1 || m > 12 || d < 1 || d > 31 {
		return 0, 0, 0, false
	}
	max := jMonthLens[m-1]
	if m == 12 {
		// سال کبیسه: الگوی 33 ساله
		if (y-979)%33%4 == 3 {
			max = 30
		}
	}
	if d > max {
		return 0, 0, 0, false
	}
	return y, m, d, true
}

// jalaliOrder عدد مرتب‌سازی برای تاریخ شمسی (بزرگ‌تر = جدیدتر)
func jalaliOrder(s string) int {
	if y, m, d, ok := parseJalali(s); ok {
		return y*10000 + m*100 + d
	}
	return 0
}
