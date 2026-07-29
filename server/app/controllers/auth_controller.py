# from flask import request, jsonify
# from app.services.auth_service import register_user, login_user
# from app.extensions import limiter


# @limiter.limit("5 per minute")
# def register_controller():
#     data = request.get_json()
#     response, status = register_user(data)
#     return jsonify(response), status


# @limiter.limit("5 per minute")
# def login_controller():
#     data = request.get_json()
#     response, status = login_user(data)
#     return jsonify(response), status



from flask import request, jsonify
from app.services.auth_service import register_user, login_user
from app.extensions import limiter
from flask_jwt_extended import jwt_required, get_jwt_identity, create_access_token


@limiter.limit("5 per minute")
def register_controller():
    data = request.get_json()
    response, status = register_user(data)
    return jsonify(response), status


@limiter.limit("5 per minute")
def login_controller():
    data = request.get_json()
    response, status = login_user(data)
    return jsonify(response), status


@jwt_required(refresh=True)
def refresh_controller():
    current_user = get_jwt_identity()
    new_access_token = create_access_token(identity=current_user)
    return jsonify({"access_token": new_access_token}), 200