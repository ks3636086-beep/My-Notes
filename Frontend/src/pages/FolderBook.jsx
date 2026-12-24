import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Plus,
  Pencil,
  Eraser,
  Trash2,
  Menu,
  BookOpen,
  Settings2,
  ImagePlus,
  X,
} from 'lucide-react';
import FolderIcon from '../components/FolderIcon';
import {
  formatNoteDate,
  formatNoteTime,
  readImageFileAsDataUrl,
  extractPastedImages,
} from '../services/notesApi';
import './FolderBook.css';

const DEFAULT_LINE_COUNT = 12;

function toLinesArray(content = '') {
  const split = content ? content.split('\n') : [];
  const targetLen = Math.max(DEFAULT_LINE_COUNT, split.length);
  return Array.from({ length: targetLen }, (_, idx) => split[idx] ?? '');
}

function trimTrailingEmptyLines(lines) {
  let end = lines.length;
  while (end > 0 && lines[end - 1].trim() === '') {
    end -= 1;
  }
  return lines.slice(0, end).join('\n');
}

function BookPage({
  entry,
  pageNumber,
  folderName,
  onSaveEntry,
  onErase,
  onDelete,
  onPreviewImage,
}) {
  const [title, setTitle] = useState(entry?.title || '');
  const [lines, setLines] = useState(() => toLinesArray(entry?.content || ''));
  const [images, setImages] = useState(
    Array.isArray(entry?.images) ? entry.images : []
  );
  const [savedLabel, setSavedLabel] = useState('');

  const titleInputRef = useRef(null);
  const lineRefs = useRef([]);
  const imageInputRef = useRef(null);
  const saveTimerRef = useRef(null);
  const currentEntryIdRef = useRef(entry?.id || null);

  useEffect(() => {
    currentEntryIdRef.current = entry?.id || null;
  }, [entry?.id]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  const scheduleSave = (nextTitle, nextLines, nextImages = images) => {
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
    }

    const joined = trimTrailingEmptyLines(nextLines);
    const cleanTitle = nextTitle.trim() || `Page ${pageNumber} Notes`;

    // Avoid auto-creating completely empty entries
    if (
      !currentEntryIdRef.current &&
      !nextTitle.trim() &&
      !joined &&
      nextImages.length === 0
    ) {
      return;
    }

    setSavedLabel('Saving...');
    saveTimerRef.current = window.setTimeout(async () => {
      const saved = await onSaveEntry({
        id: currentEntryIdRef.current,
        title: cleanTitle,
        content: joined,
        images: nextImages,
      });
      if (saved?.id) {
        currentEntryIdRef.current = saved.id;
      }
      setSavedLabel('Saved');
      window.setTimeout(() => setSavedLabel(''), 1400);
    }, 380);
  };

  const handleUploadImages = async (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;
    try {
      const uploaded = await Promise.all(
        files.map((file) => readImageFileAsDataUrl(file))
      );
      setImages((prev) => {
        const next = [...prev, ...uploaded];
        scheduleSave(title, lines, next);
        return next;
      });
    } catch {
      // ignore invalid files
    }
  };

  const handlePasteOnPage = async (e) => {
    const pasted = await extractPastedImages(e);
    if (pasted.length > 0) {
      e.preventDefault();
      setImages((prev) => {
        const next = [...prev, ...pasted];
        scheduleSave(title, lines, next);
        return next;
      });
    }
  };

  const handleRemoveImage = (imgId) => {
    setImages((prev) => {
      const next = prev.filter((img) => img.id !== imgId);
      scheduleSave(title, lines, next);
      return next;
    });
  };

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setTitle(val);
    scheduleSave(val, lines);
  };

  const handleLineChange = (index, value) => {
    setLines((prev) => {
      const next = prev.slice();
      next[index] = value;
      scheduleSave(title, next);
      return next;
    });
  };

  const handleLineKeyDown = (index, e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (index === lines.length - 1) {
        setLines((prev) => [...prev, '']);
        window.setTimeout(() => lineRefs.current[index + 1]?.focus(), 0);
      } else {
        lineRefs.current[index + 1]?.focus();
      }
    } else if (e.key === 'ArrowDown') {
      if (index < lines.length - 1) {
        e.preventDefault();
        lineRefs.current[index + 1]?.focus();
      }
    } else if (e.key === 'ArrowUp') {
      if (index > 0) {
        e.preventDefault();
        lineRefs.current[index - 1]?.focus();
      } else {
        e.preventDefault();
        titleInputRef.current?.focus();
      }
    } else if (e.key === 'Backspace' && lines[index] === '' && index > 0) {
      e.preventDefault();
      lineRefs.current[index - 1]?.focus();
    }
  };

  const handleEraseClick = () => {
    if (saveTimerRef.current) {
      window.clearTimeout(saveTimerRef.current);
    }
    const emptyLines = Array.from({ length: DEFAULT_LINE_COUNT }, () => '');
    setLines(emptyLines);
    if (entry) {
      onErase(entry);
    }
    lineRefs.current[0]?.focus();
  };

  const handleEditFocus = () => {
    if (lineRefs.current[0]) {
      lineRefs.current[0].focus();
    } else {
      titleInputRef.current?.focus();
    }
  };

  const handleAddLine = () => {
    const nextIdx = lines.length;
    setLines((prev) => [...prev, '']);
    window.setTimeout(() => lineRefs.current[nextIdx]?.focus(), 0);
  };

  return (
    <div className="book-page" onPaste={handlePasteOnPage}>
      <div className="book-page-header">
        <div className="book-page-meta">
          <span className="book-chapter-label">{folderName}</span>
          <span className="book-date-label">
            {entry
              ? `${formatNoteDate(entry.updatedAt || entry.createdAt)} · ${formatNoteTime(entry.updatedAt || entry.createdAt)}`
              : 'Click any line or press Ctrl+V to paste image'}
            {savedLabel && <span className="book-save-badge">{savedLabel}</span>}
          </span>
        </div>

        <div className="book-page-actions">
          <button
            type="button"
            className="book-action-btn book-action-img"
            onClick={() => imageInputRef.current?.click()}
            title="Upload image or press Ctrl+V to paste"
            aria-label="Attach image"
          >
            <ImagePlus size={13.5} />
            <span>Image</span>
          </button>
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              handleUploadImages(e.target.files);
              e.target.value = '';
            }}
          />

          <button
            type="button"
            className="book-action-btn book-action-edit"
            onClick={handleEditFocus}
            title="Start editing"
            aria-label="Edit entry"
          >
            <Pencil size={13.5} />
            <span>Edit</span>
          </button>

          <button
            type="button"
            className="book-action-btn book-action-erase"
            onClick={handleEraseClick}
            title="Erase all lines on this page"
            aria-label="Erase page text"
          >
            <Eraser size={13.5} />
            <span>Erase</span>
          </button>

          {entry && (
            <button
              type="button"
              className="book-action-btn book-action-delete"
              onClick={() => onDelete(entry)}
              title="Delete this page entry"
              aria-label="Delete entry"
            >
              <Trash2 size={13.5} />
              <span>Delete</span>
            </button>
          )}
        </div>
      </div>

      {/* Editable Page Title */}
      <input
        ref={titleInputRef}
        type="text"
        className="book-title-input"
        placeholder={`Page ${pageNumber} heading...`}
        value={title}
        onChange={handleTitleChange}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === 'ArrowDown') {
            e.preventDefault();
            lineRefs.current[0]?.focus();
          }
        }}
      />

      {/* Interactive Ruled Lines — click ANY line to write immediately */}
      <div className="book-lines-container">
        {lines.map((lineText, idx) => (
          <div key={idx} className="book-line-row">
            <input
              ref={(el) => {
                lineRefs.current[idx] = el;
              }}
              type="text"
              className="book-line-input"
              value={lineText}
              onChange={(e) => handleLineChange(idx, e.target.value)}
              onKeyDown={(e) => handleLineKeyDown(idx, e)}
              placeholder={idx === 0 && !title && !lineText ? 'Write on any line...' : ''}
              aria-label={`Line ${idx + 1} on page ${pageNumber}`}
            />
          </div>
        ))}
      </div>

      {/* Attached Images (Uploaded or Ctrl+V Pasted) */}
      {images.length > 0 && (
        <div className="book-images-strip">
          {images.map((img) => (
            <div key={img.id} className="book-image-card">
              <img
                src={img.dataUrl}
                alt={img.name || 'Attached note image'}
                onClick={() => onPreviewImage?.(img)}
              />
              <button
                type="button"
                className="book-image-remove"
                onClick={() => handleRemoveImage(img.id)}
                title="Remove image"
                aria-label="Remove image"
              >
                <X size={11} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="book-page-footer">
        <button
          type="button"
          className="book-add-line-btn"
          onClick={handleAddLine}
          title="Add extra line at bottom"
        >
          <Plus size={12} />
          <span>Add line</span>
        </button>

        <span className="book-page-number">Page {pageNumber}</span>
      </div>
    </div>
  );
}

export default function FolderBook({
  folders,
  notes,
  onSaveEntry,
  onEraseEntry,
  onDeleteEntry,
  onEditFolder,
  onDeleteFolder,
  onOpenMenu,
}) {
  const { folderId } = useParams();
  const navigate = useNavigate();
  const numericId = Number(folderId);

  const folder = folders.find((f) => f.id === numericId);

  const entries = useMemo(() => {
    return notes
      .filter((n) => !n.isArchived && n.folderId === numericId)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }, [notes, numericId]);

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [extraSpreads, setExtraSpreads] = useState(0);
  const [previewImg, setPreviewImg] = useState(null);

  const baseSpreads = Math.max(1, Math.ceil(entries.length / 2));
  const totalSpreads = Math.max(baseSpreads, baseSpreads + extraSpreads);
  const safeSpread = Math.min(spreadIndex, totalSpreads - 1);

  const leftIndex = safeSpread * 2;
  const rightIndex = leftIndex + 1;

  const leftEntry = entries[leftIndex] || null;
  const rightEntry = entries[rightIndex] || null;

  const handleSave = async (payload) => {
    return onSaveEntry({
      ...payload,
      folderId: numericId,
      category: 'Study',
      color: 'lavender',
    });
  };

  const handleNewPageSpread = () => {
    const nextSpread = Math.floor(entries.length / 2);
    if (nextSpread >= baseSpreads) {
      setExtraSpreads((prev) => prev + 1);
    }
    setSpreadIndex(nextSpread);
  };

  const handleDeleteFolderClick = async () => {
    if (!folder) return;
    await onDeleteFolder(folder);
    navigate('/');
  };

  if (!folder) {
    return (
      <div className="book-not-found">
        <BookOpen size={30} />
        <h2>Topic folder not found</h2>
        <p>It may have been deleted or moved.</p>
        <Link to="/" className="btn-dark">
          <ArrowLeft size={15} /> Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="book-workspace">
      {/* Top Toolbar */}
      <div className="book-toolbar">
        <div className="book-toolbar-left">
          <button
            type="button"
            className="dash-menu-btn"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
          >
            <Menu size={20} />
          </button>

          <Link to="/" className="book-back-btn" title="Back to Dashboard">
            <ArrowLeft size={16} />
            <span>Back</span>
          </Link>

          <div className="book-topic-identity">
            <FolderIcon name={folder.name} color={folder.color} size="sm" />
            <div className="book-topic-meta">
              <h1 className="book-topic-title">{folder.name}</h1>
              <p className="book-topic-sub">
                {folder.description ||
                  `${entries.length} ${entries.length === 1 ? 'page' : 'pages'} in this notebook`}
              </p>
            </div>
          </div>
        </div>

        <div className="book-toolbar-actions">
          <button
            type="button"
            className="book-toolbar-icon-btn"
            onClick={() => onEditFolder(folder)}
            title="Edit topic folder"
          >
            <Settings2 size={16} />
            <span>Topic</span>
          </button>

          <button
            type="button"
            className="book-toolbar-icon-btn book-toolbar-danger"
            onClick={handleDeleteFolderClick}
            title="Delete topic folder"
          >
            <Trash2 size={16} />
          </button>

          <button
            type="button"
            className="book-new-entry-btn"
            onClick={handleNewPageSpread}
          >
            <Plus size={16} strokeWidth={2.2} />
            <span>New Page</span>
          </button>
        </div>
      </div>

      {/* Realistic Open Book Spread */}
      <div className="book-stage">
        <div className="book-cover-frame">
          <AnimatePresence mode="wait">
            <motion.div
              key={`spread-${safeSpread}-${folder.id}`}
              className="book-spread"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Left Page */}
              <BookPage
                key={`left-${folder.id}-${leftIndex}-${leftEntry?.id || 'empty'}`}
                entry={leftEntry}
                pageNumber={leftIndex + 1}
                folderName={folder.name}
                onSaveEntry={handleSave}
                onErase={onEraseEntry}
                onDelete={onDeleteEntry}
                onPreviewImage={setPreviewImg}
              />

              {/* Center Book Spine */}
              <div className="book-spine" aria-hidden="true" />

              {/* Right Page */}
              <BookPage
                key={`right-${folder.id}-${rightIndex}-${rightEntry?.id || 'empty'}`}
                entry={rightEntry}
                pageNumber={rightIndex + 1}
                folderName={folder.name}
                onSaveEntry={handleSave}
                onErase={onEraseEntry}
                onDelete={onDeleteEntry}
                onPreviewImage={setPreviewImg}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Page Navigation Bar */}
      <div className="book-nav-bar">
        <button
          type="button"
          className="book-nav-btn"
          disabled={safeSpread === 0}
          onClick={() => setSpreadIndex((s) => Math.max(0, s - 1))}
        >
          <ChevronLeft size={16} />
          <span>Previous Pages</span>
        </button>

        <span className="book-nav-indicator">
          Pages {leftIndex + 1}–{rightIndex + 1} of {totalSpreads * 2}
        </span>

        <button
          type="button"
          className="book-nav-btn"
          onClick={() => {
            if (safeSpread >= totalSpreads - 1) {
              setExtraSpreads((prev) => prev + 1);
            }
            setSpreadIndex(safeSpread + 1);
          }}
        >
          <span>Next Pages</span>
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Image Preview Lightbox */}
      <AnimatePresence>
        {previewImg && (
          <motion.div
            className="book-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImg(null)}
          >
            <button
              type="button"
              className="book-lightbox-close"
              onClick={() => setPreviewImg(null)}
              aria-label="Close preview"
            >
              <X size={20} />
            </button>
            <img
              src={previewImg.dataUrl}
              alt={previewImg.name || 'Full size note image'}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
