"""
Quill — FastAPI entrypoint.

The deploy pipeline runs uvicorn from this file's directory, so
"from app.config import settings" resolves naturally. Routes are mounted at
/api/... at the app level; the deploy Dockerfile handles any path prefix via
uvicorn's --root-path, so we do NOT hardcode the prefix here.
"""

import os
from contextlib import asynccontextmanager

from app.config import settings
from app.db import init_db
from app.routes import notes
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(title=settings.PROJECT_NAME, version=settings.VERSION, lifespan=lifespan)

# CORS origins come from the deploy-injected CORS_ORIGINS env var (comma list of
# localhost/127.0.0.1 + the deployment base & exposed URLs). Falls back to "*"
# only if the env var is somehow empty.
_cors_origins = [o.strip() for o in os.getenv("CORS_ORIGINS", "").split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=_cors_origins or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(notes.router, prefix="/api")


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


@app.get("/api/health")
def api_health() -> dict:
    return {"status": "ok"}
