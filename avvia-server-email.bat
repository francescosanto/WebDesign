@echo off
echo Avvio server per il form di contatto...
echo.
cd contact-form-server
echo Directory corrente: %CD%
echo.
echo Installazione dipendenze...
npm install
echo.
echo Avvio server...
echo.
echo IMPORTANTE: Assicurati di aver configurato le credenziali email in server.js
echo.
node server.js
pause
