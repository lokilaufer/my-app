# User Management App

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

Эндпоинты API
GET /users — список пользователей

GET /users/<id> — пользователь по ID

POST /users — создать пользователя

Технологии
Python/Flask

SQLite

Vanilla JS

Bootstrap 5
