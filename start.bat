@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js LTS from https://nodejs.org first. & pause & exit /b 1)
if not exist node_modules\.ok (call npm install || (pause & exit /b 1)) && echo ok> node_modules\.ok
if not exist .next\BUILD_ID call npm run build || (pause & exit /b 1)
echo Open http://localhost:3000  (close this window to stop)
start "" cmd /c "timeout /t 5 >nul & start http://localhost:3000"
call npm start
pause
