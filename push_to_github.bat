@echo off
cd /d "%~dp0"

if not exist package.json (
  echo Put this file in your project folder, next to package.json, then run it again.
  pause
  exit /b 1
)

git --version >nul 2>&1
if errorlevel 1 (
  echo Git is not installed. Install it from https://git-scm.com/downloads then run this file again.
  pause
  exit /b 1
)

if not exist .gitignore (
  echo /node_modules>.gitignore
  echo /dist>>.gitignore
  echo /.angular>>.gitignore
  echo /.vscode/*>>.gitignore
)

git init
git add .
git commit -m "Initial commit: GameStore Angular app"
git branch -M main
git remote remove origin >nul 2>&1
git remote add origin https://github.com/mbarkitayeb2025-hub/gamestore-angular.git
git push -u origin main

echo.
echo Finished. Open https://github.com/mbarkitayeb2025-hub/gamestore-angular to check.
pause
