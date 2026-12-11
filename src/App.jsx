
import { useState, useEffect } from 'react';

import Greeting from './components/Greeting.jsx';
import Clock from './components/Clock.jsx';
import Weather from './components/Weather.jsx';
import SearchBar from './components/SearchBar.jsx';
import Shortcuts from './components/Shortcuts.jsx';
import Settings from './components/Settings.jsx';

import { THEMES } from './theme.js';
import { getWallpapers } from './wallpaperStorage.js';

export default function App() {
  const [themeUrl, setThemeUrl] = useState(() => {
    const savedTheme = localStorage.getItem('theme');

    return THEMES.some((theme) => theme.url === savedTheme)
      ? savedTheme
      : THEMES[0].url;
  });

  const [wallpaperReady, setWallpaperReady] = useState(false);

  // Restore a custom wallpaper after restarting the browser
  useEffect(() => {
    let active = true;
    let objectUrl = null;

    async function restoreWallpaper() {
      try {
        const customId = localStorage.getItem('customWallpaperId');

        if (customId) {
          const wallpapers = await getWallpapers();

          if (!active) return;

          const selectedWallpaper = wallpapers.find(
            (wallpaper) => wallpaper.id === customId
          );

          if (selectedWallpaper) {
            objectUrl = URL.createObjectURL(
              selectedWallpaper.image
            );

            setThemeUrl(objectUrl);
          } else {
            localStorage.removeItem('customWallpaperId');
          }
        }
      } catch (error) {
        console.error('Could not restore custom wallpaper:', error);
        localStorage.removeItem('customWallpaperId');
      } finally {
        if (active) {
          setWallpaperReady(true);
        }
      }
    }

    restoreWallpaper();

    return () => {
      active = false;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, []);

  // Apply the selected wallpaper
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--bg-image',
      `url("${themeUrl}")`
    );
  }, [themeUrl]);

  // Save built-in themes without storing temporary blob URLs
  useEffect(() => {
    if (!wallpaperReady) return;

    const customId = localStorage.getItem('customWallpaperId');

    if (!customId && THEMES.some((theme) => theme.url === themeUrl)) {
      localStorage.setItem('theme', themeUrl);
    }
  }, [themeUrl, wallpaperReady]);

  return (
    <div className="app-container">
      <div className="overlay"></div>

      <Settings
        currentThemeUrl={themeUrl}
        setCurrentThemeUrl={setThemeUrl}
      />

      <main className="main-content">
        <Greeting />
        <Clock />
        <Weather />
        <SearchBar />
        <Shortcuts />
      </main>
    </div>
  );
}
