import { getFolderColorMeta, getFolderMonogram } from '../services/notesApi';
import './FolderIcon.css';

export default function FolderIcon({ name, color = 'amber', size = 'md' }) {
  const palette = getFolderColorMeta(color);
  const monogram = getFolderMonogram(name);

  return (
    <div
      className={`folder-glyph folder-glyph-${size}`}
      style={{
        '--folder-primary': palette.primary,
        '--folder-dark': palette.dark,
      }}
      aria-hidden="true"
    >
      <div className="folder-glyph-tab" />
      <div className="folder-glyph-sheet" />
      <div className="folder-glyph-body">
        <span className="folder-glyph-monogram">{monogram}</span>
      </div>
    </div>
  );
}
