@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js 22+ is required. Install it from https://nodejs.org/ & pause & exit /b 1)
if not exist node_modules (
  echo Installing project dependencies...
  call npm install || (echo Dependency installation failed. & pause & exit /b 1)
)
echo Starting portfolio at http://localhost:3000
call npm run dev
