import { useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Archive as ArchiveIcon } from 'lucide-react';
import Header from '../components/Header';
import NoteCard from '../components/NoteCard';

export default function Archive({
  notes,
  searchQuery,
  onSearchChange,
  onEditNote,
  onTogglePin,
  onToggleFavorite,
  onToggleArchive,
  onDeleteNote,
  onOpenMenu,
}) {
  const archivedNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return notes
      .filter((note) => note.isArchived)
      .filter((note) => {
        if (!query) return true;
        return (
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query) ||
          note.category.toLowerCase().includes(query)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.updatedAt || b.createdAt) -
          new Date(a.updatedAt || a.createdAt)
      );
  }, [notes, searchQuery]);

  return (
    <div className="page-container">
      <Header
        title="Archived"
        subtitle="Notes tucked away safely. Restore them anytime."
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        showCreateButton={false}
        onOpenMenu={onOpenMenu}
      />

      {archivedNotes.length > 0 ? (
        <div className="notes-grid">
          <AnimatePresence mode="popLayout">
            {archivedNotes.map((note) => (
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
          <div className="empty-state-icon">
            <ArchiveIcon size={24} />
          </div>
          <h3 className="empty-state-title">Archive is empty</h3>
          <p className="empty-state-text">
            Notes you archive will appear here instead of cluttering your main list.
          </p>
        </div>
      )}
    </div>
  );
}
