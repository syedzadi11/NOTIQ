# import uuid
# from datetime import datetime
# from app .extensions import db


# class Note(db.Model):
#     __tablename__ = "notes"

#     id = db.Column(db.String(36), primary_key = True, default = lambda: str(uuid.uuid4()))
#     title = db.Column(db.String(200), nullable = False)
#     content = db.Column(db.Text, nullable = False)
#     is_pinned = db.Column(db.Boolean, default=False, nullable=False)

#     user_id = db.Column(db.String(36), db.ForeignKey("users.id"), nullable=False)

#     created_at = db.Column(db.DateTime, default = datetime.utcnow)
#     updated_at = db.Column(db.DateTime, default = datetime.utcnow, onupdate = datetime.utcnow
#     )

#     def __repr__(self):
#         return f"<Note{self.title}>"






import uuid
from datetime import datetime
from app.extensions import db
from app.models.tag import note_tags

class Note(db.Model):
    __tablename__ = "notes"

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title = db.Column(db.String(200), nullable=False)
    content = db.Column(db.Text, nullable=False)
    is_pinned = db.Column(db.Boolean, default=False, nullable=False)

    user_id = db.Column(db.String(36), db.ForeignKey("users.id"), nullable=False)

    tags = db.relationship('Tag', secondary=note_tags, backref='notes', lazy=True)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<Note {self.title}>"