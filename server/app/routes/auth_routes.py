# from flask import Blueprint
# from app.controllers.auth_controller import register_controller, login_controller

# auth_bp = Blueprint("auth", __name__)

# auth_bp.route("/auth/register", methods=["POST"])(register_controller)
# auth_bp.route("/auth/login", methods=["POST"])(login_controller)



from flask import Blueprint
from app.controllers.auth_controller import register_controller, login_controller, refresh_controller

auth_bp = Blueprint("auth", __name__)

auth_bp.route("/auth/register", methods=["POST"])(register_controller)
auth_bp.route("/auth/login", methods=["POST"])(login_controller)
auth_bp.route("/auth/refresh", methods=["POST"])(refresh_controller)