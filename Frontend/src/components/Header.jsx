import { Menu, Search, Plus, X } from 'lucide-react';
import './Header.css';

export default function Header({
  title,
  subtitle,
  searchQuery,
  onSearchChange,
  onCreateNote,
  onOpenMenu,
  showSearch = true,
  showCreateButton = true,
  searchPlaceholder = 'Search notes...',
}) {
  return (
    <header className="page-header">
      <div className="page-header-left">
        <button
          type="button"
          className="header-menu-btn"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <div className="page-header-titles">
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="page-header-actions">
        {showSearch && (
          <div className="header-search">
            <Search size={16} className="header-search-icon" />
            <input
              type="text"
              className="header-search-input"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search notes"
            />
            {searchQuery && (
              <button
                type="button"
                className="header-search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        )}

        {showCreateButton && (
          <button
            type="button"
            className="btn-create-note"
            onClick={onCreateNote}
          >
            <Plus size={17} strokeWidth={2.2} />
            <span>Create Note</span>
          </button>
        )}
      </div>
    </header>
  );
}
