from flask import jsonify
from werkzeug.exceptions import HTTPException
from sqlalchemy.exc import IntegrityError


def register_error_handlers(app):

    @app.errorhandler(HTTPException)
    def handle_http_exception(e):
        return jsonify({
            "error": e.name,
            "message": e.description
        }), e.code


    @app.errorhandler(IntegrityError)
    def handle_db_error(e):
        return jsonify({
            "error": "Database Error",
            "message": "Invalid or missing data"
        }), 400


    @app.errorhandler(Exception)
    def handle_general_error(e):
        return jsonify({
            "error": "Server Error",
            "message": str(e)
        }), 500