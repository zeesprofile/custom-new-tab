
import { useState, useEffect, useRef } from 'react';

import {
  Settings as SettingsIcon,
  Upload,
  Trash2,
  ImagePlus,
} from 'lucide-react';

import { THEMES } from '../theme.js';

import {
  saveWallpaper,
  getWallpapers,
  deleteWallpaper,
} from '../wallpaperStorage.js';

export default function Settings({
  currentThemeUrl,
  setCurrentThemeUrl,
}) {
  const [open, setOpen] = useState(false);
  const [wallpapers, setWallpapers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const settingsRef = useRef(null);
  const settingsButtonRef = useRef(null);
  const fileInputRef = useRef(null);
  const objectUrls = useRef(new Set());

  // Close Settings when clicking outside or pressing Escape
  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event) {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        settingsButtonRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  // Load saved custom wallpapers
  useEffect(() => {
    let active = true;

    // Capture the Set for safe cleanup
    const urlsToRevoke = objectUrls.current;

    async function loadWallpapers() {
      try {
        const savedWallpapers = await getWallpapers();

        if (!active) return;

        const loaded = savedWallpapers.map((wallpaper) => {
          const url = URL.createObjectURL(wallpaper.image);

          urlsToRevoke.add(url);

          return {
            ...wallpaper,
            url,
          };
        });

        setWallpapers(loaded);
      } catch (err) {
        console.error('Could not load wallpapers:', err);

        if (active) {
          setError('Could not load your wallpapers.');
        }
      }
    }

    loadWallpapers();

    return () => {
      active = false;

      urlsToRevoke.forEach((url) => {
        URL.revokeObjectURL(url);
      });

      urlsToRevoke.clear();
    };
  }, []);

  // Upload a new wallpaper
  async function handleUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setError('');

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image.');
      event.target.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('Image size must be 10 MB or less.');
      event.target.value = '';
      return;
    }

    setLoading(true);

    try {
      const savedWallpaper = await saveWallpaper(file);
      const url = URL.createObjectURL(savedWallpaper.image);

      objectUrls.current.add(url);

      setWallpapers((current) => [
        ...current,
        { ...savedWallpaper, url },
      ]);
    } catch (err) {
      console.error('Wallpaper upload failed:', err);
      setError('Could not upload wallpaper. Please try again.');
    } finally {
      setLoading(false);
      event.target.value = '';
    }
  }

  // Select a built-in theme
  function selectTheme(theme) {
    localStorage.removeItem('customWallpaperId');
    setCurrentThemeUrl(theme.url);
    setOpen(false);
  }

  // Select a custom wallpaper
  function selectWallpaper(wallpaper) {
    localStorage.setItem('customWallpaperId', wallpaper.id);
    setCurrentThemeUrl(wallpaper.url);
    setOpen(false);
  }

  // Delete a custom wallpaper
  async function handleDelete(wallpaper) {
    setError('');

    try {
      await deleteWallpaper(wallpaper.id);

      if (
        localStorage.getItem('customWallpaperId') === wallpaper.id
      ) {
        localStorage.removeItem('customWallpaperId');
        setCurrentThemeUrl(THEMES[0].url);
      }

      URL.revokeObjectURL(wallpaper.url);
      objectUrls.current.delete(wallpaper.url);

      setWallpapers((current) =>
        current.filter((item) => item.id !== wallpaper.id)
      );
    } catch (err) {
      console.error('Wallpaper deletion failed:', err);
      setError('Could not delete wallpaper. Please try again.');
    }
  }

  return (
    <div className="settings" ref={settingsRef}>
      <button
        ref={settingsButtonRef}
        className="settings-btn"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? 'Close settings' : 'Open settings'}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <SettingsIcon size={24} color="#fff" />
      </button>

      {open && (
        <div className="settings-panel">
          <h3>Built-in Themes</h3>

          <ul>
            {THEMES.map((theme) => (
              <li key={theme.name}>
                <button
                  className="theme-option"
                  type="button"
                  onClick={() => selectTheme(theme)}
                >
                  {theme.name}
                  {currentThemeUrl === theme.url && ' ✓'}
                </button>
              </li>
            ))}
          </ul>

          <div className="settings-divider"></div>

          <h3>My Wallpapers</h3>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUpload}
            style={{ display: 'none' }}
          />

          <button
            className="upload-wallpaper-btn"
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={loading}
          >
            {loading ? (
              'Uploading...'
            ) : (
              <>
                <Upload size={17} />
                Upload Wallpaper
              </>
            )}
          </button>

          {wallpapers.length > 0 ? (
            <ul className="custom-wallpaper-list">
              {wallpapers.map((wallpaper) => (
                <li
                  key={wallpaper.id}
                  className="custom-wallpaper-item"
                >
                  <button
                    className="custom-wallpaper-select"
                    type="button"
                    onClick={() => selectWallpaper(wallpaper)}
                    title={wallpaper.name}
                    aria-label={`Select wallpaper ${wallpaper.name}`}
                  >
                    <img
                      src={wallpaper.url}
                      alt=""
                      className="wallpaper-thumbnail"
                    />

                    <span>{wallpaper.name}</span>

                    {localStorage.getItem('customWallpaperId') ===
                      wallpaper.id && ' ✓'}
                  </button>

                  <button
                    className="delete-wallpaper-btn"
                    type="button"
                    onClick={() => handleDelete(wallpaper)}
                    aria-label={`Delete ${wallpaper.name}`}
                    title="Delete wallpaper"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty-wallpapers">
              <ImagePlus size={25} />
              <p>No custom wallpapers yet.</p>
            </div>
          )}

          {error && (
            <p className="wallpaper-error" role="alert">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
