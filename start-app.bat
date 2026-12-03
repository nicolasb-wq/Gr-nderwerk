@echo off
chcp 65001 >nul
title GründerWerk Desktop-App
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [INFO] Node.js wurde noch nicht gefunden.
  echo [INFO] Starte automatische Einrichtung von Node.js LTS und Git...
  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-windows.ps1"
  set "PATH=%PATH%;C:\Program Files\nodejs;C:\Program Files\Git\cmd;%APPDATA%\npm"
  where node >nul 2>nul
  if errorlevel 1 (
    echo [FEHLER] Node.js (ab Version 18) konnte nicht automatisch eingerichtet werden.
    echo Bitte installiere Node.js einmalig von https://nodejs.org/ und starte erneut.
    pause
    exit /b 1
  )
)

node ".\bin\gruenderwerk.mjs"
