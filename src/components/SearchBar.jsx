export default function SearchBar({ query, setQuery, onSearch, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) onSearch()
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 w-full max-w-2xl">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by title, author, ISBN..."
        className="flex-1 bg-slate-800 border border-slate-600 rounded-xl px-5 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition text-sm"
      />
      <button
        type="submit"
        disabled={loading || !query.trim()}
        className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold px-6 py-3 rounded-xl transition text-sm"
      >
        {loading ? 'Searching...' : 'Search'}
      </button>
    </form>
  )
}