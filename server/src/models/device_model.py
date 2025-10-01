from datetime import datetime
from src.utils.shared.db.base import Base, db

class Device(Base):
    __tablename__ = "device"

    device_id = db.Column(db.String, primary_key=True)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    app_version = db.Column(db.String)