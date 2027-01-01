@echo off
chcp 65001 >nul
node "%~dp0tools\publish.mjs"
pause
