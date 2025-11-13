@echo off
echo.
echo ===========================================
echo    USER6 - EJECUTANDO TODO EN 1 CLIC
echo ===========================================
echo.

start http://localhost:3000
start cmd /k "cd /d C:\campushub-user6 && npm run seed"
timeout /t 2
start cmd /k "cd /d C:\campushub-user6 && npm run dev"

echo.
echo ¡TODO LISTO! ABRE LA WEB Y CALIFICA
echo TOMA CAPTURAS Y ENTREGA
pause