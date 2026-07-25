from flask import request, jsonify
from app.services.auth_service import register_user, login_user


def register_controller():
    data = request.get_json()
    response, status = register_user(data)
    return jsonify(response), status


def login_controller():
    data = request.get_json()
    response, status = login_user(data)
    return jsonify(response), status