import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Pin, Check, ImagePlus } from 'lucide-react';
import {
  NOTE_CATEGORIES,
  NOTE_COLORS,
  readImageFileAsDataUrl,
  extractPastedImages,
} from '../services/notesApi';
import './NoteEditor.css';

function NoteEditorForm({ note, folders = [], defaultColor, onClose, onSave }) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [images, setImages] = useState(Array.isArray(note?.images) ? note.images : []);
  const [folderId, setFolderId] = useState(
    note?.folderId ? String(note.folderId) : ''
  );
  const [category, setCategory] = useState(note?.category || 'Study');
  const [color, setColor] = useState(note?.color || defaultColor || 'lavender');
  const [isPinned, setIsPinned] = useState(Boolean(note?.isPinned));
  const [error, setError] = useState('');
  const [pasteHint, setPasteHint] = useState('');

  const fileInputRef = useRef(null);

  const handleImageFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;
    try {
      const parsed = await Promise.all(
        files.map((file) => readImageFileAsDataUrl(file))
      );
      setImages((prev) => [...prev, ...parsed]);
      setPasteHint(`${parsed.length} image attached`);
      window.setTimeout(() => setPasteHint(''), 1800);
    } catch {
      setError('Only valid image files (PNG, JPG, WebP) can be attached.');
    }
  };

  const handlePaste = async (e) => {
    const pasted = await extractPastedImages(e);
    if (pasted.length > 0) {
      e.preventDefault();
      setImages((prev) => [...prev, ...pasted]);
      setPasteHint('Screenshot pasted!');
      window.setTimeout(() => setPasteHint(''), 1800);
    }
  };

  const handleRemoveImage = (imgId) => {
    setImages((prev) => prev.filter((img) => img.id !== imgId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Please enter a title for your note.');
      return;
    }

    onSave({
      id: note ? note.id : null,
      folderId: folderId ? Number(folderId) : null,
      title: trimmedTitle,
      content: content.trim(),
      images,
      category,
      color,
      isPinned,
      isFavorite: note ? note.isFavorite : false,
      isArchived: note ? note.isArchived : false,
    });
  };

  return (
    <form className="editor-form" onSubmit={handleSubmit} onPaste={handlePaste}>
      <div className="editor-field">
        <label htmlFor="note-title" className="editor-label">
          Note Title
        </label>
        <input
          id="note-title"
          type="text"
          className="editor-input"
          placeholder="Enter a clear, concise title..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          autoFocus
        />
        {error && <p className="editor-error">{error}</p>}
      </div>

      <div className="editor-field">
        <div className="editor-label-row">
          <label htmlFor="note-content" className="editor-label">
            Description / Content
          </label>
          <span className="editor-paste-tip">Tip: Press Ctrl+V to paste any image</span>
        </div>
        <textarea
          id="note-content"
          className="editor-textarea"
          placeholder="Write one point per line, or paste (Ctrl+V) a screenshot..."
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      {/* Image Upload & Paste Attachment Area */}
      <div className="editor-field">
        <div className="editor-attach-bar">
          <button
            type="button"
            className="editor-attach-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <ImagePlus size={15} />
            <span>Attach Image</span>
          </button>
          {pasteHint && <span className="editor-paste-badge">{pasteHint}</span>}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              handleImageFiles(e.target.files);
              e.target.value = '';
            }}
          />
        </div>

        {images.length > 0 && (
          <div className="editor-image-grid">
            {images.map((img) => (
              <div key={img.id} className="editor-image-thumb">
                <img src={img.dataUrl} alt={img.name || 'Note attachment'} />
                <button
                  type="button"
                  className="editor-image-remove"
                  onClick={() => handleRemoveImage(img.id)}
                  aria-label="Remove image"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="editor-row">
        <div className="editor-field">
          <label htmlFor="note-folder" className="editor-label">
            Topic Folder
          </label>
          <select
            id="note-folder"
            className="editor-select"
            value={folderId}
            onChange={(e) => setFolderId(e.target.value)}
          >
            <option value="">No Folder</option>
            {folders.map((folder) => (
              <option key={folder.id} value={String(folder.id)}>
                {folder.name}
              </option>
            ))}
          </select>
        </div>

        <div className="editor-field">
          <label htmlFor="note-category" className="editor-label">
            Category
          </label>
          <select
            id="note-category"
            className="editor-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {NOTE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="editor-row">
        <div className="editor-field">
          <span className="editor-label">Header Color</span>
          <div className="color-picker-row">
            {NOTE_COLORS.map((swatch) => {
              const selected = color === swatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  className={`color-swatch ${selected ? 'is-selected' : ''}`}
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: selected ? 'var(--accent-dark)' : swatch.border,
                  }}
                  onClick={() => setColor(swatch.id)}
                  title={swatch.label}
                  aria-label={`Select ${swatch.label} color`}
                >
                  {selected && <Check size={14} color="#202124" strokeWidth={2.5} />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="editor-field">
          <span className="editor-label">Pin Status</span>
          <button
            type="button"
            className={`pin-toggle-btn ${isPinned ? 'is-pinned' : ''}`}
            onClick={() => setIsPinned((prev) => !prev)}
          >
            <Pin size={15} />
            <span>{isPinned ? 'Pinned to top' : 'Pin Note'}</span>
          </button>
        </div>
      </div>

      <div className="editor-footer">
        <button type="button" className="btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn-dark">
          {note ? 'Save Changes' : 'Save Note'}
        </button>
      </div>
    </form>
  );
}

export default function NoteEditor({
  isOpen,
  note,
  folders = [],
  defaultColor = 'lavender',
  onClose,
  onSave,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="editor-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
        >
          <motion.div
            className="editor-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="note-editor-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="editor-header">
              <h2 id="note-editor-title" className="editor-title">
                {note ? 'Edit Note' : 'Create New Note'}
              </h2>
              <button
                type="button"
                className="editor-close-btn"
                onClick={onClose}
                aria-label="Close editor"
              >
                <X size={18} />
              </button>
            </div>

            <NoteEditorForm
              key={note ? `edit-${note.id}` : 'create-note'}
              note={note}
              folders={folders}
              defaultColor={defaultColor}
              onClose={onClose}
              onSave={onSave}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
