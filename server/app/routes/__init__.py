from flask import Blueprint


api_bp = Blueprint("api", __name__)

from .note_routes import note_bp
from .auth_routes import auth_bp

api_bp.register_blueprint(note_bp)
api_bp.register_blueprint(auth_bp)