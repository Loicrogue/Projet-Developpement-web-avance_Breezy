@echo off
setlocal enabledelayedexpansion

echo.
echo === Recherche des processus utilisant les ports 8070, 8080, 8081, 8082 ===
set PORTS=8071 8080 8082 8083 8086 8087 8088

for %%P in (%PORTS%) do (
    echo.
    echo --- Port %%P ---
    for /f "tokens=5" %%a in ('netstat -aon ^| findstr :%%P ^| findstr LISTENING') do (
        echo PID trouvé sur le port %%P : %%a
        echo Tentative de kill du PID %%a...
        taskkill /PID %%a /F >nul 2>&1
        if !errorlevel! equ 0 (
            echo PID %%a tué avec succès.
        ) else (
            echo Échec du kill du PID %%a ou accès refusé.
        )
    )
)

echo.
echo Nettoyage terminé.

start cmd /k "cd .\back\services\authentificationService && npm start"
timeout /t 1 >nul
start cmd /k "cd .\back\services\postService && npm start"
timeout /t 1 >nul
start cmd /k "cd .\back\services\userService && npm start"
timeout /t 1 >nul
start cmd /k "cd .\back\services\profilService && npm start"
timeout /t 1 >nul
start cmd /k "cd .\back\services\messageService && npm start"
timeout /t 1 >nul
start cmd /k "cd .\back\services\notificationService && npm start"
timeout /t 1 >nul
start cmd /k "cd .\back\API && npm start"
timeout /t 1 >nul
start cmd /k "cd .\front\breezyfront && npm start"
timeout /t 1 >nul
