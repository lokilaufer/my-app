from flask import Flask, jsonify, request
from flask_cors import CORS
from models import db, User
from database import init_db

app = Flask(__name__)
CORS(app)  # Разрешаем запросы с фронтенда

# Конфигурация базы данных
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///users.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)
init_db(app)

# ---------- Эндпоинты ----------

@app.route('/users', methods=['GET'])
def get_users():
    """Возвращает список всех пользователей"""
    users = User.query.all()
    return jsonify([user.to_dict() for user in users])

@app.route('/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    """Возвращает пользователя по ID"""
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'Пользователь не найден'}), 404
    return jsonify(user.to_dict())

@app.route('/users', methods=['POST'])
def create_user():
    """Создаёт нового пользователя"""
    data = request.get_json()
    if not data or not data.get('name') or not data.get('email'):
        return jsonify({'error': 'Имя и email обязательны'}), 400

    # Проверка уникальности email
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email уже существует'}), 400

    user = User(name=data['name'], email=data['email'])
    db.session.add(user)
    db.session.commit()

    return jsonify(user.to_dict()), 201

if __name__ == '__main__':
    app.run(debug=True, port=5000)