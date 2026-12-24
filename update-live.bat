@echo off
cd /d "%~dp0"
title RDX - publish website update to live
echo Update started %date% %time% > deploy-log.txt
git branch --show-current >> deploy-log.txt 2>&1
git fetch origin >> deploy-log.txt 2>&1
git checkout -B site-update-dec-2026 >> deploy-log.txt 2>&1
git add -A >> deploy-log.txt 2>&1
git status --short >> deploy-log.txt 2>&1
git -c user.name="AbdulRehmanRaza03" -c user.email="AbdulRehmanRaza03@users.noreply.github.com" commit -m "Reviews system, portfolio with sample leads, circular logo, accessibility fixes, Vercel Analytics, SEO and AI search files" >> deploy-log.txt 2>&1
git push -u origin site-update-dec-2026 >> deploy-log.txt 2>&1
echo BRANCH_PUSH_EXIT=%errorlevel% >> deploy-log.txt
git push origin site-update-dec-2026:main >> deploy-log.txt 2>&1
echo MAIN_PUSH_EXIT=%errorlevel% >> deploy-log.txt
git fetch origin >> deploy-log.txt 2>&1
git log -1 --oneline origin/main >> deploy-log.txt 2>&1
echo.
echo Done. You can close this window.
timeout /t 10
