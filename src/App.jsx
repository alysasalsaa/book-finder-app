import { useState } from 'react'
import SearchBar from './components/SearchBar'
import BookList  from './components/BookList'

const API_KEY = 'AIzaSyBV7dWmm0gdWLIATBtsbhC6ssRQF6HhHcI'
const API = 'https://www.googleapis.com/books/v1/volumes'

export default function App() {
  const [query,    setQuery]    = useState('')
  const [books,    setBooks]    = useState([])
  const [loading,  setLoading]  = useState(false)
  const [searched, setSearched] = useState(false)
  const [total,    setTotal]    = useState(0)
  const [error,    setError]    = useState('')

  async function handleSearch() {
    setLoading(true)
    setError('')
    setSearched(true)

    try {
      const res = await fetch(`${API}?q=${encodeURIComponent(query)}&maxResults=20&printType=books&key=${API_KEY}`)
      const data = await res.json()
      setBooks(data.items || [])
      setTotal(data.totalItems || 0)
    } catch {
      setError('Failed to fetch books. Please check your connection.')
      setBooks([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="bg-slate-900 border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col items-center gap-4">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold tracking-tight">📚 Book Finder</h1>
            <p className="text-slate-400 text-xs mt-0.5">Search millions of books via Google Books</p>
          </div>
          <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} loading={loading} />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-900/30 border border-red-500 text-red-300 rounded-xl px-4 py-3 text-sm mb-6">
            ⚠️ {error}
          </div>
        )}
        {searched && !loading && books.length > 0 && (
          <p className="text-slate-400 text-sm mb-4">
            Showing <span className="text-white font-semibold">{books.length}</span> of{' '}
            <span className="text-indigo-400 font-semibold">{total.toLocaleString()}</span> results for{' '}
            <span className="text-white font-semibold">"{query}"</span>
          </p>
        )}
        <BookList books={books} loading={loading} searched={searched} />
      </main>
    </div>
  )
}