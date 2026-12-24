import { useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import Header from '../components/Header';
import NoteCard from '../components/NoteCard';

export default function Favorites({
  notes,
  searchQuery,
  onSearchChange,
  onCreateNote,
  onEditNote,
  onTogglePin,
  onToggleFavorite,
  onToggleArchive,
  onDeleteNote,
  onOpenMenu,
}) {
  const favoriteNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return notes
      .filter((note) => !note.isArchived && note.isFavorite)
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
        return new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt);
      });
  }, [notes, searchQuery]);

  return (
    <div className="page-container">
      <Header
        title="Favorites"
        subtitle="Quick access to your starred notes."
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onCreateNote={onCreateNote}
        onOpenMenu={onOpenMenu}
      />

      {favoriteNotes.length > 0 ? (
        <div className="notes-grid">
          <AnimatePresence mode="popLayout">
            {favoriteNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                viewMode="grid"
                onEdit={onEditNote}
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
          <div className="empty-state-icon empty-state-icon-amber">
            <Star size={24} />
          </div>
          <h3 className="empty-state-title">No favorite notes yet</h3>
          <p className="empty-state-text">
            Click the star icon on any note to keep it handy here.
          </p>
        </div>
      )}
    </div>
  );
}
