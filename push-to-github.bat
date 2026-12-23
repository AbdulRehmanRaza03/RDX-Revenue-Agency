@echo off
cd /d "%~dp0"
title RDX - push website update to GitHub
set BR=site-update-dec-2026
echo Deploy started %date% %time% > deploy-log.txt
git --version >> deploy-log.txt 2>&1
git remote -v >> deploy-log.txt 2>&1
git branch --show-current >> deploy-log.txt 2>&1
git log -1 --oneline >> deploy-log.txt 2>&1
git fetch origin >> deploy-log.txt 2>&1
git checkout -B %BR% >> deploy-log.txt 2>&1
git add -A >> deploy-log.txt 2>&1
git -c user.name="AbdulRehmanRaza03" -c user.email="AbdulRehmanRaza03@users.noreply.github.com" commit -m "Website update: redesigned pages, admin dashboard, new images, security updates" >> deploy-log.txt 2>&1
git push -u origin %BR% >> deploy-log.txt 2>&1
echo PUSH_EXIT=%errorlevel% >> deploy-log.txt
git log -1 --oneline >> deploy-log.txt 2>&1
echo.
echo Done. You can close this window.
timeout /t 15
