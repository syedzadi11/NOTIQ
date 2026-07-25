
# from flask import jsonify
# from app.extensions import db
# from app.models import Note
# from app.schemas.note_schema import NoteSchema

# note_schema = NoteSchema()
# notes_schema = NoteSchema(many=True)


# def create_note_service(data, user_id):
#     title = data.get("title")
#     content = data.get("content")

#     if not title or not content:
#         return jsonify({"error": "title and content are required"}), 400

#     note = Note(
#         title=title,
#         content=content,
#         user_id=user_id
#     )

#     db.session.add(note)
#     db.session.commit()

#     return jsonify(note_schema.dump(note)), 201


# def get_notes_service(user_id):
#     notes = Note.query.filter_by(user_id=user_id).all()
#     return jsonify(notes_schema.dump(notes)), 200


# def get_note_service(note_id, user_id):
#     note = Note.query.filter_by(id=note_id, user_id=user_id).first()

#     if not note:
#         return jsonify({"error": "Note not found"}), 404

#     return jsonify(note_schema.dump(note)), 200


# def update_note_service(note_id, data, user_id):
#     note = Note.query.filter_by(id=note_id, user_id=user_id).first()

#     if not note:
#         return jsonify({"error": "Note not found"}), 404

#     title = data.get("title")
#     content = data.get("content")
#     is_pinned = data.get("is_pinned")

#     if title:
#         note.title = title
#     if content:
#         note.content = content
#     if is_pinned is not None:
#         note.is_pinned = is_pinned

#     db.session.commit()

#     return jsonify(note_schema.dump(note)), 200


# def delete_note_service(note_id, user_id):
#     note = Note.query.filter_by(id=note_id, user_id=user_id).first()

#     if not note:
#         return jsonify({"error": "Note not found"}), 404

#     db.session.delete(note)
#     db.session.commit()

#     return jsonify({"message": "Note deleted successfully"}), 200






from flask import jsonify
from app.extensions import db
from app.models import Note
from app.models.tag import Tag
from app.schemas.note_schema import NoteSchema

note_schema = NoteSchema()
notes_schema = NoteSchema(many=True)


def create_note_service(data, user_id):
    title = data.get("title")
    content = data.get("content")
    tag_names = data.get("tags", [])

    if not title or not content:
        return jsonify({"error": "title and content are required"}), 400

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


def get_notes_service(user_id):
    notes = Note.query.filter_by(user_id=user_id).all()
    return jsonify(notes_schema.dump(notes)), 200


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