@echo off
title Robomec Automation Website Server
cd /d "%~dp0"
echo ============================================
echo  Robomec Automation - Portable Website
echo ============================================
echo.
if not exist "out\index.html" (
  echo Static build not found. Building portable site now...
  call npm run build
)
start "" "http://localhost:3000"
node server.mjs
pause
