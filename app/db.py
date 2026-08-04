"""Database layer — SQLAlchemy engine, session, and table creation.

DATABASE_URL is authoritative: the platform provisions a real Postgres schema
per project and the container entrypoint exports it into the environment before
the app boots. The sqlite fallback is only for local dev when the var is unset.
"""

import os

from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./app.db")

# SQLAlchemy expects the postgresql:// dialect form.
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, pool_pre_ping=True, connect_args=connect_args)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
Base = declarative_base()


def get_db():
    """FastAPI dependency yielding a scoped Session."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db() -> None:
    """Create every ORM table. Import all model modules first so they register
    on ``Base`` before ``create_all`` — otherwise their tables are skipped and
    the database stays empty."""
    from app import models  # noqa: F401 — registers models on Base

    Base.metadata.create_all(bind=engine)
