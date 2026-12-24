import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Pin,
  Star,
  MoreVertical,
  Pencil,
  Eraser,
  Archive,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { formatNoteTime, getNoteColorMeta } from '../services/notesApi';
import './NoteCard.css';

export default function NoteCard({
  note,
  viewMode = 'grid',
  onEdit,
  onTogglePin,
  onToggleFavorite,
  onToggleArchive,
  onErase,
  onDelete,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const colorMeta = getNoteColorMeta(note.color);
  const timeLabel = formatNoteTime(note.updatedAt || note.createdAt);
  const lines = (note.content || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  useEffect(() => {
    if (!menuOpen) return;
    function handleOutsideClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [menuOpen]);

  const handleAction = (e, callback) => {
    e.stopPropagation();
    setMenuOpen(false);
    callback(note);
  };

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className={`note-card ${viewMode === 'list' ? 'note-card-list' : ''}`}
      onClick={() => onEdit(note)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onEdit(note);
        }
      }}
    >
      <div
        className="note-card-band"
        style={{ backgroundColor: colorMeta.header, color: colorMeta.text }}
      >
        <div className="note-card-title-wrap">
          {note.isPinned && (
            <span className="note-pin-indicator" title="Pinned note">
              <Pin size={12} strokeWidth={2.3} />
            </span>
          )}
          <h3 className="note-card-title">{note.title}</h3>
        </div>

        <div className="note-card-controls" onClick={(e) => e.stopPropagation()}>
          <span className="note-card-time">{timeLabel}</span>

          {!note.isArchived && (
            <button
              type="button"
              className={`note-icon-btn ${note.isFavorite ? 'is-favorite' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(note);
              }}
              aria-label={note.isFavorite ? 'Remove favorite' : 'Add favorite'}
            >
              <Star
                size={14}
                strokeWidth={2}
                fill={note.isFavorite ? 'currentColor' : 'none'}
              />
            </button>
          )}

          <div className="note-menu-wrap" ref={menuRef}>
            <button
              type="button"
              className="note-icon-btn"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((prev) => !prev);
              }}
              aria-label="Note options"
              aria-expanded={menuOpen}
            >
              <MoreVertical size={15} />
            </button>

            {menuOpen && (
              <div className="note-dropdown" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  onClick={(e) => handleAction(e, onEdit)}
                >
                  <Pencil size={14} />
                  <span>Edit</span>
                </button>

                {onErase && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={(e) => handleAction(e, onErase)}
                  >
                    <Eraser size={14} />
                    <span>Erase text</span>
                  </button>
                )}

                {!note.isArchived && (
                  <>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={(e) => handleAction(e, onTogglePin)}
                    >
                      <Pin size={14} />
                      <span>{note.isPinned ? 'Unpin' : 'Pin Note'}</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={(e) => handleAction(e, onToggleFavorite)}
                    >
                      <Star size={14} />
                      <span>{note.isFavorite ? 'Unstar' : 'Favorite'}</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  role="menuitem"
                  onClick={(e) => handleAction(e, onToggleArchive)}
                >
                  {note.isArchived ? <RotateCcw size={14} /> : <Archive size={14} />}
                  <span>{note.isArchived ? 'Restore' : 'Archive'}</span>
                </button>

                <div className="note-dropdown-divider" />

                <button
                  type="button"
                  role="menuitem"
                  className="note-dropdown-danger"
                  onClick={(e) => handleAction(e, onDelete)}
                >
                  <Trash2 size={14} />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="note-card-body">
        {lines.length > 0 ? (
          lines.slice(0, viewMode === 'list' ? 1 : 3).map((line, i) => (
            <div key={i} className="note-card-line">
              {line}
            </div>
          ))
        ) : (
          <div className="note-card-line note-card-line-empty">
            Empty page — click to write
          </div>
        )}

        <button
          type="button"
          className="note-lime-btn"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(note);
          }}
          title="Edit note"
          aria-label={`Edit ${note.title}`}
        >
          <Pencil size={13} strokeWidth={2.2} />
        </button>
      </div>
    </motion.article>
  );
}
