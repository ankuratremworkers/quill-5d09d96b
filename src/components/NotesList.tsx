// Sidebar list of notes: title, body snippet, relative updated time,
// selection highlight, and a hover-revealed delete button per row.

import { useState } from 'react';
import {
  Box,
  IconButton,
  List,
  ListItemButton,
  Skeleton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import type { Note } from '../services/notesApi';
import { relativeTime } from '../utils/time';

interface Props {
  notes: Note[];
  selectedId: number | null;
  loading: boolean;
  onSelect: (id: number) => void;
  onDeleteRequest: (id: number) => void;
}

function snippet(body: string): string {
  const trimmed = body.trim().replace(/\s+/g, ' ');
  if (!trimmed) return 'No additional text';
  return trimmed.length > 90 ? trimmed.slice(0, 90) + '…' : trimmed;
}

export default function NotesList({
  notes,
  selectedId,
  loading,
  onSelect,
  onDeleteRequest
}: Props) {
  const [hoverId, setHoverId] = useState<number | null>(null);

  if (loading && notes.length === 0) {
    return (
      <Box sx={{ px: 1, py: 1 }}>
        {[0, 1, 2, 3].map((i) => (
          <Box key={i} sx={{ px: 1.5, py: 1.25 }}>
            <Skeleton variant="text" width="60%" height={22} />
            <Skeleton variant="text" width="90%" height={18} />
            <Skeleton variant="text" width="30%" height={16} />
          </Box>
        ))}
      </Box>
    );
  }

  if (notes.length === 0) {
    return (
      <Box
        sx={{
          px: 3,
          py: 6,
          textAlign: 'center',
          color: 'text.secondary'
        }}
      >
        <Typography variant="body2">No notes yet.</Typography>
        <Typography variant="caption">
          Click <b>New note</b> to create your first one.
        </Typography>
      </Box>
    );
  }

  return (
    <List sx={{ py: 1 }} disablePadding>
      {notes.map((note) => {
        const isSelected = note.id === selectedId;
        const isHover = hoverId === note.id;
        const title = note.title.trim() || 'Untitled';
        return (
          <ListItemButton
            key={note.id}
            selected={isSelected}
            onClick={() => onSelect(note.id)}
            onMouseEnter={() => setHoverId(note.id)}
            onMouseLeave={() => setHoverId((h) => (h === note.id ? null : h))}
            sx={{
              alignItems: 'flex-start',
              px: 1.5,
              py: 1.25,
              mb: 0.25
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ mb: 0.25 }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    color: note.title.trim() ? 'text.primary' : 'text.secondary',
                    fontStyle: note.title.trim() ? 'normal' : 'italic'
                  }}
                >
                  {title}
                </Typography>
                <Tooltip title="Delete note">
                  <IconButton
                    size="small"
                    aria-label={`Delete "${title}"`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteRequest(note.id);
                    }}
                    sx={{
                      opacity: isHover || isSelected ? 1 : 0,
                      transition: 'opacity 120ms ease',
                      color: 'text.secondary',
                      '&:hover': { color: 'error.main' }
                    }}
                  >
                    <DeleteOutlineIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                </Tooltip>
              </Stack>
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  mb: 0.5
                }}
              >
                {snippet(note.body)}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {relativeTime(note.updated_at)}
              </Typography>
            </Box>
          </ListItemButton>
        );
      })}
    </List>
  );
}
