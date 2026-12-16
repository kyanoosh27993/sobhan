package main

import (
	"fmt"
	"strconv"
	"time"
)

func timeNow() time.Time { return time.Now() }

func itoa(v int) string { return strconv.Itoa(v) }

func atoi(s string) int {
	v, _ := strconv.Atoi(s)
	return v
}

func ftoa(v float64) string {
	s := strconv.FormatFloat(v, 'f', -1, 64)
	return s
}

func ftoaFixed(v float64, dec int) string {
	return strconv.FormatFloat(v, 'f', dec, 64)
}

func atoF(s string) float64 {
	v, _ := strconv.ParseFloat(s, 64)
	return v
}

func debugf(format string, args ...interface{}) {
	if debugMode {
		fmt.Printf("[dbg] "+format+"\n", args...)
	}
}

var debugMode = false
