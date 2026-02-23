from models import db, User

def init_db(app):
    with app.app_context():
        db.create_all()
        # Добавим тестовых пользователей
        if User.query.count() == 0:
            users = [
                User(name='Иван Петров', email='ivan@example.com'),
                User(name='Мария Смирнова', email='maria@example.com'),
                User(name='Алексей Иванов', email='alex@example.com')
            ]
            db.session.add_all(users)
            db.session.commit()