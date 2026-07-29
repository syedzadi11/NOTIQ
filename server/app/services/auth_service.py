

# from flask import jsonify
# from app.extensions import db, bcrypt
# from app.models.user import User
# from app.schemas.auth_schema import RegisterSchema, LoginSchema
# from flask_jwt_extended import create_access_token
# from marshmallow import ValidationError

# register_schema = RegisterSchema()
# login_schema = LoginSchema()

# def register_user(data):
#     try:
#         validated_data = register_schema.load(data)
#     except ValidationError as err:
#         return {"error": err.messages}, 400

#     username = validated_data.get("username")
#     password = validated_data.get("password")

#     if User.query.filter_by(username=username).first():
#         return {"error": "Username already exists!"}, 409

#     hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")
#     user = User(username=username, password_hash=hashed_password)

#     db.session.add(user)
#     db.session.commit()

#     return {"message": "User registered successfully!"}, 201


# def login_user(data):
#     try:
#         validated_data = login_schema.load(data)
#     except ValidationError as err:
#         return {"error": err.messages}, 400

#     username = validated_data.get("username")
#     password = validated_data.get("password")

#     user = User.query.filter_by(username=username).first()

#     if not user or not bcrypt.check_password_hash(user.password_hash, password):
#         return {"error": "Invalid username or password!"}, 401

#     access_token = create_access_token(identity=str(user.id))
#     return {"access_token": access_token}, 200





from flask import jsonify
from app.extensions import db, bcrypt
from app.models.user import User
from app.schemas.auth_schema import RegisterSchema, LoginSchema
from flask_jwt_extended import create_access_token, create_refresh_token
from marshmallow import ValidationError

register_schema = RegisterSchema()
login_schema = LoginSchema()

def register_user(data):
    try:
        validated_data = register_schema.load(data)
    except ValidationError as err:
        return {"error": err.messages}, 400

    username = validated_data.get("username")
    password = validated_data.get("password")

    if User.query.filter_by(username=username).first():
        return {"error": "Username already exists!"}, 409

    hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")
    user = User(username=username, password_hash=hashed_password)

    db.session.add(user)
    db.session.commit()

    return {"message": "User registered successfully!"}, 201


def login_user(data):
    try:
        validated_data = login_schema.load(data)
    except ValidationError as err:
        return {"error": err.messages}, 400

    username = validated_data.get("username")
    password = validated_data.get("password")

    user = User.query.filter_by(username=username).first()

    if not user or not bcrypt.check_password_hash(user.password_hash, password):
        return {"error": "Invalid username or password!"}, 401

    access_token = create_access_token(identity=str(user.id))
    refresh_token = create_refresh_token(identity=str(user.id))

    return {
        "access_token": access_token,
        "refresh_token": refresh_token
    }, 200