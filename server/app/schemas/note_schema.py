
from marshmallow import Schema, fields

class TagSchema(Schema):
    id = fields.Str(dump_only=True)
    name = fields.Str()

class NoteSchema(Schema):
    id = fields.Str(dump_only=True)
    title = fields.Str(required=True)
    content = fields.Str(required=True)
    is_pinned = fields.Bool()
    tags = fields.List(fields.Nested(TagSchema), dump_only=True)
    created_at = fields.DateTime(dump_only=True)
    updated_at = fields.DateTime(dump_only=True)