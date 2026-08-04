"""Note SQLAlchemy model — id, title, body, created_at, updated_at."""

from datetime import datetime

from app.db import Base
from sqlalchemy import Column, DateTime, Integer, String, Text


class Note(Base):
    __tablename__ = "notes"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(500), nullable=False, default="")
    body = Column(Text, nullable=False, default="")
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(
        DateTime,
        nullable=False,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
    )
