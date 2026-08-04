// Zustand store for notes — list state, selection, and the CRUD actions that
// the UI calls. All API calls go through notesApi (which auto-switches from
// mocks to the live backend once /api/health responds).

import { create } from 'zustand';
import { notesApi, type Note, type NoteUpdate } from '../services/notesApi';

interface NotesState {
  notes: Note[];
  selectedId: number | null;
  loading: boolean;
  error: string | null;

  load: () => Promise<void>;
  select: (id: number | null) => void;
  createBlank: () => Promise<Note | null>;
  update: (id: number, payload: NoteUpdate) => Promise<void>;
  remove: (id: number) => Promise<void>;
}

function sortByUpdated(notes: Note[]): Note[] {
  return [...notes].sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1));
}

export const useNotesStore = create<NotesState>((set, get) => ({
  notes: [],
  selectedId: null,
  loading: false,
  error: null,

  async load() {
    set({ loading: true, error: null });
    try {
      const notes = await notesApi.list();
      const sorted = sortByUpdated(notes);
      set({ notes: sorted, loading: false });
      // Auto-select the first note if nothing is selected yet.
      const { selectedId } = get();
      if (selectedId == null && sorted.length > 0) {
        set({ selectedId: sorted[0].id });
      } else if (selectedId != null && !sorted.some((n) => n.id === selectedId)) {
        set({ selectedId: sorted[0]?.id ?? null });
      }
    } catch (err) {
      set({
        loading: false,
        error: err instanceof Error ? err.message : 'Failed to load notes'
      });
    }
  },

  select(id) {
    set({ selectedId: id });
  },

  async createBlank() {
    try {
      const note = await notesApi.create({ title: '', body: '' });
      set((s) => ({
        notes: sortByUpdated([note, ...s.notes.filter((n) => n.id !== note.id)]),
        selectedId: note.id,
        error: null
      }));
      return note;
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Failed to create note' });
      return null;
    }
  },

  async update(id, payload) {
    try {
      const updated = await notesApi.update(id, payload);
      set((s) => ({
        notes: sortByUpdated(s.notes.map((n) => (n.id === id ? updated : n))),
        error: null
      }));
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Failed to save note' });
    }
  },

  async remove(id) {
    try {
      await notesApi.remove(id);
      set((s) => {
        const notes = s.notes.filter((n) => n.id !== id);
        const selectedId =
          s.selectedId === id ? notes[0]?.id ?? null : s.selectedId;
        return { notes, selectedId, error: null };
      });
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Failed to delete note' });
    }
  }
}));
