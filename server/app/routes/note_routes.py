from flask import Blueprint
from app.controllers.note_controller import (
    create_note_controller,
    get_notes_controller,
    get_note_controller,
    update_note_controller,
    delete_note_controller
)

note_bp = Blueprint("notes", __name__)

note_bp.route("/notes", methods=["POST"])(create_note_controller)
note_bp.route("/notes", methods=["GET"])(get_notes_controller)
note_bp.route("/notes/<string:note_id>", methods=["GET"])(get_note_controller)
note_bp.route("/notes/<string:note_id>", methods=["PUT"])(update_note_controller)
note_bp.route("/notes/<string:note_id>", methods=["DELETE"])(delete_note_controller)