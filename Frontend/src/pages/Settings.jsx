import { Database, Palette, LayoutGrid, Check } from 'lucide-react';
import Header from '../components/Header';
import { NOTE_COLORS, USE_MOCK_DATA } from '../services/notesApi';
import './Settings.css';

export default function Settings({
  defaultColor,
  onDefaultColorChange,
  defaultViewMode,
  onDefaultViewModeChange,
  onOpenMenu,
}) {
  return (
    <div className="page-container">
      <Header
        title="Settings"
        subtitle="Manage your workspace preferences and API connection."
        showSearch={false}
        showCreateButton={false}
        onOpenMenu={onOpenMenu}
      />

      <div className="settings-stack">
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-card-icon">
              <Palette size={18} />
            </div>
            <div>
              <h2 className="settings-card-title">Default Note Color</h2>
              <p className="settings-card-desc">
                Choose the starting surface tint for newly created notes.
              </p>
            </div>
          </div>

          <div className="settings-color-row">
            {NOTE_COLORS.map((swatch) => {
              const selected = defaultColor === swatch.id;
              return (
                <button
                  key={swatch.id}
                  type="button"
                  className={`settings-swatch ${selected ? 'is-selected' : ''}`}
                  style={{
                    backgroundColor: swatch.hex,
                    borderColor: selected ? 'var(--accent)' : swatch.border,
                  }}
                  onClick={() => onDefaultColorChange(swatch.id)}
                  title={swatch.label}
                >
                  {selected && <Check size={14} className="settings-swatch-check" />}
                </button>
              );
            })}
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-card-icon">
              <LayoutGrid size={18} />
            </div>
            <div>
              <h2 className="settings-card-title">Default Notes Layout</h2>
              <p className="settings-card-desc">
                Select how notes appear when opening All Notes.
              </p>
            </div>
          </div>

          <div className="settings-toggle-group">
            <button
              type="button"
              className={`settings-option-btn ${defaultViewMode === 'grid' ? 'is-active' : ''}`}
              onClick={() => onDefaultViewModeChange('grid')}
            >
              Grid View
            </button>
            <button
              type="button"
              className={`settings-option-btn ${defaultViewMode === 'list' ? 'is-active' : ''}`}
              onClick={() => onDefaultViewModeChange('list')}
            >
              List View
            </button>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-card-icon">
              <Database size={18} />
            </div>
            <div>
              <h2 className="settings-card-title">Backend Integration</h2>
              <p className="settings-card-desc">
                Frontend is structured for ASP.NET WebForms [WebMethod] JSON APIs.
              </p>
            </div>
          </div>

          <div className="settings-api-status">
            <span className={`status-pill ${USE_MOCK_DATA ? 'is-demo' : 'is-live'}`}>
              {USE_MOCK_DATA ? 'Demo Mode (localStorage)' : 'Connected to ASP.NET API'}
            </span>
            <p className="settings-api-hint">
              Toggle <code>USE_MOCK_DATA</code> in <code>src/services/notesApi.js</code> once
              your <code>/API/Notes.aspx</code> WebMethods are live.
            </p>
          </div>

          <div className="settings-endpoints">
            <div className="endpoint-row">
              <span className="endpoint-method">POST</span>
              <code>/API/Notes.aspx/GetNotes</code>
            </div>
            <div className="endpoint-row">
              <span className="endpoint-method">POST</span>
              <code>/API/Notes.aspx/SaveNote</code>
            </div>
            <div className="endpoint-row">
              <span className="endpoint-method">POST</span>
              <code>/API/Notes.aspx/ToggleNoteFlag</code>
            </div>
            <div className="endpoint-row">
              <span className="endpoint-method">POST</span>
              <code>/API/Notes.aspx/DeleteNote</code>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
