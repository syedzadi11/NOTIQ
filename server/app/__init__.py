# from flask import Flask
# from app.exceptions.handlers import register_error_handlers
# from .extensions import db, migrate, jwt, bcrypt, cors, limiter
# from .config import Config
# from app.routes import api_bp

# def create_app():
#     app = Flask(__name__)
#     app.config.from_object(Config)

#     db.init_app(app)
#     migrate.init_app(app, db)
#     jwt.init_app(app)
#     bcrypt.init_app(app)
#     cors.init_app(app, origins=["http://localhost:5173"])
#     limiter.init_app(app)
#     register_error_handlers(app)

#     app.register_blueprint(api_bp, url_prefix="/api")

#     return app




from flask import Flask
from datetime import timedelta
from app.exceptions.handlers import register_error_handlers
from .extensions import db, migrate, jwt, bcrypt, cors, limiter
from .config import Config
from app.routes import api_bp

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(minutes=15)
    app.config["JWT_REFRESH_TOKEN_EXPIRES"] = timedelta(days=7)

    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    bcrypt.init_app(app)
    cors.init_app(app, origins=["http://localhost:5173"])
    limiter.init_app(app)
    register_error_handlers(app)

    app.register_blueprint(api_bp, url_prefix="/api")

    return app