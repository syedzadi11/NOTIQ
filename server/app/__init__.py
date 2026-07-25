from flask import Flask
from app.exceptions.handlers import register_error_handlers
from .extensions import db, migrate, jwt, bcrypt, cors
from .config import Config
from app.routes import api_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    
    app.config["JWT_SECRET_KEY"] = "this-is-a-very-long-secure-secret-key-123456789"
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = False

    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    bcrypt.init_app(app)
    cors.init_app(app, origins=["http://localhost:5173"])
    register_error_handlers(app)

    app.register_blueprint(api_bp, url_prefix="/api")
   
    return app