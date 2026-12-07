@echo off
echo ===== FoodOrderPro one-time setup =====
cd /d "%~dp0backend"
python -m venv venv
call venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt
python manage.py makemigrations core
python manage.py migrate
python manage.py seed
cd /d "%~dp0frontend"
call npm install
echo.
echo Setup finished. Now double-click start.bat
pause
