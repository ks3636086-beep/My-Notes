import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, Navigate, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import SplashScreen, { AppLoader } from './components/SplashLogo';
import NoteEditor from './components/NoteEditor';
import FolderModal from './components/FolderModal';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import FolderBook from './pages/FolderBook';
import AllNotes from './pages/AllNotes';
import Favorites from './pages/Favorites';
import Archive from './pages/Archive';
import Categories from './pages/Categories';
import Settings from './pages/Settings';
import {
  getCurrentUser,
  logoutUser,
  getCategories,
  saveCategory,
  deleteCategory,
  getFolders,
  saveFolder,
  deleteFolder,
  getNotes,
  saveNote,
  toggleNoteFlag,
  eraseNoteContent,
  deleteNote,
} from './services/notesApi';
import './App.css';

function AppShell() {
  const navigate = useNavigate();

  const [showSplash, setShowSplash] = useState(true);
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());

  const [categories, setCategories] = useState([]);
  const [folders, setFolders] = useState([]);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const [folderModalOpen, setFolderModalOpen] = useState(false);
  const [editingFolder, setEditingFolder] = useState(null);

  const [defaultColor, setDefaultColor] = useState('lavender');
  const [defaultViewMode, setDefaultViewMode] = useState('grid');
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__mynotesToastTimer);
    window.__mynotesToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  };

  useEffect(() => {
    let active = true;
    async function loadData() {
      try {
        const [categoriesRes, foldersRes, notesRes] = await Promise.all([
          getCategories(),
          getFolders(),
          getNotes(),
        ]);
        if (!active) return;
        if (categoriesRes?.success && Array.isArray(categoriesRes.categories)) {
          setCategories(categoriesRes.categories);
        }
        if (foldersRes?.success && Array.isArray(foldersRes.folders)) {
          setFolders(foldersRes.folders);
        }
        if (notesRes?.success && Array.isArray(notesRes.notes)) {
          setNotes(notesRes.notes);
        }
      } catch (err) {
        console.error('Failed to load workspace data:', err);
        showToast('Could not load notes.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, []);

  /* Note Handlers */
  const handleOpenCreateNote = () => {
    setEditingNote(null);
    setEditorOpen(true);
  };

  const handleOpenEditNote = (note) => {
    setEditingNote(note);
    setEditorOpen(true);
  };

  const handleSaveNote = async (noteData) => {
    try {
      const result = await saveNote(noteData);
      if (result?.success && result.note) {
        setNotes((prev) => {
          const exists = prev.some((n) => n.id === result.note.id);
          if (exists) {
            return prev.map((n) => (n.id === result.note.id ? result.note : n));
          }
          return [result.note, ...prev];
        });
        if (result.note.folderId) {
          setFolders((prev) =>
            prev.map((f) =>
              f.id === result.note.folderId
                ? { ...f, updatedAt: result.note.updatedAt }
                : f
            )
          );
        }
        showToast(noteData.id ? 'Entry saved' : 'Entry added');
        setEditorOpen(false);
        setEditingNote(null);
        return result.note;
      }
    } catch (err) {
      console.error('Failed to save note:', err);
      showToast('Failed to save note.');
    }
    return null;
  };

  const handleTogglePin = async (note) => {
    const nextValue = !note.isPinned;
    const result = await toggleNoteFlag(note.id, 'isPinned', nextValue);
    if (result?.success) {
      setNotes((prev) =>
        prev.map((n) => (n.id === note.id ? { ...n, isPinned: nextValue } : n))
      );
      showToast(nextValue ? 'Note pinned' : 'Note unpinned');
    }
  };

  const handleToggleFavorite = async (note) => {
    const nextValue = !note.isFavorite;
    const result = await toggleNoteFlag(note.id, 'isFavorite', nextValue);
    if (result?.success) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === note.id ? { ...n, isFavorite: nextValue } : n
        )
      );
      showToast(nextValue ? 'Added to favorites' : 'Removed from favorites');
    }
  };

  const handleToggleArchive = async (note) => {
    const nextValue = !note.isArchived;
    const result = await toggleNoteFlag(note.id, 'isArchived', nextValue);
    if (result?.success) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === note.id
            ? {
                ...n,
                isArchived: nextValue,
                isPinned: nextValue ? false : n.isPinned,
              }
            : n
        )
      );
      showToast(nextValue ? 'Moved to archives' : 'Restored from archives');
    }
  };

  const handleEraseNote = async (note) => {
    const result = await eraseNoteContent(note.id);
    if (result?.success) {
      setNotes((prev) =>
        prev.map((n) => (n.id === note.id ? { ...n, content: '' } : n))
      );
      showToast('Page text erased');
    }
  };

  const handleDeleteNote = async (note) => {
    const result = await deleteNote(note.id);
    if (result?.success) {
      setNotes((prev) => prev.filter((n) => n.id !== note.id));
      showToast('Entry deleted');
    }
  };

  /* Category Handlers (dbo.Categories) */
  const handleSaveCategory = async (categoryData) => {
    const result = await saveCategory(categoryData);
    if (result?.success && result.category) {
      const saved = result.category;
      setCategories((prev) => {
        const exists = prev.some((c) => c.id === saved.id);
        if (exists) {
          return prev.map((c) => (c.id === saved.id ? saved : c));
        }
        return [saved, ...prev];
      });
      showToast(categoryData.id ? 'Category updated' : `${saved.name} added`);
    }
  };

  const handleDeleteCategory = async (category) => {
    const result = await deleteCategory(category.id);
    if (result?.success) {
      setCategories((prev) => prev.filter((c) => c.id !== category.id));
      showToast(`${category.name} deleted`);
    }
  };

  /* Folder (Topic) Handlers */
  const handleOpenCreateFolder = () => {
    setEditingFolder(null);
    setFolderModalOpen(true);
  };

  const handleOpenEditFolder = (folder) => {
    setEditingFolder(folder);
    setFolderModalOpen(true);
  };

  const handleSaveFolder = async (folderData) => {
    const result = await saveFolder(folderData);
    if (result?.success && result.folder) {
      const saved = result.folder;
      setFolders((prev) => {
        const exists = prev.some((f) => f.id === saved.id);
        if (exists) {
          return prev.map((f) => (f.id === saved.id ? saved : f));
        }
        return [saved, ...prev];
      });
      setFolderModalOpen(false);
      setEditingFolder(null);
      showToast(folderData.id ? 'Topic updated' : `${saved.name} folder created`);
      if (!folderData.id) {
        navigate(`/folders/${saved.id}`);
      }
    }
  };

  const handleDeleteFolder = async (folder) => {
    const result = await deleteFolder(folder.id);
    if (result?.success) {
      setFolders((prev) => prev.filter((f) => f.id !== folder.id));
      setNotes((prev) =>
        prev.map((n) => (n.folderId === folder.id ? { ...n, folderId: null } : n))
      );
      showToast(`${folder.name} folder deleted`);
    }
  };

  const sharedPageProps = {
    notes,
    searchQuery,
    onSearchChange: setSearchQuery,
    onCreateNote: handleOpenCreateNote,
    onEditNote: handleOpenEditNote,
    onEraseNote: handleEraseNote,
    onTogglePin: handleTogglePin,
    onToggleFavorite: handleToggleFavorite,
    onToggleArchive: handleToggleArchive,
    onDeleteNote: handleDeleteNote,
    onOpenMenu: () => setSidebarOpen(true),
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    navigate('/');
  };

  if (showSplash) {
    return (
      <AnimatePresence>
        <SplashScreen onFinish={() => setShowSplash(false)} />
      </AnimatePresence>
    );
  }

  if (!currentUser) {
    return (
      <AuthPage
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          showToast(`Welcome, ${user.fullName}!`);
        }}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        user={currentUser}
        folders={folders}
        onCreateNote={handleOpenCreateNote}
        onCreateFolder={handleOpenCreateFolder}
        onFocusSearch={() => navigate('/notes')}
        onLogout={handleLogout}
      />

      <main className="app-main">
        <div className="workspace-panel">
          {loading ? (
            <AppLoader message="Loading your workspace..." />
          ) : (
            <Routes>
              <Route
                path="/"
                element={
                  <Dashboard
                    notes={notes}
                    folders={folders}
                    onCreateNote={handleOpenCreateNote}
                    onEditNote={handleOpenEditNote}
                    onCreateFolder={handleOpenCreateFolder}
                    onOpenMenu={() => setSidebarOpen(true)}
                  />
                }
              />
              <Route
                path="/folders/:folderId"
                element={
                  <FolderBook
                    folders={folders}
                    notes={notes}
                    onSaveEntry={handleSaveNote}
                    onEraseEntry={handleEraseNote}
                    onDeleteEntry={handleDeleteNote}
                    onEditFolder={handleOpenEditFolder}
                    onDeleteFolder={handleDeleteFolder}
                    onOpenMenu={() => setSidebarOpen(true)}
                  />
                }
              />
              <Route
                path="/notes"
                element={
                  <AllNotes {...sharedPageProps} defaultViewMode={defaultViewMode} />
                }
              />
              <Route path="/favorites" element={<Favorites {...sharedPageProps} />} />
              <Route path="/archive" element={<Archive {...sharedPageProps} />} />
              <Route
                path="/categories"
                element={
                  <Categories
                    categories={categories}
                    notes={notes}
                    onSaveCategory={handleSaveCategory}
                    onDeleteCategory={handleDeleteCategory}
                    onOpenMenu={() => setSidebarOpen(true)}
                  />
                }
              />
              <Route
                path="/settings"
                element={
                  <Settings
                    defaultColor={defaultColor}
                    onDefaultColorChange={setDefaultColor}
                    defaultViewMode={defaultViewMode}
                    onDefaultViewModeChange={setDefaultViewMode}
                    onOpenMenu={() => setSidebarOpen(true)}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </div>
      </main>

      <NoteEditor
        isOpen={editorOpen}
        note={editingNote}
        folders={folders}
        defaultColor={defaultColor}
        onClose={() => {
          setEditorOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
      />

      <FolderModal
        isOpen={folderModalOpen}
        folder={editingFolder}
        onClose={() => {
          setFolderModalOpen(false);
          setEditingFolder(null);
        }}
        onSave={handleSaveFolder}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-notification"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
