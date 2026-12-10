# Önbelleksiz yerel sunucu: dosyayı düzenleyip sayfayı yenileyince hep güncel hali gelir.
import http.server, socketserver, os, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        if not self.path.split("?")[0].lower().endswith((".mp4", ".webm", ".mov", ".jpg", ".jpeg", ".png", ".webp", ".glb")):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()
    def log_message(self, *a):
        pass

socketserver.ThreadingTCPServer.allow_reuse_address = True
with socketserver.ThreadingTCPServer(("", PORT), Handler) as s:
    print(f"Site calisiyor: http://localhost:{PORT}  (kapatmak icin bu pencereyi kapat)")
    s.serve_forever()
