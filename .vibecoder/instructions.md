# VibeCoder AI Implementation Instructions

Welcome, AI Builder! To maintain the stability, compatibility, and deployability of this codebase, you **must** adhere strictly to the following implementation guidelines.

---

## 1. What NOT to Touch or Disturb (Default Constraints)

* **Health Check Endpoint**: Do **NOT** remove, rename, or modify the `@app.get("/health")` endpoint in `backend/main.py`. The deployment orchestrator relies on it to verify container startup success.
* **Standard Ports**: Do **NOT** change the default ports:
  * Frontend Vite server must stay on port `3000`.
  * Backend Uvicorn / Gunicorn server must stay on port `8000`.
* **API Base Configuration**: Do **NOT** break the baseline configuration of `frontend/src/services/api.ts`. It correctly reads `import.meta.env.VITE_API_URL` to facilitate zero-config base URL resolutions inside multi-stage deployment targets.
* **Layout Integrations**: Do **NOT** remove `MainLayout.tsx` or restructure the responsive `Header`/`Drawer` routing wrappers unless you are extending them to add new page tabs.
* **Styling Paradigm**: Do **NOT** inject Tailwind CSS or raw classes. Use **MUI System** components (`Box`, `Stack`, `Grid`, `@mui/material`) and the unified color tokens defined inside `frontend/src/theme.ts`.

---

## 2. How the Code Should Be Implemented

* **Symmetric Decoupled Structure**:
  * Frontend changes must go exclusively inside `frontend/src/`.
  * Backend changes must go exclusively inside `backend/app/`.
* **Zustand State Store**:
  * Keep all application-level states centralized in `frontend/src/store/appStore.ts`.
  * Do **NOT** import Redux, MobX, or other state managers.
* **FastAPI Router Modularization**:
  * When creating a new endpoint group, create a dedicated router module inside `backend/app/routes/`.
  * Register and export the router inside `backend/app/routes/__init__.py`.
  * Include it inside `app.include_router(...)` in `backend/main.py`.
* **Database Schema Declarations**:
  * Use SQLModel/Pydantic schemas defined under `backend/app/models/`.
  * Use the local SQLite database for development persistence (`app.db`).
