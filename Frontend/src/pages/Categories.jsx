import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderKanban,
  Plus,
  Pencil,
  Trash2,
  X,
  Check,
  ArrowRight,
  Menu,
} from 'lucide-react';
import { NOTE_COLORS, formatNoteDate } from '../services/notesApi';
import './Categories.css';

function CategoryModalForm({ category, onClose, onSave }) {
  const [name, setName] = useState(category?.name || '');
  const [color, setColor] = useState(category?.color || 'lavender');
  const [status, setStatus] = useState(category?.status || 'Active');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter a category name.');
      return;
    }

    onSave({
      id: category ? category.id : null,
      name: trimmed,
      color,
      status,
    });
  };

  return (
    <form className="cat-modal-form" onSubmit={handleSubmit}>
      <div className="editor-field">
        <label htmlFor="cat-name" className="editor-label">
          Category Name
        </label>
        <input
          id="cat-name"
          type="text"
          className="editor-input"
          placeholder="e.g. Study, Work, Personal..."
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
        <span className="editor-label">Color</span>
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
        <label htmlFor="cat-status" className="editor-label">
          Status
        </label>
        <select
          id="cat-status"
          className="editor-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="editor-footer">
        <button type="button" className="btn-secondary" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" className="btn-dark">
          {category ? 'Save Category' : 'Add Category'}
        </button>
      </div>
    </form>
  );
}

export default function Categories({
  categories = [],
  notes = [],
  onSaveCategory,
  onDeleteCategory,
  onOpenMenu,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
        setEditingCategory(null);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [modalOpen]);

  const enrichedCategories = useMemo(() => {
    const activeNotes = notes.filter((n) => !n.isArchived);
    return categories.map((cat) => {
      const colorObj =
        NOTE_COLORS.find((c) => c.id === cat.color) || NOTE_COLORS[0];
      return {
        ...cat,
        tint: colorObj.hex,
        border: colorObj.border,
        noteCount: activeNotes.filter((n) => n.category === cat.name).length,
      };
    });
  }, [categories, notes]);

  const handleOpenAdd = () => {
    setEditingCategory(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (cat) => {
    setEditingCategory(cat);
    setModalOpen(true);
  };

  const handleSave = async (payload) => {
    await onSaveCategory(payload);
    setModalOpen(false);
    setEditingCategory(null);
  };

  return (
    <div className="page-container">
      <div className="cat-header">
        <div className="cat-header-left">
          <button
            type="button"
            className="dash-menu-btn"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
          >
            <Menu size={20} />
          </button>
          <div>
            <h1 className="dash-title">Categories</h1>
            <p className="cat-subtitle">
              Manage your note categories (`Name`, `Color`, `Status`)
            </p>
          </div>
        </div>

        <button
          type="button"
          className="book-new-entry-btn"
          onClick={handleOpenAdd}
        >
          <Plus size={16} strokeWidth={2.2} />
          <span>Add Category</span>
        </button>
      </div>

      {enrichedCategories.length > 0 ? (
        <div className="categories-grid">
          {enrichedCategories.map((cat) => {
            const isActive = (cat.status || 'Active').toLowerCase() === 'active';
            return (
              <div key={cat.id} className="category-card">
                <div className="category-card-top">
                  <div
                    className="category-card-icon"
                    style={{
                      backgroundColor: cat.tint,
                      borderColor: cat.border,
                    }}
                  >
                    <FolderKanban size={19} strokeWidth={1.9} />
                  </div>

                  <div className="category-card-actions">
                    <span
                      className={`cat-status-pill ${isActive ? 'is-active' : 'is-inactive'}`}
                    >
                      {cat.status || 'Active'}
                    </span>
                    <button
                      type="button"
                      className="cat-icon-btn"
                      onClick={() => handleOpenEdit(cat)}
                      title="Edit category"
                      aria-label={`Edit ${cat.name}`}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      className="cat-icon-btn cat-icon-danger"
                      onClick={() => onDeleteCategory(cat)}
                      title="Delete category"
                      aria-label={`Delete ${cat.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="category-card-body">
                  <h3 className="category-card-name">{cat.name}</h3>
                  <p className="category-card-count">
                    {cat.noteCount} {cat.noteCount === 1 ? 'note' : 'notes'} ·{' '}
                    {formatNoteDate(cat.createdAt)}
                  </p>
                </div>

                <Link
                  to={`/notes?category=${encodeURIComponent(cat.name)}`}
                  className="category-card-link"
                >
                  <span>View notes</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <FolderKanban size={24} />
          </div>
          <h3 className="empty-state-title">No categories yet</h3>
          <p className="empty-state-text">
            Add your first category to organize topics and notes cleanly.
          </p>
          <button
            type="button"
            className="book-new-entry-btn"
            onClick={handleOpenAdd}
          >
            <Plus size={15} />
            <span>Add Category</span>
          </button>
        </div>
      )}

      {/* Add / Edit Category Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="editor-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => {
              setModalOpen(false);
              setEditingCategory(null);
            }}
          >
            <motion.div
              className="editor-modal cat-modal-card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cat-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="editor-header">
                <h2 id="cat-modal-title" className="editor-title">
                  {editingCategory ? 'Edit Category' : 'Add Category'}
                </h2>
                <button
                  type="button"
                  className="editor-close-btn"
                  onClick={() => {
                    setModalOpen(false);
                    setEditingCategory(null);
                  }}
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <CategoryModalForm
                key={editingCategory ? `cat-${editingCategory.id}` : 'cat-new'}
                category={editingCategory}
                onClose={() => {
                  setModalOpen(false);
                  setEditingCategory(null);
                }}
                onSave={handleSave}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
