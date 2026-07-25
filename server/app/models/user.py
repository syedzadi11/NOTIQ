import uuid
from app.extensions import db

class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    username = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)

    # relationship with notes
    notes = db.relationship("Note", backref="user", lazy=True)

    def __repr__(self):
        return f"<User {self.username}>"