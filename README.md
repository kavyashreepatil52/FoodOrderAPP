# FoodOrderPro
React 18 + Redux Toolkit + Material UI | Django 4 + DRF + JWT | PostgreSQL 14 (SQLite for quick start)

## Run (Windows)
1. Install Python 3.10+ and Node.js 18+.
2. Double-click `setup.bat` once (creates the database, loads 60 dishes with photos, installs packages).
3. Double-click `start.bat`. The site opens at http://localhost:5173

Demo logins (password `pass1234`): `customer`, `kitchen`, `admin`.

## Phone
Same Wi-Fi: run `ipconfig`, then open `http://<your-PC-IP>:5173` on the phone. Allow Python and Node in the Windows firewall if asked.

## Your own photos
Put `.jpg` files in `frontend/public/images/` named like the dish in lowercase with dashes
(`nizami-chicken-dum-biryani.jpg`). They are used first; online photos are the fallback. Admin > Menu also has a Photo link box.

## PostgreSQL 14
`pip install -r requirements-postgres.txt`, create DB `foodorderpro`, set `USE_POSTGRES=1`, `DB_PASSWORD=...`, then migrate and seed.
Deploy: `npm run build`, `python manage.py collectstatic`, `gunicorn -c gunicorn.conf.py foodorderpro.wsgi`, and `nginx/foodorderpro.conf`.
