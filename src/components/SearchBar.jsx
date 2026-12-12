
import { Search } from 'lucide-react';

export default function SearchBar() {
  function handleSearch(event) {
    event.preventDefault();

    const query = event.currentTarget.elements.search.value.trim();

    if (!query) return;

    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;

    window.location.href = searchUrl;
  }

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <Search size={22} />

      <input
        type="search"
        name="search"
        placeholder="Search Google or enter a URL..."
        autoComplete="off"
        aria-label="Search Google"
      />

      <button
        type="submit"
        className="search-button"
        aria-label="Search"
      >
        Search
      </button>
    </form>
  );
}
