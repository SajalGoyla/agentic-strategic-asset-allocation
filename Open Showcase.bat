@echo off
rem Double-click on Windows to open the Showcase on this computer (decision 85).
cd /d "%~dp0"
where uv >nul 2>nul || (echo uv is not installed. See docs\publishing.md, step 1. & pause & exit /b 1)
uv run saa-showcase update
echo Opening the Showcase in your browser. Keep this window open while you use it.
uv run saa-showcase
pause
