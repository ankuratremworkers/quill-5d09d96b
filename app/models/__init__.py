"""ORM models — imported by app.db.init_db so tables are created on startup."""

from app.models.note import Note

__all__ = ["Note"]
