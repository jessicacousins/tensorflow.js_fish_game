@echo off
cd /d "%~dp0"
echo Installing dependencies...
call npm install
echo.
echo Starting AquaDream dev server...
call npm run dev
