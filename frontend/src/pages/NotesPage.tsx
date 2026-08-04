// Two-pane Notes page: sidebar list on the left, editor on the right.
// Stacks on mobile (sidebar OR editor with a Back button).

import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Snackbar,
  Stack,
  Typography,
  useMediaQuery
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditNoteIcon from '@mui/icons-material/EditNote';
import { useNotesStore } from '../store/notesStore';
import { onBackendLiveChange } from '../services/dataSource';
import NotesList from '../components/NotesList';
import NoteEditor from '../components/NoteEditor';

const SIDEBAR_WIDTH = 320;

export default function NotesPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const notes = useNotesStore((s) => s.notes);
  const selectedId = useNotesStore((s) => s.selectedId);
  const loading = useNotesStore((s) => s.loading);
  const error = useNotesStore((s) => s.error);
  const load = useNotesStore((s) => s.load);
  const select = useNotesStore((s) => s.select);
  const createBlank = useNotesStore((s) => s.createBlank);
  const update = useNotesStore((s) => s.update);
  const remove = useNotesStore((s) => s.remove);

  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ msg: string; kind: 'success' | 'error' } | null>(null);
  // Mobile pane toggle: 'list' shows the sidebar, 'editor' shows the note.
  const [mobilePane, setMobilePane] = useState<'list' | 'editor'>('list');

  const selected = useMemo(
    () => notes.find((n) => n.id === selectedId) ?? null,
    [notes, selectedId]
  );

  // Initial load.
  useEffect(() => {
    load();
  }, [load]);

  // Refresh notes once the real backend goes live so mock data is replaced
  // with the true server state.
  useEffect(() => {
    const off = onBackendLiveChange(() => {
      load();
    });
    return () => {
      off();
    };
  }, [load]);

  // Surface store errors as toasts.
  useEffect(() => {
    if (error) setToast({ msg: error, kind: 'error' });
  }, [error]);

  const handleNew = async () => {
    const created = await createBlank();
    if (created) {
      setMobilePane('editor');
      setToast({ msg: 'New note created', kind: 'success' });
    }
  };

  const handleSelect = (id: number) => {
    select(id);
    if (isMobile) setMobilePane('editor');
  };

  const handleConfirmDelete = async () => {
    if (confirmId == null) return;
    const id = confirmId;
    setConfirmId(null);
    await remove(id);
    setToast({ msg: 'Note deleted', kind: 'success' });
    if (isMobile) setMobilePane('list');
  };

  const showSidebar = !isMobile || mobilePane === 'list';
  const showEditor = !isMobile || mobilePane === 'editor';

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        bgcolor: 'background.default',
        overflow: 'hidden'
      }}
    >
      {showSidebar && (
        <Box
          sx={{
            width: isMobile ? '100%' : SIDEBAR_WIDTH,
            flexShrink: 0,
            borderRight: isMobile ? 'none' : '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
            display: 'flex',
            flexDirection: 'column',
            height: '100%'
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{
              px: 2.5,
              py: 2,
              borderBottom: '1px solid',
              borderColor: 'divider'
            }}
          >
            <Stack direction="row" alignItems="center" spacing={1}>
              <EditNoteIcon sx={{ color: 'primary.main' }} />
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Quill
              </Typography>
            </Stack>
            <Button
              onClick={handleNew}
              variant="contained"
              size="small"
              startIcon={<AddIcon />}
              sx={{ borderRadius: 999, px: 1.75 }}
            >
              New
            </Button>
          </Stack>
          <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
            <NotesList
              notes={notes}
              selectedId={selectedId}
              loading={loading}
              onSelect={handleSelect}
              onDeleteRequest={(id) => setConfirmId(id)}
            />
          </Box>
        </Box>
      )}

      {showEditor && (
        <Box sx={{ flex: 1, minWidth: 0, position: 'relative', height: '100%' }}>
          {isMobile && (
            <IconButton
              onClick={() => setMobilePane('list')}
              aria-label="Back to notes list"
              sx={{
                position: 'absolute',
                top: 8,
                left: 8,
                zIndex: 2
              }}
            >
              <ArrowBackIcon />
            </IconButton>
          )}
          {selected ? (
            <NoteEditor
              key={selected.id}
              note={selected}
              onSave={(id, payload) => update(id, payload)}
            />
          ) : (
            <EmptyState onCreate={handleNew} />
          )}
        </Box>
      )}

      <Dialog open={confirmId != null} onClose={() => setConfirmId(null)}>
        <DialogTitle>Delete this note?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This note will be permanently removed. This can't be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setConfirmId(null)} color="inherit">
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            color="error"
            autoFocus
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={toast != null}
        autoHideDuration={2500}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        {toast ? (
          <Alert
            onClose={() => setToast(null)}
            severity={toast.kind}
            variant="filled"
            sx={{ borderRadius: 2 }}
          >
            {toast.msg}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Box>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        px: 4,
        textAlign: 'center',
        color: 'text.secondary',
        bgcolor: 'background.paper'
      }}
    >
      <EditNoteIcon sx={{ fontSize: 56, color: 'primary.main', opacity: 0.7, mb: 1.5 }} />
      <Typography variant="h5" sx={{ color: 'text.primary', mb: 0.5 }}>
        A quiet place to write
      </Typography>
      <Typography variant="body2" sx={{ mb: 3, maxWidth: 360 }}>
        Create your first note and start jotting. Your changes save automatically.
      </Typography>
      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onCreate}
        sx={{ borderRadius: 999 }}
      >
        Create your first note
      </Button>
    </Box>
  );
}
