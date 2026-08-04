// Typed axios client for Note CRUD, plus mock fallbacks via dataSource.resolve.
// Every store call goes through resolve(...) so the app is fully usable on
// mocks until the deployed backend answers /api/health.

import { api } from './api';
import { resolve } from './dataSource';
import { mockData } from './mockData';

export interface Note {
  id: number;
  title: string;
  body: string;
  created_at: string;
  updated_at: string;
}

export interface NoteCreate {
  title?: string;
  body?: string;
}

export interface NoteUpdate {
  title?: string;
  body?: string;
}

// A shared, in-memory store for mock mode so the app behaves like a real
// backend before deploy: create, update and delete persist across calls
// within the session.
let mockCounter = 1000;
const mockStore: Note[] = (mockData.endpoints['GET /api/notes'] as readonly Note[]).map((n) => ({
  ...n
}));

function sortByUpdated(notes: Note[]): Note[] {
  return [...notes].sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1));
}

export const notesApi = {
  async list(): Promise<Note[]> {
    return resolve(
      async () => (await api.get<Note[]>('/api/notes')).data,
      sortByUpdated(mockStore)
    );
  },

  async create(payload: NoteCreate = {}): Promise<Note> {
    const now = new Date().toISOString();
    const mockNote: Note = {
      id: ++mockCounter,
      title: payload.title ?? '',
      body: payload.body ?? '',
      created_at: now,
      updated_at: now
    };
    const created = await resolve(
      async () => (await api.post<Note>('/api/notes', payload)).data,
      mockNote
    );
    // Keep the mock store in sync so the next list() shows it.
    if (!mockStore.some((n) => n.id === created.id)) {
      mockStore.unshift(created);
    }
    return created;
  },

  async update(id: number, payload: NoteUpdate): Promise<Note> {
    const existing = mockStore.find((n) => n.id === id);
    const now = new Date().toISOString();
    const mockUpdated: Note = {
      id,
      title: payload.title ?? existing?.title ?? '',
      body: payload.body ?? existing?.body ?? '',
      created_at: existing?.created_at ?? now,
      updated_at: now
    };
    const updated = await resolve(
      async () => (await api.put<Note>(`/api/notes/${id}`, payload)).data,
      mockUpdated
    );
    const idx = mockStore.findIndex((n) => n.id === id);
    if (idx >= 0) mockStore[idx] = updated;
    return updated;
  },

  async remove(id: number): Promise<void> {
    await resolve(
      async () => {
        await api.delete(`/api/notes/${id}`);
        return { success: true } as const;
      },
      { success: true } as const
    );
    const idx = mockStore.findIndex((n) => n.id === id);
    if (idx >= 0) mockStore.splice(idx, 1);
  }
};
