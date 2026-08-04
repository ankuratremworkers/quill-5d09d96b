# Quill — Simple Notes App

## What we're building
A clean, minimal notes app. You can create a note, edit it, and delete it. Notes are listed with the most recent first, and each note has a title and body. That's the whole app — no folders, no tags, no sharing.

## How it works for the user
1. Land on a two-pane screen: a list of notes on the left, an editor on the right.
2. Click **New note** → an empty note opens in the editor, ready to type.
3. Edit title/body → changes auto-save after a short pause (debounced), so there's no Save button to think about.
4. Delete a note from the list (with a small confirm).
5. Refresh the page — everything is still there.

## Key decisions (and why)
- **No login for the MVP.** The user asked for "simple". Adding auth doubles the surface area for something they may just want to try. Notes are shared across anyone using the deployed URL — fine for a personal demo, and easy to add auth later.
- **Auto-save instead of a Save button.** One less thing for the user to remember, and it matches how modern notes apps (Apple Notes, Notion) already behave.
- **SQLite for storage.** Simple, file-based, zero setup, survives restarts on the deployed server. No database server to run.
- **Sort by most-recently-updated.** The note you were just working on stays at the top of the list.

## Screens
- **Notes page** (single screen): left column = list of notes (title + snippet + updated time), right column = editor (title input + body textarea).
- Empty state when there are no notes: a friendly "Create your first note" call to action.

## Data model
`Note`:
- `id` (int, primary key)
- `title` (string, may be empty — we'll show "Untitled" in the list)
- `body` (text)
- `created_at` (datetime)
- `updated_at` (datetime, refreshed on every save)

## API (FastAPI)
- `GET /notes` — list all notes, most-recently-updated first
- `POST /notes` — create a new note (returns the note with its id)
- `GET /notes/{id}` — fetch one note
- `PUT /notes/{id}` — update title/body (updates `updated_at`)
- `DELETE /notes/{id}` — delete a note
- `GET /health` — health check for the deploy

## Tech
- **Backend:** FastAPI + SQLAlchemy + SQLite. Pydantic schemas for request/response.
- **Frontend:** React + Vite + a light MUI setup for controls. Axios for the API. Debounced auto-save (~600ms).
- **Deploy:** Backend and frontend deployed to the platform.

## Look & feel
Clean, calm, off-white background, generous spacing, one accent color (soft indigo). Inter font. Nothing flashy — it should feel like a place you'd actually want to write.

## Out of scope for MVP
- Auth / multiple users
- Tags, folders, search
- Markdown rendering, attachments
- Sharing / export

## Scope
**Depth: MVP** — the smallest thing someone could actually use.
- The core flow end to end, with real persistence.
- Authentication ONLY if the app is meaningless without it (anything per-user).
- Handle the error and empty states a real user hits on the main flow.
- Tests only for the core logic, not for the UI.
- Skip admin panels, settings, exports and analytics unless asked for.
