import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { FOLDER_COLORS } from '../services/notesApi';
import FolderIcon from './FolderIcon';
import './FolderModal.css';

function FolderModalForm({ folder, onClose, onSave }) {
  const [name, setName] = useState(folder?.name || '');
  const [description, setDescription] = useState(folder?.description || '');
  const [color, setColor] = useState(folder?.color || 'amber');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter a topic folder name (e.g. React, SQL Server).');
      return;
    }
    onSave({
      id: folder ? folder.id : null,
      name: trimmed,
      description: description.trim(),
      color,
    });
  };

  return (
    <form className="folder-modal-form" onSubmit={handleSubmit}>
      <div className="folder-preview-strip">
        <FolderIcon name={name || 'New Topic'} color={color} size="md" />
        <div>
          <div className="folder-preview-title">{name || 'New Topic'}</div>
          <div className="folder-preview-sub">
            Opens as a ruled study book with Edit, Erase &amp; Delete
          </div>
        </div>
      </div>

      <div className="editor-field">
        <label htmlFor="folder-name" className="editor-label">
          Topic Name
        </label>
        <input
          id="folder-name"
          type="text"
          className="editor-input"
          placeholder="e.g. React, SQL Server, ASP.NET..."
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError('');
          }}
          autoFocus
        />
        {error && <p className="editor-error">{error}</p>}
      </div>

      <div className="editor-field">
        <label htmlFor="folder-desc" className="editor-label">
          Short Description (optional)
        </label>
        <input
          id="folder-desc"
          type="text"
          className="editor-input"
          placeholder="What will you study or collect inside this book?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="editor-field">
        <span className="editor-label">Folder Color</span>
        <div className="color-picker-row">
          {FOLDER_COLORS.map((swatch) => {
            const selected = color === swatch.id;
            return (
              <button
                key={swatch.id}
                type="button"
                className={`color-swatch ${selected ? 'is-selected' : ''}`}
                style={{
                  backgroundColor: swatch.primary,
                  borderColor: selected ? 'var(--accent-dark)' : 'transparent',
                }}
                onClick={() => setColor(swatch.id)}
                title={swatch.label}
                aria-label={`Select ${swatch.label} folder color`}
              >
                {selected && <Check size={14} color="#ffffff" strokeWidth={2.5} />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="editor-footer">
        <button type="button" className="btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn-dark">
          {folder ? 'Save Topic' : 'Create Topic Folder'}
        </button>
      </div>
    </form>
  );
}

export default function FolderModal({ isOpen, folder, onClose, onSave }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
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
            className="editor-modal folder-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="folder-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="editor-header">
              <h2 id="folder-modal-title" className="editor-title">
                {folder ? 'Edit Topic Folder' : 'New Topic Folder'}
              </h2>
              <button
                type="button"
                className="editor-close-btn"
                onClick={onClose}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <FolderModalForm
              key={folder ? `folder-${folder.id}` : 'folder-new'}
              folder={folder}
              onClose={onClose}
              onSave={onSave}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
