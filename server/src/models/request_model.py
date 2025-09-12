import uuid
from datetime import datetime
from ..utils.shared.db.base import db  

class Request(db.Model):
    __tablename__ = "requests"
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    type = db.Column(db.String(20), nullable=False)                 # summary|question|quiz|flashcards
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    status = db.Column(db.String(20), nullable=False, default="pending")