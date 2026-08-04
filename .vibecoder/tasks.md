# Tasks

- [x] backend: Note SQLAlchemy model (id, title, body, created_at, updated_at) with SQLite
- [x] backend: Pydantic schemas for NoteCreate, NoteUpdate, NoteOut
- [x] backend: GET /notes list endpoint sorted by updated_at desc
- [x] backend: POST /notes create endpoint
- [x] backend: GET /notes/{id} retrieve endpoint (404 if missing)
- [x] backend: PUT /notes/{id} update endpoint (refresh updated_at)
- [x] backend: DELETE /notes/{id} delete endpoint
- [x] backend: GET /health endpoint and CORS setup
- [x] frontend: React + Vite scaffold with MUI theme (indigo accent, Inter)
- [x] frontend: API client (axios) with typed calls for notes CRUD
- [x] frontend: two-pane Notes page — list on left, editor on right
- [x] frontend: New note button + empty state
- [x] frontend: debounced auto-save on title/body edits (~600ms)
- [x] frontend: delete note with confirmation dialog
- [x] frontend: show relative updated time and 'Untitled' fallback in list
- [x] verify: end-to-end smoke test — create, edit (auto-save), reload, delete
