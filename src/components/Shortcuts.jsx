
import React, { useEffect, useState } from 'react';

import {
  Search as GoogleIcon,
  Video as YouTubeIcon,
  Code2 as GitHubIcon,
  Mail,
  MessageCircle,
  Globe,
  Plus,
  Pencil,
  Trash2,
} from 'lucide-react';

const DEFAULT_SHORTCUTS = [
  {
    id: 'google',
    name: 'Google',
    url: 'https://www.google.com',
    icon: 'google',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com',
    icon: 'youtube',
  },
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com',
    icon: 'github',
  },
  {
    id: 'gmail',
    name: 'Gmail',
    url: 'https://mail.google.com',
    icon: 'gmail',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    url: 'https://chatgpt.com',
    icon: 'chatgpt',
  },
];

const STORAGE_KEY = 'custom-shortcuts';

const ICONS = {
  google: GoogleIcon,
  youtube: YouTubeIcon,
  github: GitHubIcon,
  gmail: Mail,
  chatgpt: MessageCircle,
  globe: Globe,
};

// Load saved shortcuts
function getInitialShortcuts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (
        Array.isArray(parsed) &&
        parsed.every(
          (item) =>
            item &&
            typeof item.id === 'string' &&
            typeof item.name === 'string' &&
            typeof item.url === 'string' &&
            typeof item.icon === 'string'
        )
      ) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Could not load shortcuts:', error);
  }

  return DEFAULT_SHORTCUTS;
}

export default function Shortcuts() {
  const [shortcuts, setShortcuts] = useState(getInitialShortcuts);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  // Save shortcuts whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(shortcuts)
      );
    } catch (storageError) {
      console.error('Could not save shortcuts:', storageError);
    }
  }, [shortcuts]);

  // Open the form for adding a shortcut
  function openAddForm() {
    setEditingId(null);
    setName('');
    setUrl('');
    setError('');
    setFormOpen(true);
  }

  // Open the form for editing a shortcut
  function openEditForm(shortcut) {
    setEditingId(shortcut.id);
    setName(shortcut.name);
    setUrl(shortcut.url);
    setError('');
    setFormOpen(true);
  }

  // Close the form
  function closeForm() {
    setFormOpen(false);
    setEditingId(null);
    setName('');
    setUrl('');
    setError('');
  }

  // Add or update a shortcut
  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    let trimmedUrl = url.trim();

    if (!trimmedName || !trimmedUrl) {
      setError('Please enter both a name and a website URL.');
      return;
    }

    if (trimmedName.length > 25) {
      setError('Name must be 25 characters or less.');
      return;
    }

    // Add HTTPS if the user did not enter a protocol
    if (!/^https?:\/\//i.test(trimmedUrl)) {
      trimmedUrl = `https://${trimmedUrl}`;
    }

    // Validate the URL
    let parsedUrl;

    try {
      parsedUrl = new URL(trimmedUrl);
    } catch {
      setError('Please enter a valid website URL.');
      return;
    }

    if (
      parsedUrl.protocol !== 'https:' &&
      parsedUrl.protocol !== 'http:'
    ) {
      setError('Only HTTP and HTTPS website links are allowed.');
      return;
    }

    const finalUrl = parsedUrl.href;

    if (editingId) {
      setShortcuts((current) =>
        current.map((shortcut) =>
          shortcut.id === editingId
            ? {
                ...shortcut,
                name: trimmedName,
                url: finalUrl,
              }
            : shortcut
        )
      );
    } else {
      const newShortcut = {
        id: crypto.randomUUID(),
        name: trimmedName,
        url: finalUrl,
        icon: 'globe',
      };

      setShortcuts((current) => [...current, newShortcut]);
    }

    closeForm();
  }

  // Delete a shortcut
  function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this shortcut?'
    );

    if (!confirmed) return;

    setShortcuts((current) =>
      current.filter((shortcut) => shortcut.id !== id)
    );

    if (editingId === id) {
      closeForm();
    }
  }

  return (
    <div className="shortcuts-container">

      {/* Shortcut cards */}
      <div className="shortcuts">
        {shortcuts.map((shortcut) => {
          const Icon = ICONS[shortcut.icon] || Globe;

          return (
            <div
              className="shortcut-item"
              key={shortcut.id}
            >
              <a
                href={shortcut.url}
                target="_blank"
                rel="noopener noreferrer"
                title={shortcut.name}
                className="shortcut-card"
              >
                <Icon size={32} />
                <span>{shortcut.name}</span>
              </a>

              <div className="shortcut-actions">
                <button
                  type="button"
                  className="shortcut-edit-btn"
                  onClick={() => openEditForm(shortcut)}
                  title="Edit shortcut"
                  aria-label={`Edit ${shortcut.name}`}
                >
                  <Pencil size={13} />
                </button>

                <button
                  type="button"
                  className="shortcut-delete-btn"
                  onClick={() => handleDelete(shortcut.id)}
                  title="Delete shortcut"
                  aria-label={`Delete ${shortcut.name}`}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add shortcut button */}
      {!formOpen && (
        <button
          type="button"
          className="add-shortcut-btn"
          onClick={openAddForm}
        >
          <Plus size={18} />
          Add Shortcut
        </button>
      )}

      {/* Add/Edit shortcut form */}
      {formOpen && (
        <form
          className="shortcut-form"
          onSubmit={handleSubmit}
        >
          <h3>
            {editingId ? 'Edit Shortcut' : 'Add Shortcut'}
          </h3>

          <label>
            Website Name

            <input
              type="text"
              placeholder="e.g. Netflix"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={25}
              autoFocus
            />
          </label>

          <label>
            Website URL

            <input
              type="text"
              placeholder="e.g. https://www.netflix.com"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
            />
          </label>

          {error && (
            <p className="shortcut-error" role="alert">
              {error}
            </p>
          )}

          <div className="shortcut-form-actions">
            <button
              type="button"
              className="shortcut-cancel-btn"
              onClick={closeForm}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="shortcut-save-btn"
            >
              {editingId ? 'Save Changes' : 'Add Shortcut'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
