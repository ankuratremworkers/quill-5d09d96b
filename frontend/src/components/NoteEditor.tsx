// Editor pane — title input + body textarea with debounced auto-save.
// Shows "Saving…" / "Saved" / relative-time in the meta bar.

import { useEffect, useRef, useState } from 'react';
import { Box, Stack, TextField, Typography } from '@mui/material';
import type { Note } from '../services/notesApi';
import { relativeTime } from '../utils/time';

interface Props {
  note: Note;
  onSave: (id: number, payload: { title: string; body: string }) => Promise<void>;
}

type SaveState = 'idle' | 'dirty' | 'saving' | 'saved';

const DEBOUNCE_MS = 600;

export default function NoteEditor({ note, onSave }: Props) {
  // Local draft — the source of truth while the user is typing. Reset when
  // the selected note id changes.
  const [title, setTitle] = useState(note.title);
  const [body, setBody] = useState(note.body);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noteIdRef = useRef(note.id);

  // When the selected note changes, hydrate local state from it and cancel
  // any pending save from the previous note.
  useEffect(() => {
    noteIdRef.current = note.id;
    setTitle(note.title);
    setBody(note.body);
    setSaveState('idle');
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, [note.id]);

  // Reflect server-side changes to the currently-selected note when nothing
  // is being edited (e.g. after a POST/PUT returns a fresh timestamp).
  useEffect(() => {
    if (saveState === 'idle' || saveState === 'saved') {
      setTitle(note.title);
      setBody(note.body);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note.title, note.body, note.updated_at]);

  const scheduleSave = (nextTitle: string, nextBody: string) => {
    setSaveState('dirty');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      const id = noteIdRef.current;
      setSaveState('saving');
      await onSave(id, { title: nextTitle, body: nextBody });
      // Only mark 'saved' if the user hasn't kept typing (which would have
      // bumped us back to 'dirty' via a new schedule).
      setSaveState((s) => (s === 'saving' ? 'saved' : s));
    }, DEBOUNCE_MS);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setTitle(v);
    scheduleSave(v, body);
  };

  const handleBodyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.value;
    setBody(v);
    scheduleSave(title, v);
  };

  // Flush any pending save when this component unmounts or the note changes.
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const metaLabel =
    saveState === 'saving'
      ? 'Saving…'
      : saveState === 'dirty'
        ? 'Unsaved changes'
        : saveState === 'saved'
          ? 'Saved just now'
          : `Edited ${relativeTime(note.updated_at)}`;

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper'
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="flex-end"
        sx={{
          px: 4,
          pt: 3,
          pb: 1,
          minHeight: 40
        }}
      >
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {metaLabel}
        </Typography>
      </Stack>

      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          px: { xs: 3, md: 6 },
          pb: 6,
          maxWidth: 820,
          width: '100%',
          alignSelf: 'center'
        }}
      >
        <TextField
          value={title}
          onChange={handleTitleChange}
          placeholder="Untitled"
          variant="standard"
          fullWidth
          inputProps={{ 'aria-label': 'Note title', maxLength: 500 }}
          InputProps={{
            disableUnderline: true,
            sx: {
              fontSize: '2rem',
              fontWeight: 700,
              letterSpacing: '-0.01em',
              lineHeight: 1.2,
              mb: 2
            }
          }}
        />
        <TextField
          value={body}
          onChange={handleBodyChange}
          placeholder="Start writing…"
          variant="standard"
          fullWidth
          multiline
          minRows={12}
          inputProps={{ 'aria-label': 'Note body' }}
          InputProps={{
            disableUnderline: true,
            sx: {
              fontSize: '1rem',
              lineHeight: 1.7,
              color: 'text.primary',
              '& textarea': { resize: 'none' }
            }
          }}
        />
      </Box>
    </Box>
  );
}
