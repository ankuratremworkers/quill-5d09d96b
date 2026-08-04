// Mock data shaped to the API contract. Stores read from mockData.endpoints
// via dataSource.resolve() until the real backend is live.

const now = new Date();
const isoMinusMinutes = (m: number): string =>
  new Date(now.getTime() - m * 60 * 1000).toISOString();

const sampleNotes = [
  {
    id: 1,
    title: 'Welcome to Quill',
    body:
      "This is a simple, calm place to write.\n\n" +
      "• Click 'New note' in the top-left to start a fresh note.\n" +
      "• Your changes save automatically — no Save button.\n" +
      "• Delete a note from the list with the trash icon.\n\n" +
      "That's the whole app.",
    created_at: isoMinusMinutes(60 * 24 * 2),
    updated_at: isoMinusMinutes(3)
  },
  {
    id: 2,
    title: 'Ideas',
    body: 'A quiet spot to jot things down before they slip away.',
    created_at: isoMinusMinutes(60 * 24),
    updated_at: isoMinusMinutes(60 * 5)
  },
  {
    id: 3,
    title: '',
    body: 'A note without a title still shows up in the list as "Untitled".',
    created_at: isoMinusMinutes(60 * 48),
    updated_at: isoMinusMinutes(60 * 24)
  }
];

export const mockData = {
  models: {
    Note: sampleNotes
  },
  endpoints: {
    'GET /api/notes': sampleNotes,
    'POST /api/notes': sampleNotes[0],
    'GET /api/notes/{id}': sampleNotes[0],
    'PUT /api/notes/{id}': sampleNotes[0],
    'DELETE /api/notes/{id}': { success: true }
  }
} as const;

export type MockData = typeof mockData;
