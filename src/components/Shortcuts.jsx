
import { useState } from 'react';

import {
  Plus,
  Pencil,
  Trash2,
  X,
  Globe,
} from 'lucide-react';

const DEFAULT_SHORTCUTS = [
  {
    id: 'google',
    name: 'Google',
    url: 'https://www.google.com',
    icon: 'G',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com',
    icon: '▶',
  },
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com',
    icon: 'GH',
  },
  {
    id: 'gmail',
    name: 'Gmail',
    url: 'https://mail.google.com',
    icon: 'M',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    url: 'https://chatgpt.com',
    icon: 'AI',
  },
];

const STORAGE_KEY = 'customShortcuts';

function loadCustomShortcuts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Could not load shortcuts:', err);
    return [];
  }
}

function normalizeUrl(value) {
  const trimmed = value.trim();

  if (!trimmed) return '';

  return /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
}

export default function Shortcuts() {
  const [customShortcuts, setCustomShortcuts] = useState(
    loadCustomShortcuts
  );

  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const shortcuts = [
    ...DEFAULT_SHORTCUTS,
    ...customShortcuts,
  ];

  function saveShortcuts(updated) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setCustomShortcuts(updated);
      setError('');
    } catch (err) {
      console.error('Could not save shortcuts:', err);
      setError('Could not save your shortcuts.');
    }
  }

  function resetForm() {
    setName('');
    setUrl('');
    setEditingId(null);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const normalizedUrl = normalizeUrl(url);

    if (!trimmedName || !normalizedUrl) {
      setError('Please enter both a name and a URL.');
      return;
    }

    try {
      const parsedUrl = new URL(normalizedUrl);

      if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        setError('Please enter a valid website URL.');
        return;
      }
    } catch {
      setError('Please enter a valid website URL.');
      return;
    }

    if (editingId) {
      const updated = customShortcuts.map((shortcut) =>
        shortcut.id === editingId
          ? {
              ...shortcut,
              name: trimmedName,
              url: normalizedUrl,
              icon: trimmedName.charAt(0).toUpperCase(),
            }
          : shortcut
      );

      saveShortcuts(updated);
    } else {
      const newShortcut = {
        id: crypto.randomUUID(),
        name: trimmedName,
        url: normalizedUrl,
        icon: trimmedName.charAt(0).toUpperCase(),
      };

      saveShortcuts([
        ...customShortcuts,
        newShortcut,
      ]);
    }

    resetForm();
  }

  function handleEdit(shortcut) {
    setEditingId(shortcut.id);
    setName(shortcut.name);
    setUrl(shortcut.url);
    setError('');
  }

  function handleDelete(id) {
    const updated = customShortcuts.filter(
      (shortcut) => shortcut.id !== id
    );

    saveShortcuts(updated);

    if (editingId === id) {
      resetForm();
    }
  }

  return (
    <div className="shortcuts-section">
      <div className="shortcuts">
        {shortcuts.map((shortcut) => (
          <div className="shortcut-item" key={shortcut.id}>
            <a
              className="shortcut"
              href={shortcut.url}
              target="_blank"
              rel="noopener noreferrer"
              title={shortcut.name}
            >
              <span className="shortcut-icon">
                {shortcut.icon || <Globe size={24} />}
              </span>

              <span className="shortcut-name">
                {shortcut.name}
              </span>
            </a>

            {!DEFAULT_SHORTCUTS.some(
              (item) => item.id === shortcut.id
            ) && (
              <div className="shortcut-actions">
                <button
                  type="button"
                  onClick={() => handleEdit(shortcut)}
                  aria-label={`Edit ${shortcut.name}`}
                  title="Edit shortcut"
                >
                  <Pencil size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(shortcut.id)}
                  aria-label={`Delete ${shortcut.name}`}
                  title="Delete shortcut"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="shortcut-manager">
        <h3>
          {editingId ? 'Edit Shortcut' : 'Add Shortcut'}
        </h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Website name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={30}
          />

          <input
            type="text"
            placeholder="Website URL"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
          />

          <div className="shortcut-form-actions">
            <button type="submit">
              {editingId ? (
                'Save Changes'
              ) : (
                <>
                  <Plus size={16} />
                  Add Shortcut
                </>
              )}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
              >
                <X size={16} />
                Cancel
              </button>
            )}
          </div>

          {error && (
            <p className="shortcut-error" role="alert">
              {error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
