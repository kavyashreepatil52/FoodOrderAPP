@echo off
start "FoodOrderPro Backend" cmd /k "cd /d %~dp0backend && call venv\Scripts\activate && python manage.py runserver 0.0.0.0:8000"
start "FoodOrderPro Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"
timeout /t 10 >nul
start http://localhost:5173
