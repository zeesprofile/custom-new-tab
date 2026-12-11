import React, { useState, useEffect } from 'react';
import Greeting from './components/Greeting.jsx';
import Clock from './components/Clock.jsx';
import SearchBar from './components/SearchBar.jsx';
import Shortcuts from './components/Shortcuts.jsx';
import Settings from './components/Settings.jsx';
import { THEMES } from './theme.js';

export default function App() {
  const [themeUrl, setThemeUrl] = useState(
    localStorage.getItem('theme') || THEMES[0].url
  );

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--bg-image',
      `url("${themeUrl}")`
    );
    localStorage.setItem('theme', themeUrl);
  }, [themeUrl]);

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
        <SearchBar />
        <Shortcuts />
      </main>
    </div>
  );
}