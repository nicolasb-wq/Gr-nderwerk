@echo off
chcp 65001 >nul
title GründerWerk Desktop-App
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo [FEHLER] Node.js (ab Version 18) wurde nicht gefunden.
  echo Bitte installiere Node.js von https://nodejs.org/ und starte erneut.
  pause
  exit /b 1
)
node ".\bin\gruenderwerk.mjs"
