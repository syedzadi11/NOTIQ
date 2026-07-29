# from marshmallow import Schema, fields, validate

# class TagSchema(Schema):
#     id = fields.Str(dump_only=True)
#     name = fields.Str()

# class NoteSchema(Schema):
#     id = fields.Str(dump_only=True)
#     title = fields.Str(
#         required=True,
#         validate=validate.Length(min=1, max=200, error="Title must be between 1 and 200 characters!")
#     )
#     content = fields.Str(
#         required=True,
#         validate=validate.Length(min=1, error="Content cannot be empty!")
#     )
#     is_pinned = fields.Bool(load_default=False)
#     tags = fields.List(fields.Str(), load_default=[])
#     created_at = fields.DateTime(dump_only=True)
#     updated_at = fields.DateTime(dump_only=True)


# ====================================================================

# from marshmallow import Schema, fields, validate

# class TagSchema(Schema):
#     id = fields.Str(dump_only=True)
#     name = fields.Str()

# class NoteSchema(Schema):
#     id = fields.Str(dump_only=True)
#     title = fields.Str(
#         required=True,
#         validate=validate.Length(min=1, max=200, error="Title must be between 1 and 200 characters!")
#     )
#     content = fields.Str(
#         required=True,
#         validate=validate.Length(min=1, error="Content cannot be empty!")
#     )
#     is_pinned = fields.Bool(load_default=False)
#     tags = fields.List(fields.Nested(TagSchema), dump_only=True)
#     created_at = fields.DateTime(dump_only=True)
#     updated_at = fields.DateTime(dump_only=True)

#     ==================================================================




from marshmallow import Schema, fields, validate

class TagSchema(Schema):
    id = fields.Str(dump_only=True)
    name = fields.Str()

class NoteSchema(Schema):
    id = fields.Str(dump_only=True)
    title = fields.Str(
        required=True,
        validate=validate.Length(min=1, max=200, error="Title must be between 1 and 200 characters!")
    )
    content = fields.Str(
        required=True,
        validate=validate.Length(min=1, error="Content cannot be empty!")
    )
    is_pinned = fields.Bool(load_default=False)
    tags = fields.List(fields.Nested(TagSchema), dump_only=True)
    created_at = fields.DateTime(dump_only=True)
    updated_at = fields.DateTime(dump_only=True)