@echo off
rem Flutlicht Manager: ComfyUI-Paket mit einem Klick (K35h W5i8, K35i; 6.12.2026, Claude)
rem Macht: was Claude noch nicht hat (bei_claude.txt), seit 10.12. auch Stadien und Szenen mit Videos, seit 18.12. Bilder fuer Zuhause, packt alles in FERTIG_fuer_Claude.zip.
rem ComfyUI muss laufen (oder du startest es, sobald das Fenster darum bittet). Nochmal starten setzt dort fort, wo es aufgehoert hat.
chcp 65001 >nul
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"
set PYTHONIOENCODING=utf-8
set PYTHONUTF8=1
set "PY="
if exist "python_pfad.txt" set /p PY=<"python_pfad.txt"
if defined PY if not exist "!PY!" set "PY="
rem 1. Bekannte Orte von ComfyUI (portabel und Desktop-App)
for %%P in (
  "%~dp0..\python_embeded\python.exe"
  "%~dp0..\..\python_embeded\python.exe"
  "C:\ComfyUI_windows_portable\python_embeded\python.exe"
  "D:\ComfyUI_windows_portable\python_embeded\python.exe"
  "E:\ComfyUI_windows_portable\python_embeded\python.exe"
  "%USERPROFILE%\ComfyUI_windows_portable\python_embeded\python.exe"
  "%USERPROFILE%\Desktop\ComfyUI_windows_portable\python_embeded\python.exe"
  "%USERPROFILE%\Downloads\ComfyUI_windows_portable\python_embeded\python.exe"
  "%USERPROFILE%\Documents\ComfyUI\.venv\Scripts\python.exe"
  "%USERPROFILE%\OneDrive\Documents\ComfyUI\.venv\Scripts\python.exe"
  "%USERPROFILE%\OneDrive\Dokumente\ComfyUI\.venv\Scripts\python.exe"
  "%USERPROFILE%\Dokumente\ComfyUI\.venv\Scripts\python.exe"
  "%LOCALAPPDATA%\Programs\ComfyUI\resources\ComfyUI\.venv\Scripts\python.exe"
) do if not defined PY if exist %%P set "PY=%%~P"
rem 2. Suchen (Benutzerordner und Laufwerke, kann eine Minute dauern)
if not defined PY (
  echo Suche das Python von ComfyUI ...
  for /f "usebackq delims=" %%P in (`powershell -NoProfile -ExecutionPolicy Bypass -Command "$w=@($env:USERPROFILE)+(Get-PSDrive -PSProvider FileSystem|%%{$_.Root});foreach($r in $w){$t=Get-ChildItem -Path $r -Filter python.exe -Recurse -Depth 5 -ErrorAction SilentlyContinue|?{$_.FullName -match 'python_embeded\\python\.exe$' -or $_.FullName -match 'ComfyUI.*\\\.venv\\Scripts\\python\.exe$'}|Select-Object -First 1;if($t){$t.FullName;break}}"`) do if not defined PY set "PY=%%P"
)
rem 3. Ein anderes Python (dann fehlt eventuell Pillow, nur das Umwandeln der Gesichter fiele aus)
if not defined PY for /f "delims=" %%P in ('where python 2^>nul ^| findstr /v /i "WindowsApps"') do if not defined PY set "PY=%%P"
if not defined PY (
  echo.
  echo Kein Python gefunden. Bitte den Pfad zu python.exe von ComfyUI in die Datei python_pfad.txt neben START.bat schreiben
  echo ^(zum Beispiel C:\ComfyUI_windows_portable\python_embeded\python.exe^) und START.bat noch einmal starten.
  pause
  exit /b 1
)
echo !PY!>"python_pfad.txt"
echo Python: !PY!
"!PY!" -u "%~dp0paket.py" %*
echo.
echo Fertig. Die Datei FERTIG_fuer_Claude.zip liegt in diesem Ordner.
pause
