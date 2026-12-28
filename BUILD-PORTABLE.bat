@echo off
title Rebuild Portable Website (out/)
cd /d "%~dp0"
echo Rebuilding static export into c:\ASH\out ...
call npm run build
echo.
echo Done! Upload the entire "out" folder to ANY host (Netlify, Cloudflare Pages, Vercel, cPanel, S3, GitHub Pages).
pause
