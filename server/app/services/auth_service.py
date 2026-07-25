from app.models.user import User
from app.extensions import db, bcrypt
from flask_jwt_extended import create_access_token


def register_user(data):
    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return {"error": "Username and password required"}, 400

    if User.query.filter_by(username=username).first():
        return {"error": "User already exists"}, 400

    hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")

    user = User(username=username, password_hash=hashed_password)
    db.session.add(user)
    db.session.commit()

    return {"message": "User registered successfully"}, 201


def login_user(data):
    username = data.get("username")
    password = data.get("password")

    user = User.query.filter_by(username=username).first()

    if not user or not bcrypt.check_password_hash(user.password_hash, password):
        return {"error": "Invalid credentials"}, 401

    token = create_access_token(identity=user.id)

    return {"access_token": token}, 200