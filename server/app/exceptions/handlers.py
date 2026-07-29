from flask import jsonify
from werkzeug.exceptions import HTTPException
from sqlalchemy.exc import IntegrityError, OperationalError
from marshmallow import ValidationError


def register_error_handlers(app):

    @app.errorhandler(HTTPException)
    def handle_http_exception(e):
        return jsonify({
            "error": e.name,
            "message": e.description
        }), e.code

    @app.errorhandler(ValidationError)
    def handle_validation_error(e):
        return jsonify({
            "error": "Validation Error",
            "message": e.messages
        }), 400

    @app.errorhandler(IntegrityError)
    def handle_db_integrity_error(e):
        return jsonify({
            "error": "Database Error",
            "message": "Data already exists or invalid reference"
        }), 409

    @app.errorhandler(OperationalError)
    def handle_db_operational_error(e):
        return jsonify({
            "error": "Database Error",
            "message": "Database connection failed"
        }), 503

    @app.errorhandler(404)
    def handle_not_found(e):
        return jsonify({
            "error": "Not Found",
            "message": "The requested resource does not exist"
        }), 404

    @app.errorhandler(405)
    def handle_method_not_allowed(e):
        return jsonify({
            "error": "Method Not Allowed",
            "message": "This HTTP method is not allowed for this endpoint"
        }), 405

    @app.errorhandler(429)
    def handle_rate_limit(e):
        return jsonify({
            "error": "Too Many Requests",
            "message": "Rate limit exceeded. Please try again later."
        }), 429

    @app.errorhandler(Exception)
    def handle_general_error(e):
        return jsonify({
            "error": "Server Error",
            "message": "An unexpected error occurred"
        }), 500