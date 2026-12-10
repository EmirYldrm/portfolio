@echo off
chcp 65001 >nul
echo Projeler klasoru taraniyor...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0araclar\medya-tara.ps1"
echo.
pause
