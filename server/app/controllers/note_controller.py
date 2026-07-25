from flask import request
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.note_service import (
    create_note_service,
    get_notes_service,
    get_note_service,
    update_note_service,
    delete_note_service
)

@jwt_required()
def create_note_controller():
    data = request.get_json()
    current_user_id = get_jwt_identity()
    return create_note_service(data, current_user_id)


@jwt_required()
def get_notes_controller():
    current_user_id = get_jwt_identity()
    return get_notes_service(current_user_id)


@jwt_required()
def get_note_controller(note_id):
    current_user_id = get_jwt_identity()
    return get_note_service(note_id, current_user_id)



@jwt_required()
def update_note_controller(note_id):
    data = request.get_json()
    current_user_id = get_jwt_identity()
    return update_note_service(note_id, data, current_user_id)



@jwt_required()
def delete_note_controller(note_id):
    current_user_id = get_jwt_identity()
    return delete_note_service(note_id, current_user_id)
