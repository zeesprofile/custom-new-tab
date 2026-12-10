import React, { useState } from 'react'
import { Search as SearchIcon } from 'lucide-react'

export default function SearchBar() {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`
    window.open(url, '_blank')
    setQuery('')
  }

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <SearchIcon size={20} />
      <input type="text" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search Google…" aria-label="Search" />
    </form>
  )
}
