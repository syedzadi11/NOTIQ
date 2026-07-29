from marshmallow import Schema, fields, validate, validates, ValidationError
import re

class RegisterSchema(Schema):
    username = fields.Str(
        required=True,
        validate=validate.Length(min=3, max=120, error="Username must be between 3 and 120 characters!")
    )
    password = fields.Str(
        required=True,
        validate=[
            validate.Length(min=6, error="Password must be at least 6 characters!"),
            validate.Regexp(r'(?=.*[A-Z])', error="Password must contain at least one uppercase letter!"),
            validate.Regexp(r'(?=.*[0-9])', error="Password must contain at least one number!"),
            validate.Regexp(r'(?=.*[!@#$%^&*])', error="Password must contain at least one special character!")
        ]
    )

class LoginSchema(Schema):
    username = fields.Str(required=True)
    password = fields.Str(required=True)