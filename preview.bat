@echo off
cd /d "%~dp0"
echo Starting AquaDream preview (pre-built)...
npx vite preview --port 5173 --open
