

from flask import jsonify, request
from app.extensions import db
from app.models import Note
from app.models.tag import Tag
from app.schemas.note_schema import NoteSchema
from marshmallow import ValidationError, EXCLUDE

note_schema = NoteSchema()
notes_schema = NoteSchema(many=True)

def create_note_service(data, user_id):
    try:
        validated_data = note_schema.load(data, unknown=EXCLUDE)
    except ValidationError as err:
        return jsonify({"error": err.messages}), 400

    title = validated_data.get("title")
    content = validated_data.get("content")
    tag_names = data.get("tags", [])

    note = Note(title=title, content=content, user_id=user_id)

    for tag_name in tag_names:
        tag = Tag.query.filter_by(name=tag_name).first()
        if not tag:
            tag = Tag(name=tag_name)
            db.session.add(tag)
        note.tags.append(tag)

    db.session.add(note)
    db.session.commit()
    return jsonify(note_schema.dump(note)), 201
# def create_note_service(data, user_id):
#     try:
#         validated_data = note_schema.load(data)
#     except ValidationError as err:
#         return jsonify({"error": err.messages}), 400

#     title = validated_data.get("title")
#     content = validated_data.get("content")
#     tag_names = data.get("tags", [])

#     note = Note(title=title, content=content, user_id=user_id)

#     for tag_name in tag_names:
#         tag = Tag.query.filter_by(name=tag_name).first()
#         if not tag:
#             tag = Tag(name=tag_name)
#             db.session.add(tag)
#         note.tags.append(tag)

#     db.session.add(note)
#     db.session.commit()
#     return jsonify(note_schema.dump(note)), 201


def get_notes_service(user_id):
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)

    notes = Note.query.filter_by(user_id=user_id).paginate(
        page=page, per_page=per_page, error_out=False
    )

    return jsonify({
        'notes': notes_schema.dump(notes.items),
        'total': notes.total,
        'pages': notes.pages,
        'current_page': notes.page,
        'has_next': notes.has_next,
        'has_prev': notes.has_prev
    }), 200


def get_note_service(note_id, user_id):
    note = Note.query.filter_by(id=note_id, user_id=user_id).first()
    if not note:
        return jsonify({"error": "Note not found"}), 404
    return jsonify(note_schema.dump(note)), 200


def update_note_service(note_id, data, user_id):
    note = Note.query.filter_by(id=note_id, user_id=user_id).first()
    if not note:
        return jsonify({"error": "Note not found"}), 404

    title = data.get("title")
    content = data.get("content")
    is_pinned = data.get("is_pinned")
    tag_names = data.get("tags")

    if title:
        note.title = title
    if content:
        note.content = content
    if is_pinned is not None:
        note.is_pinned = is_pinned
    if tag_names is not None:
        note.tags = []
        for tag_name in tag_names:
            tag = Tag.query.filter_by(name=tag_name).first()
            if not tag:
                tag = Tag(name=tag_name)
                db.session.add(tag)
            note.tags.append(tag)

    db.session.commit()
    return jsonify(note_schema.dump(note)), 200


def delete_note_service(note_id, user_id):
    note = Note.query.filter_by(id=note_id, user_id=user_id).first()
    if not note:
        return jsonify({"error": "Note not found"}), 404

    db.session.delete(note)
    db.session.commit()
    return jsonify({"message": "Note deleted successfully"}), 200