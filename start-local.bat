@echo off
cd /d "%~dp0"
title RDX Agency Website - localhost
echo Installing or updating packages...
call npm install
echo.
echo Website:  http://localhost:3000
echo Admin:    http://localhost:3000/admin
echo.
call npm run dev
pause
