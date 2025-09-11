from datetime import datetime
from src.utils.shared.db.base import Base, db

class StateSnapshot(Base):
    __tablename__ = "state_snapshot"

    device_id = db.Column(
        db.String,
        db.ForeignKey("device.device_id", ondelete="CASCADE"),
        primary_key=True
    )

    updated_at = db.Column(
        db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )

    data = db.Column(db.Text, nullable=False)
