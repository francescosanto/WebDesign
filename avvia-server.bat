@echo off
echo ========================================
echo    AVVIO SERVER REACT
echo ========================================
echo.
echo Chiusura processi attivi sulle porte del server...
echo.

REM Chiude tutti i processi Node.js attiviCompiled with problems:
×
ERROR in ./src/components/Contact.tsx 8:0-56
Module not found: Error: Can't resolve '../services/emailService' in 'C:\Users\frasa\Desktop\Siti web\LandingPage WebSites\src\components'Compiled with problems:
×
ERROR in ./src/components/Contact.tsx 8:0-56
Module not found: Error: Can't resolve '../services/emailService' in 'C:\Users\frasa\Desktop\Siti web\LandingPage WebSites\src\components'
echo Chiusura processi Node.js attivi...
taskkill /IM node.exe /F >nul 2>&1
if %errorlevel% equ 0 (
    echo Processi Node.js chiusi con successo!
) else (
    echo Nessun processo Node.js attivo trovato.
)

REM Chiude processi sulla porta 3000 usando PowerShell
echo Chiusura processi sulla porta 3000...
powershell -Command "Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }" >nul 2>&1

REM Chiude processi sulla porta 3001 usando PowerShell
echo Chiusura processi sulla porta 3001...
powershell -Command "Get-NetTCPConnection -LocalPort 3001 -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }" >nul 2>&1

echo.
echo Processi chiusi con successo!
echo.
echo Attesa per liberare le porte...
REM Attende 3 secondi usando un loop nativo
for /l %%i in (1,1,3) do (
    echo Attesa... %%i/3
    powershell -Command "Start-Sleep -Milliseconds 1000" >nul 2>&1
)
echo.
echo Avvio del server in corso...
echo.
echo Il server sara' disponibile su:
echo http://localhost:3000
echo.
echo Premi CTRL+C per fermare il server
echo.
echo ========================================
echo.

REM Avvia npm start e risponde automaticamente "Y" se chiede di cambiare porta
echo Y | npm start

pause
