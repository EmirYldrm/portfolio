@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Medya listesi guncelleniyor...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0araclar\medya-tara.ps1" >nul
echo Site baslatiliyor: http://localhost:8080
echo Kapatmak icin bu pencereyi kapat.
start "" http://localhost:8080
python "%~dp0araclar\sunucu.py" 8080
