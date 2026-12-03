@echo off
title Portafolio web - Daniel Caicedo
cd /d "%~dp0"
echo Abriendo el portafolio en el navegador...
echo (Deja esta ventana abierta mientras lo ves. Cierrala para terminar.)
where python >nul 2>nul
if %errorlevel%==0 (
  start "" "http://localhost:8090/index.html"
  python -m http.server 8090 --bind 127.0.0.1
) else (
  echo No encontre Python: abro el archivo directo. Los modelos 3D solo se ven en la version publicada.
  start "" "%~dp0index.html"
)
