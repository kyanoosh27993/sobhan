package main

import (
        "embed"
        "fmt"
        "io/fs"
        "net"
        "net/http"
        "os/exec"
        "runtime"
        "time"
)

//go:embed web
var webFS embed.FS

const listenPort = "8790"

func serveWeb(w http.ResponseWriter, r *http.Request) {
        sub, err := fs.Sub(webFS, "web")
        if err != nil {
                http.NotFound(w, r)
                return
        }
        w.Header().Set("Cache-Control", "no-store")
        http.FileServer(http.FS(sub)).ServeHTTP(w, r)
}

func main() {
        store := NewStore("data")

        mux := http.NewServeMux()
        mux.HandleFunc("/api/", store.route)
        mux.HandleFunc("/", serveWeb)

        addr := net.JoinHostPort("127.0.0.1", listenPort)
        url := fmt.Sprintf("http://127.0.0.1:%s", listenPort)

        fmt.Println("====================================")
        fmt.Println("  سامانه مالی لوکال (نسخه بازطراحی)")
        fmt.Println("  آدرس:", url)
        fmt.Println("  داده‌ها کنار فایل اجرایی: ./data/db.json")
        fmt.Println("  کاربر پیش‌فرض: admin / admin123")
        fmt.Println("  برای بستن: Ctrl+C")
        fmt.Println("====================================")

        go func() {
                time.Sleep(800 * time.Millisecond)
                switch runtime.GOOS {
                case "windows":
                        exec.Command("cmd", "/c", "start", url).Start()
                case "darwin":
                        exec.Command("open", url).Start()
                default:
                        exec.Command("xdg-open", url).Start()
                }
        }()

        server := &http.Server{Addr: addr, Handler: mux, ReadHeaderTimeout: 10 * time.Second}
        if err := server.ListenAndServe(); err != nil {
                fmt.Println("خطا:", err)
        }
}
