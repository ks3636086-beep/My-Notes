import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  PlusCircle,
  Search,
  Archive,
  Folder,
  FolderKanban,
  Plus,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  HelpCircle,
  Settings,
  LogOut,
  X,
  FileText,
} from 'lucide-react';
import { AnimatedLogoMark } from './SplashLogo';
import './Sidebar.css';

export default function Sidebar({
  isOpen,
  onClose,
  user,
  folders,
  onCreateNote,
  onCreateFolder,
  onFocusSearch,
  onLogout,
}) {
  const [foldersExpanded, setFoldersExpanded] = useState(true);
  const navigate = useNavigate();

  const handleSearchClick = () => {
    onClose();
    if (onFocusSearch) {
      onFocusSearch();
    } else {
      navigate('/notes');
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        {/* Brand Header */}
        <div className="sidebar-brand-row">
          <NavLink to="/" className="sidebar-brand" onClick={onClose}>
            {user?.profilePic ? (
              <img
                src={user.profilePic}
                alt={user.fullName || 'User'}
                className="sidebar-user-avatar"
              />
            ) : (
              <span className="sidebar-mini-logo-badge" aria-hidden="true">
                <AnimatedLogoMark size={38} />
              </span>
            )}
            <div className="sidebar-brand-meta">
              <span className="sidebar-brand-name">MyNotes</span>
              <span className="sidebar-brand-user">
                {user?.fullName || 'Personal Space'}
              </span>
            </div>
            <ChevronsUpDown size={15} className="sidebar-brand-chevrons" />
          </NavLink>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Primary Action: Create Note */}
        <button
          type="button"
          className="sidebar-create-btn"
          onClick={() => {
            onClose();
            onCreateNote();
          }}
        >
          <span className="sidebar-create-left">
            <PlusCircle size={16} strokeWidth={2} />
            <span>Create Note</span>
          </span>
          <kbd className="sidebar-kbd sidebar-kbd-dark">⌘N</kbd>
        </button>

        {/* Quick Links */}
        <div className="sidebar-actions">
          <button
            type="button"
            className="sidebar-action-item"
            onClick={handleSearchClick}
          >
            <span className="sidebar-action-left">
              <Search size={16} strokeWidth={1.9} />
              <span>Search</span>
            </span>
            <kbd className="sidebar-kbd">⌘S</kbd>
          </button>

          <NavLink
            to="/categories"
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-action-item ${isActive ? 'is-active' : ''}`
            }
          >
            <span className="sidebar-action-left">
              <FolderKanban size={16} strokeWidth={1.9} />
              <span>Categories</span>
            </span>
          </NavLink>

          <NavLink
            to="/notes"
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-action-item ${isActive ? 'is-active' : ''}`
            }
          >
            <span className="sidebar-action-left">
              <FileText size={16} strokeWidth={1.9} />
              <span>All Notes</span>
            </span>
          </NavLink>

          <NavLink
            to="/archive"
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-action-item ${isActive ? 'is-active' : ''}`
            }
          >
            <span className="sidebar-action-left">
              <Archive size={16} strokeWidth={1.9} />
              <span>Archives</span>
            </span>
            <kbd className="sidebar-kbd">⌘R</kbd>
          </NavLink>
        </div>

        {/* Topic Folders Section */}
        <div className="sidebar-folders-section">
          <div className="sidebar-folders-header">
            <button
              type="button"
              className="sidebar-folders-toggle"
              onClick={() => setFoldersExpanded((prev) => !prev)}
            >
              <Folder size={16} strokeWidth={1.9} />
              <span>Folders</span>
            </button>

            <div className="sidebar-folders-controls">
              <button
                type="button"
                className="sidebar-mini-btn"
                onClick={() => {
                  onClose();
                  onCreateFolder();
                }}
                title="Create new topic folder"
                aria-label="Create new topic folder"
              >
                <Plus size={15} strokeWidth={2.2} />
              </button>
              <button
                type="button"
                className="sidebar-mini-btn"
                onClick={() => setFoldersExpanded((prev) => !prev)}
                aria-label={foldersExpanded ? 'Collapse folders' : 'Expand folders'}
              >
                {foldersExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
            </div>
          </div>

          {foldersExpanded && (
            <ul className="sidebar-folder-list">
              {folders.map((folder) => (
                <li key={folder.id}>
                  <NavLink
                    to={`/folders/${folder.id}`}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `sidebar-folder-link ${isActive ? 'is-active' : ''}`
                    }
                  >
                    <span className="sidebar-folder-name">{folder.name}</span>
                  </NavLink>
                </li>
              ))}
              {folders.length === 0 && (
                <li className="sidebar-folder-empty">No topic folders yet</li>
              )}
            </ul>
          )}
        </div>

        {/* Bottom Utility Links */}
        <div className="sidebar-footer">
          <NavLink
            to="/categories"
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-footer-link ${isActive ? 'is-active' : ''}`
            }
          >
            <HelpCircle size={16} strokeWidth={1.8} />
            <span>Help</span>
          </NavLink>
          <NavLink
            to="/settings"
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-footer-link ${isActive ? 'is-active' : ''}`
            }
          >
            <Settings size={16} strokeWidth={1.8} />
            <span>Settings</span>
          </NavLink>

          {onLogout && (
            <button
              type="button"
              className="sidebar-footer-link sidebar-logout-btn"
              onClick={() => {
                onClose();
                onLogout();
              }}
            >
              <LogOut size={16} strokeWidth={1.8} />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
