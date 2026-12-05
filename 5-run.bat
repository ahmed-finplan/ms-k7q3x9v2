@echo off
chcp 65001 >nul
where node >nul 2>nul || (echo Install Node.js LTS first: https://nodejs.org & pause & exit /b)
if not exist node_modules (call npm install)
call npm start
