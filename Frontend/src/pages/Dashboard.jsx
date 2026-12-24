import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Pencil, Menu, Plus } from 'lucide-react';
import FolderIcon from '../components/FolderIcon';
import {
  formatNoteTime,
  getNoteColorMeta,
} from '../services/notesApi';
import './Dashboard.css';

const NOTE_TIME_TABS = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This Week' },
  { id: 'month', label: 'This Month' },
];

const FOLDER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'recent', label: 'Recent' },
  { id: 'modified', label: 'Last modified' },
];

export default function Dashboard({
  notes,
  folders,
  onCreateNote,
  onEditNote,
  onCreateFolder,
  onOpenMenu,
}) {
  const [noteRange, setNoteRange] = useState('today');
  const [folderTab, setFolderTab] = useState('all');
  const [mountTime] = useState(() => Date.now());

  const notesRowRef = useRef(null);
  const foldersRowRef = useRef(null);

  const visibleNotes = useMemo(() => {
    const active = notes.filter((n) => !n.isArchived);
    const DAY = 24 * 60 * 60 * 1000;

    const filtered = active.filter((note) => {
      const ts = new Date(note.updatedAt || note.createdAt).getTime();
      if (Number.isNaN(ts)) return true;
      if (noteRange === 'today') return mountTime - ts <= DAY * 2;
      if (noteRange === 'week') return mountTime - ts <= DAY * 7;
      return mountTime - ts <= DAY * 31;
    });

    // Fallback so the board always feels alive if a range has no notes
    const pool = filtered.length > 0 ? filtered : active;

    return pool
      .slice()
      .sort((a, b) => {
        if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
        return (
          new Date(b.updatedAt || b.createdAt) -
          new Date(a.updatedAt || a.createdAt)
        );
      });
  }, [notes, noteRange, mountTime]);

  const visibleFolders = useMemo(() => {
    const list = folders.slice();
    if (folderTab === 'recent') {
      return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    if (folderTab === 'modified') {
      return list.sort(
        (a, b) =>
          new Date(b.updatedAt || b.createdAt) -
          new Date(a.updatedAt || a.createdAt)
      );
    }
    return list;
  }, [folders, folderTab]);

  const scrollRow = (ref) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: 320, behavior: 'smooth' });
  };

  return (
    <div className="dashboard-canvas">
      {/* Top My Notes Section */}
      <section className="dash-section">
        <div className="dash-header">
          <div className="dash-header-left">
            <button
              type="button"
              className="dash-menu-btn"
              onClick={onOpenMenu}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
            <h1 className="dash-title">My Notes</h1>
          </div>

          <div className="segmented-tabs" role="tablist" aria-label="Filter notes by time">
            {NOTE_TIME_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={noteRange === tab.id}
                className={`segmented-tab ${noteRange === tab.id ? 'is-active' : ''}`}
                onClick={() => setNoteRange(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="dash-carousel-wrap">
          <div className="dash-notes-row" ref={notesRowRef}>
            {visibleNotes.map((note) => {
              const palette = getNoteColorMeta(note.color);
              const lines = (note.content || '')
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean);
              const displayLines = [
                lines[0] || '',
                lines[1] || '',
                lines[2] || '',
                lines[3] || '',
              ];

              return (
                <article
                  key={note.id}
                  className="ruled-note-card"
                  onClick={() => onEditNote(note)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onEditNote(note);
                    }
                  }}
                >
                  <div
                    className="ruled-note-header"
                    style={{ backgroundColor: palette.header, color: palette.text }}
                  >
                    <h3 className="ruled-note-title">{note.title}</h3>
                    <span className="ruled-note-time">
                      {formatNoteTime(note.updatedAt || note.createdAt)}
                    </span>
                  </div>

                  <div className="ruled-note-lines">
                    {displayLines.map((line, idx) => (
                      <div key={idx} className="ruled-note-line">
                        <span className="ruled-note-line-text">{line}</span>
                      </div>
                    ))}

                    <button
                      type="button"
                      className="lime-edit-fab"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditNote(note);
                      }}
                      title="Edit note"
                      aria-label={`Edit ${note.title}`}
                    >
                      <Pencil size={14} strokeWidth={2.2} />
                    </button>
                  </div>
                </article>
              );
            })}

            {visibleNotes.length === 0 && (
              <div className="dash-empty-note-card">
                <p>No notes yet for this range.</p>
                <button
                  type="button"
                  className="btn-dark"
                  onClick={onCreateNote}
                >
                  <Plus size={15} /> Create Note
                </button>
              </div>
            )}
          </div>

          {visibleNotes.length > 2 && (
            <button
              type="button"
              className="carousel-arrow-btn"
              onClick={() => scrollRow(notesRowRef)}
              aria-label="Scroll notes right"
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </section>

      <div className="dash-divider" />

      {/* Recent Folders (Topics) Section */}
      <section className="dash-section">
        <div className="dash-header">
          <h2 className="dash-title dash-title-sm">Recent Folders</h2>

          <div className="segmented-tabs" role="tablist" aria-label="Sort folders">
            {FOLDER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={folderTab === tab.id}
                className={`segmented-tab ${folderTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setFolderTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="dash-carousel-wrap">
          <div className="dash-folders-row" ref={foldersRowRef}>
            {visibleFolders.map((folder) => {
              const entryCount = notes.filter(
                (n) => !n.isArchived && n.folderId === folder.id
              ).length;

              return (
                <Link
                  key={folder.id}
                  to={`/folders/${folder.id}`}
                  className="folder-tile"
                  title={`Open ${folder.name} book (${entryCount} entries)`}
                >
                  <FolderIcon name={folder.name} color={folder.color} />
                  <span className="folder-tile-name">{folder.name}</span>
                  <span className="folder-tile-count">
                    {entryCount} {entryCount === 1 ? 'page' : 'pages'}
                  </span>
                </Link>
              );
            })}

            <button
              type="button"
              className="folder-tile folder-tile-add"
              onClick={onCreateFolder}
              title="Create a new topic folder"
            >
              <div className="folder-add-box">
                <Plus size={22} strokeWidth={2} />
              </div>
              <span className="folder-tile-name">New Topic</span>
              <span className="folder-tile-count">Add folder</span>
            </button>
          </div>

          {visibleFolders.length > 4 && (
            <button
              type="button"
              className="carousel-arrow-btn carousel-arrow-folders"
              onClick={() => scrollRow(foldersRowRef)}
              aria-label="Scroll folders right"
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
