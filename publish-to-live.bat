@echo off
cd /d "%~dp0"
title RDX - publish website update to live
echo Publish started %date% %time% > deploy-log.txt
git fetch origin >> deploy-log.txt 2>&1
git log -1 --oneline origin/main >> deploy-log.txt 2>&1
git push origin site-update-dec-2026:main >> deploy-log.txt 2>&1
echo PUSH_EXIT=%errorlevel% >> deploy-log.txt
git fetch origin >> deploy-log.txt 2>&1
git log -1 --oneline origin/main >> deploy-log.txt 2>&1
echo.
echo Done. You can close this window.
timeout /t 10
