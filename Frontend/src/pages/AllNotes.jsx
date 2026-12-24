import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { LayoutGrid, List, FileText, Plus } from 'lucide-react';
import Header from '../components/Header';
import NoteCard from '../components/NoteCard';
import { NOTE_CATEGORIES } from '../services/notesApi';
import './AllNotes.css';

export default function AllNotes({
  notes,
  searchQuery,
  onSearchChange,
  defaultViewMode = 'grid',
  onCreateNote,
  onEditNote,
  onEraseNote,
  onTogglePin,
  onToggleFavorite,
  onToggleArchive,
  onDeleteNote,
  onOpenMenu,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') || 'All';

  const [sortBy, setSortBy] = useState('latest');
  const [viewMode, setViewMode] = useState(defaultViewMode);

  const handleCategoryChange = (value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value === 'All') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', value);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return notes
      .filter((note) => !note.isArchived)
      .filter((note) => {
        if (categoryFilter === 'All') return true;
        return note.category === categoryFilter;
      })
      .filter((note) => {
        if (!query) return true;
        return (
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query) ||
          note.category.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => {
        if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
        const dateA = new Date(a.updatedAt || a.createdAt).getTime();
        const dateB = new Date(b.updatedAt || b.createdAt).getTime();
        return sortBy === 'latest' ? dateB - dateA : dateA - dateB;
      });
  }, [notes, searchQuery, categoryFilter, sortBy]);

  return (
    <div className="page-container">
      <Header
        title="All Notes"
        subtitle={`${filteredNotes.length} ${filteredNotes.length === 1 ? 'note' : 'notes'} in your workspace`}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onCreateNote={onCreateNote}
        onOpenMenu={onOpenMenu}
      />

      <div className="notes-toolbar">
        <div className="toolbar-filters">
          <div className="toolbar-select-group">
            <label htmlFor="category-filter" className="toolbar-label">
              Category
            </label>
            <select
              id="category-filter"
              className="toolbar-select"
              value={categoryFilter}
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              <option value="All">All Categories</option>
              {NOTE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="toolbar-select-group">
            <label htmlFor="sort-order" className="toolbar-label">
              Sort
            </label>
            <select
              id="sort-order"
              className="toolbar-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="latest">Latest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        <div className="view-toggle" role="group" aria-label="Toggle notes view">
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
            onClick={() => setViewMode('grid')}
            title="Grid view"
            aria-label="Grid view"
          >
            <LayoutGrid size={16} />
          </button>
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'list' ? 'is-active' : ''}`}
            onClick={() => setViewMode('list')}
            title="List view"
            aria-label="List view"
          >
            <List size={16} />
          </button>
        </div>
      </div>

      {filteredNotes.length > 0 ? (
        <div className={viewMode === 'grid' ? 'notes-grid' : 'notes-list'}>
          <AnimatePresence mode="popLayout">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                viewMode={viewMode}
                onEdit={onEditNote}
                onErase={onEraseNote}
                onTogglePin={onTogglePin}
                onToggleFavorite={onToggleFavorite}
                onToggleArchive={onToggleArchive}
                onDelete={onDeleteNote}
              />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">
            <FileText size={24} />
          </div>
          <h3 className="empty-state-title">No notes match your filter</h3>
          <p className="empty-state-text">
            Try switching categories, clearing search, or create a new note.
          </p>
          <button
            type="button"
            className="btn-create-note"
            onClick={onCreateNote}
          >
            <Plus size={16} />
            <span>Create Note</span>
          </button>
        </div>
      )}
    </div>
  );
}
