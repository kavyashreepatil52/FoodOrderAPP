<div align="center">

# 🍽️ FoodOrderPro

### Online Food Ordering System for Modern Restaurants

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?logo=redux&logoColor=white)
![Material UI](https://img.shields.io/badge/Material_UI-007FFF?logo=mui&logoColor=white)
![Django](https://img.shields.io/badge/Django-4-092E20?logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/Django_REST_Framework-A30000)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14-4169E1?logo=postgresql&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)

A full-stack web application that lets customers order food online, helps the kitchen manage orders in real time, and gives owners sales and stock insights. Works on desktop and mobile.

</div>

---

## 📌 Table of Contents
- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Screenshots](#-screenshots)
- [Getting Started](#-getting-started)
- [Demo Accounts](#-demo-accounts)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Deployment](#-deployment)
- [Future Enhancements](#-future-enhancements)
- [Author](#-author)

---

## 📖 About the Project

Many small and mid-sized restaurants still rely on paper order books and scattered spreadsheets, which leads to errors, delays and poor visibility into sales. **FoodOrderPro** replaces them with one connected system that combines **order intake, kitchen workflow, menu management and reporting** in a single, easy-to-use platform.

**Objectives**
- Secure user authentication with role-based access control
- Real-time order placement and kitchen status updates
- Sales and inventory reports
- Automated workflow notifications for staff and customers
- A scalable, maintainable React + Django architecture

---

## ✨ Features

### 👤 Customer
- Browse **60+ dishes in 12 categories** with photos, descriptions, prices, prep time and spice level
- Search, **Veg / Non-Veg filter**, and price sorting
- Category sidebar with pictures (desktop) and category chips (mobile)
- **Favourites** list saved on the device
- Cart with quantity controls, table number, kitchen note and payment choice (Cash / UPI / Card)
- **Live order tracking**: Placed → Preparing → Ready → Delivered
- **Special offers** with discount badges, strike-through prices and live **countdown timers**
- Bell notifications whenever the order status changes

### 👨‍🍳 Kitchen Staff
- Live **kitchen board** with New, Preparing and Ready columns
- Sound and pop-up **alert for every new order**
- One-click status updates that instantly notify the customer

### 🛠️ Admin
- **Sales dashboard**: total sales, order count, orders in progress, 7-day sales chart, top-selling dishes and orders by status
- **Menu management**: add, remove, enable/disable dishes and set offer percentages
- **Photo management**: paste a photo link for any dish
- **Inventory**: edit stock levels with **low-stock warnings**
- Stock is reduced automatically when orders are placed

### 🔐 Security and Quality
- **JWT authentication** with **role-based permissions** (customer, kitchen, admin) enforced on the API
- Safe order creation inside a database transaction that locks stock rows, so two customers cannot buy the last item
- **Fully responsive**: slide-out menu and bottom navigation on phones
- Installable web-app manifest for mobile home screens
- Database indexes on frequently queried fields

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Redux Toolkit, Material UI, React Router, Recharts, Axios, Vite |
| **Backend** | Python, Django 4, Django REST Framework, SimpleJWT |
| **Database** | PostgreSQL 14 (SQLite included for quick local start) |
| **Deployment** | Gunicorn, Nginx |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    U[User] -->|Access system / perform action| F[React Frontend]
    F -->|API request| B[Django REST Backend]
    B -->|Process request| L[Business Logic]
    L -->|Query data| D[(PostgreSQL Database)]
    D -->|Return data| L
    L -->|Process result| B
    B -->|JSON response| F
    F -->|Display data| U
```

The presentation, business logic and data layers are separated, so each layer can be upgraded without affecting the others. A future mobile app can reuse the same REST API.

---

## 📸 Screenshots

| Home | Menu |
|---|---|
| ![Home](screenshots/home.png) | ![Menu](screenshots/menu.png) |

| Offers | Kitchen Board |
|---|---|
| ![Offers](screenshots/offers.png) | ![Kitchen](screenshots/kitchen.png) |

| Admin Dashboard | Mobile View |
|---|---|
| ![Admin](screenshots/admin.png) | ![Mobile](screenshots/mobile.png) |

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10 or higher
- Node.js 18 or higher

### Run on Windows (easiest)
1. Download or clone this repository
2. Double-click **`setup.bat`** once. It installs everything, creates the database and loads the sample menu
3. Double-click **`start.bat`**
4. Open **http://localhost:5173**

### Run manually
```bash
# Backend
cd backend
python -m venv venv
venv\Scripts\activate          # macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python manage.py makemigrations core
python manage.py migrate
python manage.py seed
python manage.py runserver 0.0.0.0:8000

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

### Use on your phone
Connect the phone to the same Wi-Fi, find your PC's IP with `ipconfig`, and open `http://<your-PC-IP>:5173`.

### Use PostgreSQL
```bash
pip install -r requirements-postgres.txt
# create a database named foodorderpro, then set:
set USE_POSTGRES=1
set DB_PASSWORD=your_password
python manage.py migrate
python manage.py seed
```

### Add your own food photos
Place `.jpg` files in `frontend/public/images/` named after the dish in lowercase with dashes, for example `nizami-chicken-dum-biryani.jpg`. Your files are used first, and the online photos are the fallback. Admin can also paste photo links in **Menu & offers**.

---

## 🔑 Demo Accounts

Password for all accounts: **`pass1234`**

| Role | Username | What you can do |
|---|---|---|
| Customer | `customer` | Browse, order, track orders, get notifications |
| Kitchen | `kitchen` | Manage the live order board |
| Admin | `admin` | Sales reports, menu, offers and inventory |

---

## 📁 Project Structure

```
FoodOrderPro/
├── backend/
│   ├── foodorderpro/        # Django settings and URLs
│   ├── core/                # Models, serializers, views, seed command
│   ├── requirements.txt
│   └── gunicorn.conf.py
├── frontend/
│   ├── public/              # Manifest and optional dish photos
│   └── src/
│       ├── pages/           # Home, Menu, Offers, Cart, Orders, Kitchen, Admin...
│       ├── store.js         # Redux store (auth, cart, favourites)
│       ├── DishCard.jsx     # Reusable dish card
│       └── Bell.jsx         # Notification bell
├── nginx/                   # Nginx configuration
├── setup.bat                # One-click setup (Windows)
└── start.bat                # One-click start (Windows)
```

---

## 🔌 API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/register/` | Public | Create a customer account |
| POST | `/api/token/` | Public | Log in and receive a JWT |
| GET | `/api/me/` | Logged in | Current user and role |
| GET | `/api/categories/` | Public | List categories |
| GET | `/api/dishes/` | Public | List dishes (search, filter, sort, offers) |
| POST / PATCH / DELETE | `/api/dishes/` | Admin | Manage the menu, stock and offers |
| POST | `/api/orders/` | Logged in | Place an order |
| GET | `/api/orders/` | Logged in | Own orders (staff see all) |
| POST | `/api/orders/{id}/set_status/` | Kitchen, Admin | Update order status |
| GET | `/api/notifications/` | Logged in | Workflow notifications |
| GET | `/api/reports/` | Admin | Sales, top dishes and low stock |

---

## 🌐 Deployment

```bash
cd frontend && npm run build
cd ../backend && python manage.py collectstatic
gunicorn -c gunicorn.conf.py foodorderpro.wsgi
```
Serve the built frontend and proxy `/api/` to Gunicorn using the included `nginx/foodorderpro.conf`.

---

## 🔮 Future Enhancements
- Online payment gateway integration
- Real-time updates with WebSockets
- Customer reviews and ratings
- Delivery tracking and address management
- Native mobile app using the same REST API

---

## 👩‍💻 Author

**Kavya S Patil**
GitHub: [@kavyashreepatil52](https://github.com/kavyashreepatil52)

⭐ If you like this project, please give it a star!
