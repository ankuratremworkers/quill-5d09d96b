"""Pydantic schemas for Note resources."""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class NoteCreate(BaseModel):
    title: str = Field(default="", max_length=500)
    body: str = Field(default="")


class NoteUpdate(BaseModel):
    title: Optional[str] = Field(default=None, max_length=500)
    body: Optional[str] = None


class NoteOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    body: str
    created_at: datetime
    updated_at: datetime
