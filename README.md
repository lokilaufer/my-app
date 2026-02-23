# User Management App

![Python](https://img.shields.io/badge/Python-3.8+-blue?logo=python)
![Flask](https://img.shields.io/badge/Flask-2.3.3-black?logo=flask)
![SQLite](https://img.shields.io/badge/SQLite-3-blue?logo=sqlite)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-purple?logo=bootstrap)
![License](https://img.shields.io/badge/license-MIT-green)

Flask + Vanilla JS приложение для управления пользователями.

## Запуск

### Бэкенд
```bash
cd backend
pip install flask flask-sqlalchemy flask-cors
python app.py
Сервер: http://localhost:5000

### Фронтэнд
Открыть frontend/index.html в браузере

📡 API Эндпоинты
GET /users — список пользователей

GET /users/<id> — пользователь по ID

POST /users — создать пользователя

