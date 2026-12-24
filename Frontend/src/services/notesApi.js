/**
 * MyNotes API Service Layer
 * ------------------------------------------------------------
 * Ready for ASP.NET WebForms [WebMethod] JSON APIs + SQL Server.
 *
 * Folders (Topics) -> dbo.Topics (FolderId, Name, Description, Color, CreatedAt, UpdatedAt)
 * Notes / Book Entries -> dbo.Notes (NoteId, FolderId, Title, Content, Color, TimeLabel, IsPinned, IsFavorite, IsArchived, CreatedAt, UpdatedAt)
 *
 * When your ASP.NET WebForms backend is ready:
 *   1. Set USE_MOCK_DATA = false
 *   2. Proxy /API in vite.config.js to your WebForms port
 *   3. Create /API/Notes.aspx.cs with matching [WebMethod] methods.
 */

export const USE_MOCK_DATA = true;

const API_BASE = '/API/Notes.aspx';
const USERS_STORAGE_KEY = 'mynotes_users_v1';
const SESSION_STORAGE_KEY = 'mynotes_current_user_v1';
const CATEGORIES_STORAGE_KEY = 'mynotes_categories_v1';
const NOTES_STORAGE_KEY = 'mynotes_entries_v2';
const FOLDERS_STORAGE_KEY = 'mynotes_folders_v2';

export const ROLE_TYPES = ['Student', 'Employee', 'Freelancer', 'Other'];

export const INITIAL_CATEGORIES = [
  { id: 1, name: 'Study', color: 'lavender', status: 'Active', createdAt: daysAgo(15) },
  { id: 2, name: 'Work', color: 'sky', status: 'Active', createdAt: daysAgo(14) },
  { id: 3, name: 'Personal', color: 'apricot', status: 'Active', createdAt: daysAgo(12) },
  { id: 4, name: 'Projects', color: 'lime', status: 'Active', createdAt: daysAgo(10) },
  { id: 5, name: 'Ideas', color: 'peach', status: 'Active', createdAt: daysAgo(8) },
  { id: 6, name: 'Finance', color: 'lavender', status: 'Inactive', createdAt: daysAgo(6) },
];

export const NOTE_CATEGORIES = [
  'Work',
  'Personal',
  'Ideas',
  'Study',
  'Finance',
  'Projects',
];

export const NOTE_HEADER_COLORS = [
  { id: 'lavender', label: 'Lavender', header: '#dfd6ff', text: '#241f3a', border: '#e9e5f8' },
  { id: 'peach', label: 'Peach', header: '#ffe0d3', text: '#3a221a', border: '#f5e6df' },
  { id: 'lime', label: 'Lime', header: '#f0f8ca', text: '#2a3312', border: '#e8efd0' },
  { id: 'apricot', label: 'Apricot', header: '#ffe9cc', text: '#3b2b14', border: '#f5e9d9' },
  { id: 'sky', label: 'Sky', header: '#dff0ff', text: '#162b3d', border: '#dceaf6' },
];

export const NOTE_COLORS = NOTE_HEADER_COLORS.map((c) => ({
  id: c.id,
  label: c.label,
  hex: c.header,
  border: c.border,
}));

export const FOLDER_COLORS = [
  { id: 'amber', label: 'Amber', primary: '#f6b744', dark: '#d8951f', soft: '#fff6e3' },
  { id: 'lavender', label: 'Lavender', primary: '#9575ff', dark: '#7351e8', soft: '#f2eeff' },
  { id: 'peach', label: 'Peach', primary: '#f59272', dark: '#d86e4d', soft: '#fff1ec' },
  { id: 'lime', label: 'Lime', primary: '#9dc929', dark: '#7aa014', soft: '#f4fae1' },
  { id: 'sky', label: 'Sky', primary: '#56a6f5', dark: '#3383d6', soft: '#eef6ff' },
];

function hoursAgo(h) {
  return new Date(Date.now() - h * 60 * 60 * 1000).toISOString();
}

function daysAgo(d) {
  return new Date(Date.now() - d * 24 * 60 * 60 * 1000).toISOString();
}

const INITIAL_FOLDERS = [
  {
    id: 1,
    name: 'React',
    description: 'Hooks, components, routing, and state management notes.',
    color: 'amber',
    createdAt: daysAgo(12),
    updatedAt: hoursAgo(2),
  },
  {
    id: 2,
    name: 'SQL Server',
    description: 'Queries, joins, stored procedures, and schema drafts.',
    color: 'amber',
    createdAt: daysAgo(10),
    updatedAt: hoursAgo(6),
  },
  {
    id: 3,
    name: 'ASP.NET WebForms',
    description: 'WebMethods, JSON responses, and ADO.NET patterns.',
    color: 'amber',
    createdAt: daysAgo(8),
    updatedAt: daysAgo(1),
  },
  {
    id: 4,
    name: 'JavaScript',
    description: 'Async/await, closures, array methods, and ES6 tips.',
    color: 'amber',
    createdAt: daysAgo(6),
    updatedAt: daysAgo(2),
  },
  {
    id: 5,
    name: 'Personal',
    description: 'Daily thoughts, reading lists, and quick reminders.',
    color: 'amber',
    createdAt: daysAgo(15),
    updatedAt: daysAgo(3),
  },
  {
    id: 6,
    name: 'Projects',
    description: 'Ideas, checklists, and sprint planning notes.',
    color: 'amber',
    createdAt: daysAgo(20),
    updatedAt: daysAgo(4),
  },
];

const INITIAL_NOTES = [
  {
    id: 1,
    folderId: 1,
    title: 'React Hooks Basics',
    content:
      'useState stores component state locally\nuseEffect runs side effects after render\nuseMemo caches expensive calculations\nKeep custom hooks prefixed with "use"',
    category: 'Study',
    color: 'lavender',
    isPinned: true,
    isFavorite: true,
    isArchived: false,
    createdAt: hoursAgo(2),
    updatedAt: hoursAgo(1),
  },
  {
    id: 2,
    folderId: 1,
    title: 'Props & Component Rules',
    content:
      'Pass data top-down using props\nNever mutate props directly inside child\nUse unique keys when mapping lists\nSplit big UI into reusable pieces',
    category: 'Study',
    color: 'peach',
    isPinned: false,
    isFavorite: true,
    isArchived: false,
    createdAt: hoursAgo(5),
    updatedAt: hoursAgo(3),
  },
  {
    id: 3,
    folderId: 5,
    title: 'Random Thoughts',
    content:
      '"Success is a journey, not a destination."\nPractice 1 small UI screen every evening\nRevise React Router nested routes',
    category: 'Personal',
    color: 'lime',
    isPinned: false,
    isFavorite: false,
    isArchived: false,
    createdAt: hoursAgo(8),
    updatedAt: hoursAgo(4),
  },
  {
    id: 4,
    folderId: 5,
    title: 'Books to Read',
    content:
      'The Power of Habit by Charles Duhigg\nAtomic Habits by James Clear\nRefactoring UI by Adam Wathan',
    category: 'Personal',
    color: 'apricot',
    isPinned: false,
    isFavorite: false,
    isArchived: false,
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
  },
  {
    id: 5,
    folderId: 1,
    title: 'React Router Notes',
    content:
      'Wrap app in BrowserRouter inside App.jsx\nUse Routes and Route for each page\nuseParams reads dynamic :folderId from URL\nUse NavLink for active sidebar styling',
    category: 'Study',
    color: 'sky',
    isPinned: false,
    isFavorite: false,
    isArchived: false,
    createdAt: daysAgo(3),
    updatedAt: daysAgo(2),
  },
  {
    id: 6,
    folderId: 1,
    title: 'State Lifting Pattern',
    content:
      'When two components share data, move state to their closest common parent\nPass state down via props and updater callbacks back up',
    category: 'Study',
    color: 'lime',
    isPinned: false,
    isFavorite: false,
    isArchived: false,
    createdAt: daysAgo(4),
    updatedAt: daysAgo(3),
  },
  {
    id: 7,
    folderId: 2,
    title: 'dbo.Notes Table Draft',
    content:
      'NoteId INT IDENTITY PRIMARY KEY\nFolderId INT FOREIGN KEY REFERENCES dbo.Topics\nTitle NVARCHAR(200), Content NVARCHAR(MAX)\nColor NVARCHAR(20), IsArchived BIT',
    category: 'Projects',
    color: 'lavender',
    isPinned: true,
    isFavorite: true,
    isArchived: false,
    createdAt: daysAgo(1),
    updatedAt: hoursAgo(6),
  },
  {
    id: 8,
    folderId: 3,
    title: 'WebMethod Return Rule',
    content:
      'Add [WebMethod] and [ScriptMethod(ResponseFormat = ResponseFormat.Json)]\nReturn anonymous object { success = true, data = ... }\nReact reads response inside payload.d',
    category: 'Study',
    color: 'peach',
    isPinned: false,
    isFavorite: true,
    isArchived: false,
    createdAt: daysAgo(5),
    updatedAt: daysAgo(1),
  },
  {
    id: 9,
    folderId: 4,
    title: 'Array Methods Cheat Sheet',
    content:
      '.map() transforms every item into new array\n.filter() keeps matching items only\n.reduce() combines values into one result',
    category: 'Study',
    color: 'apricot',
    isPinned: false,
    isFavorite: false,
    isArchived: false,
    createdAt: daysAgo(9),
    updatedAt: daysAgo(5),
  },
  {
    id: 10,
    folderId: 6,
    title: 'Old Sprint Retrospective',
    content:
      'Faster PR turnaround and cleaner acceptance criteria\nKeep standups focused under 10 minutes',
    category: 'Work',
    color: 'sky',
    isPinned: false,
    isFavorite: false,
    isArchived: true,
    createdAt: daysAgo(18),
    updatedAt: daysAgo(14),
  },
];

/* ---------- ASP.NET WebMethod Helper ---------- */

async function callWebMethod(methodName, body = {}) {
  const response = await fetch(`${API_BASE}/${methodName}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`API error (${response.status}) while calling ${methodName}`);
  }

  const payload = await response.json();
  return payload && Object.prototype.hasOwnProperty.call(payload, 'd')
    ? payload.d
    : payload;
}

/* ---------- Local Storage Helpers ---------- */

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

/* ---------- Category API (dbo.Categories) ---------- */

export async function getCategories() {
  if (USE_MOCK_DATA) {
    return {
      success: true,
      categories: readStorage(CATEGORIES_STORAGE_KEY, INITIAL_CATEGORIES),
    };
  }
  return callWebMethod('GetCategories');
}

export async function saveCategory(categoryData) {
  if (USE_MOCK_DATA) {
    const categories = readStorage(CATEGORIES_STORAGE_KEY, INITIAL_CATEGORIES);
    const now = new Date().toISOString();

    if (categoryData.id) {
      const updated = categories.map((c) =>
        c.id === categoryData.id
          ? {
              ...c,
              name: categoryData.name,
              color: categoryData.color || c.color || 'lavender',
              status: categoryData.status || 'Active',
            }
          : c
      );
      writeStorage(CATEGORIES_STORAGE_KEY, updated);
      return {
        success: true,
        category: updated.find((c) => c.id === categoryData.id),
      };
    }

    const nextId =
      categories.reduce((max, c) => Math.max(max, Number(c.id) || 0), 0) + 1;
    const newCategory = {
      id: nextId,
      name: categoryData.name,
      color: categoryData.color || 'lavender',
      status: categoryData.status || 'Active',
      createdAt: now,
    };
    const updated = [newCategory, ...categories];
    writeStorage(CATEGORIES_STORAGE_KEY, updated);
    return { success: true, category: newCategory };
  }

  return callWebMethod('SaveCategory', {
    categoryId: categoryData.id || 0,
    name: categoryData.name,
    color: categoryData.color || 'lavender',
    status: categoryData.status || 'Active',
  });
}

export async function deleteCategory(categoryId) {
  if (USE_MOCK_DATA) {
    const categories = readStorage(CATEGORIES_STORAGE_KEY, INITIAL_CATEGORIES);
    writeStorage(
      CATEGORIES_STORAGE_KEY,
      categories.filter((c) => c.id !== categoryId)
    );
    return { success: true, categoryId };
  }

  return callWebMethod('DeleteCategory', { categoryId });
}

/* ---------- Folder (Topic) API ---------- */

export async function getFolders() {
  if (USE_MOCK_DATA) {
    return {
      success: true,
      folders: readStorage(FOLDERS_STORAGE_KEY, INITIAL_FOLDERS),
    };
  }
  return callWebMethod('GetFolders');
}

export async function saveFolder(folderData) {
  if (USE_MOCK_DATA) {
    const folders = readStorage(FOLDERS_STORAGE_KEY, INITIAL_FOLDERS);
    const now = new Date().toISOString();

    if (folderData.id) {
      const updated = folders.map((f) =>
        f.id === folderData.id
          ? {
              ...f,
              name: folderData.name,
              description: folderData.description || '',
              color: folderData.color || f.color || 'amber',
              updatedAt: now,
            }
          : f
      );
      writeStorage(FOLDERS_STORAGE_KEY, updated);
      return { success: true, folder: updated.find((f) => f.id === folderData.id) };
    }

    const nextId = folders.reduce((max, f) => Math.max(max, Number(f.id) || 0), 0) + 1;
    const newFolder = {
      id: nextId,
      name: folderData.name,
      description: folderData.description || '',
      color: folderData.color || 'amber',
      createdAt: now,
      updatedAt: now,
    };
    const updated = [newFolder, ...folders];
    writeStorage(FOLDERS_STORAGE_KEY, updated);
    return { success: true, folder: newFolder };
  }

  return callWebMethod('SaveFolder', {
    folderId: folderData.id || 0,
    name: folderData.name,
    description: folderData.description || '',
    color: folderData.color || 'amber',
  });
}

export async function deleteFolder(folderId) {
  if (USE_MOCK_DATA) {
    const folders = readStorage(FOLDERS_STORAGE_KEY, INITIAL_FOLDERS);
    const notes = readStorage(NOTES_STORAGE_KEY, INITIAL_NOTES);
    writeStorage(
      FOLDERS_STORAGE_KEY,
      folders.filter((f) => f.id !== folderId)
    );
    writeStorage(
      NOTES_STORAGE_KEY,
      notes.map((n) => (n.folderId === folderId ? { ...n, folderId: null } : n))
    );
    return { success: true, folderId };
  }

  return callWebMethod('DeleteFolder', { folderId });
}

/* ---------- Notes / Book Entries API ---------- */

export async function getNotes() {
  if (USE_MOCK_DATA) {
    return {
      success: true,
      notes: readStorage(NOTES_STORAGE_KEY, INITIAL_NOTES),
    };
  }
  return callWebMethod('GetNotes');
}

export async function saveNote(noteData) {
  if (USE_MOCK_DATA) {
    const notes = readStorage(NOTES_STORAGE_KEY, INITIAL_NOTES);
    const folders = readStorage(FOLDERS_STORAGE_KEY, INITIAL_FOLDERS);
    const now = new Date().toISOString();

    let savedNote;
    let updatedNotes;

    if (noteData.id) {
      updatedNotes = notes.map((item) =>
        item.id === noteData.id
          ? {
              ...item,
              folderId:
                noteData.folderId !== undefined ? noteData.folderId : item.folderId,
              title: noteData.title,
              content: noteData.content,
              images:
                noteData.images !== undefined
                  ? noteData.images
                  : item.images || [],
              category: noteData.category || item.category || 'Study',
              color: noteData.color || item.color || 'lavender',
              isPinned: Boolean(noteData.isPinned),
              isFavorite:
                noteData.isFavorite !== undefined
                  ? Boolean(noteData.isFavorite)
                  : item.isFavorite,
              isArchived:
                noteData.isArchived !== undefined
                  ? Boolean(noteData.isArchived)
                  : item.isArchived,
              updatedAt: now,
            }
          : item
      );
      savedNote = updatedNotes.find((n) => n.id === noteData.id);
    } else {
      const nextId = notes.reduce((max, n) => Math.max(max, Number(n.id) || 0), 0) + 1;
      savedNote = {
        id: nextId,
        folderId: noteData.folderId ?? null,
        title: noteData.title,
        content: noteData.content,
        images: Array.isArray(noteData.images) ? noteData.images : [],
        category: noteData.category || 'Study',
        color: noteData.color || 'lavender',
        isPinned: Boolean(noteData.isPinned),
        isFavorite: Boolean(noteData.isFavorite),
        isArchived: false,
        createdAt: now,
        updatedAt: now,
      };
      updatedNotes = [savedNote, ...notes];
    }

    writeStorage(NOTES_STORAGE_KEY, updatedNotes);

    if (savedNote?.folderId) {
      const updatedFolders = folders.map((f) =>
        f.id === savedNote.folderId ? { ...f, updatedAt: now } : f
      );
      writeStorage(FOLDERS_STORAGE_KEY, updatedFolders);
    }

    return { success: true, note: savedNote };
  }

  return callWebMethod('SaveNote', {
    noteId: noteData.id || 0,
    folderId: noteData.folderId || 0,
    title: noteData.title,
    content: noteData.content,
    category: noteData.category || 'Study',
    color: noteData.color || 'lavender',
    isPinned: Boolean(noteData.isPinned),
    isFavorite: Boolean(noteData.isFavorite),
    isArchived: Boolean(noteData.isArchived),
  });
}

export async function toggleNoteFlag(noteId, field, value) {
  if (USE_MOCK_DATA) {
    const notes = readStorage(NOTES_STORAGE_KEY, INITIAL_NOTES);
    const now = new Date().toISOString();
    const updatedNotes = notes.map((item) =>
      item.id === noteId ? { ...item, [field]: value, updatedAt: now } : item
    );
    writeStorage(NOTES_STORAGE_KEY, updatedNotes);
    return { success: true, note: updatedNotes.find((n) => n.id === noteId) };
  }

  return callWebMethod('ToggleNoteFlag', { noteId, field, value });
}

export async function eraseNoteContent(noteId) {
  if (USE_MOCK_DATA) {
    const notes = readStorage(NOTES_STORAGE_KEY, INITIAL_NOTES);
    const now = new Date().toISOString();
    const updatedNotes = notes.map((item) =>
      item.id === noteId ? { ...item, content: '', updatedAt: now } : item
    );
    writeStorage(NOTES_STORAGE_KEY, updatedNotes);
    return { success: true, note: updatedNotes.find((n) => n.id === noteId) };
  }

  return callWebMethod('EraseNoteContent', { noteId });
}

export async function deleteNote(noteId) {
  if (USE_MOCK_DATA) {
    const notes = readStorage(NOTES_STORAGE_KEY, INITIAL_NOTES);
    writeStorage(
      NOTES_STORAGE_KEY,
      notes.filter((item) => item.id !== noteId)
    );
    return { success: true, noteId };
  }

  return callWebMethod('DeleteNote', { noteId });
}

/* ---------- Auth API (dbo.Users) ---------- */

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function loginUser({ email, password }) {
  if (USE_MOCK_DATA) {
    const users = readStorage(USERS_STORAGE_KEY, []);
    const cleanEmail = (email || '').trim().toLowerCase();
    const matched = users.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === password
    );

    if (matched) {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(matched));
      return { success: true, user: matched };
    }

    if (users.length === 0) {
      return {
        success: false,
        message: 'No account found yet. Please switch to Sign Up to create one.',
      };
    }

    return {
      success: false,
      message: 'Invalid email or password.',
    };
  }

  return callWebMethod('LoginUser', { email, password });
}

export async function registerUser(userData) {
  if (USE_MOCK_DATA) {
    const users = readStorage(USERS_STORAGE_KEY, []);
    const cleanEmail = (userData.email || '').trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return {
        success: false,
        message: 'An account with this email already exists.',
      };
    }

    const nextId =
      users.reduce((max, u) => Math.max(max, Number(u.id) || 0), 0) + 1;
    const newUser = {
      id: nextId,
      fullName: userData.fullName.trim(),
      email: cleanEmail,
      password: userData.password,
      roleType: userData.roleType || 'Student',
      education: (userData.education || '').trim(),
      contactNo: (userData.contactNo || '').trim(),
      profilePic: userData.profilePic || '',
      dob: userData.dob || '',
      status: 'Active',
      createdAt: new Date().toISOString(),
    };

    writeStorage(USERS_STORAGE_KEY, [newUser, ...users]);
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(newUser));
    return { success: true, user: newUser };
  }

  return callWebMethod('RegisterUser', userData);
}

export function loginDemoUser() {
  const demoUser = {
    id: 0,
    fullName: 'Personal Space',
    email: 'demo@mynotes.app',
    roleType: 'Student',
    education: 'Graduation',
    contactNo: '',
    profilePic: '',
    dob: '',
    status: 'Active',
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(demoUser));
  return demoUser;
}

export function logoutUser() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

/* ---------- Image Helpers (Upload + Ctrl+V Paste) ---------- */

export function readImageFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: file.name || 'pasted-image.png',
        dataUrl: reader.result,
        createdAt: new Date().toISOString(),
      });
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export async function extractPastedImages(clipboardEvent) {
  const items = clipboardEvent?.clipboardData?.items;
  if (!items) return [];
  const imageFiles = [];
  for (let i = 0; i < items.length; i += 1) {
    if (items[i].type && items[i].type.startsWith('image/')) {
      const file = items[i].getAsFile();
      if (file) imageFiles.push(file);
    }
  }
  if (imageFiles.length === 0) return [];
  return Promise.all(imageFiles.map((file) => readImageFileAsDataUrl(file)));
}

/* ---------- Display Helpers ---------- */

export function getNoteColorMeta(colorId) {
  return (
    NOTE_HEADER_COLORS.find((c) => c.id === colorId) || NOTE_HEADER_COLORS[0]
  );
}

export function getFolderColorMeta(colorId) {
  return FOLDER_COLORS.find((c) => c.id === colorId) || FOLDER_COLORS[0];
}

export function getFolderMonogram(name = '') {
  const words = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'NT';
  if (words.length === 1) {
    return words[0].slice(0, 2);
  }
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function formatNoteTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatNoteDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
