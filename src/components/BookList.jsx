import BookCard from './BookCard'

export default function BookList({ books, loading, searched }) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="bg-slate-800 rounded-2xl overflow-hidden animate-pulse">
            <div className="bg-slate-700 h-52" />
            <div className="p-4 flex flex-col gap-2">
              <div className="bg-slate-700 h-4 rounded w-3/4" />
              <div className="bg-slate-700 h-3 rounded w-1/2" />
              <div className="bg-slate-700 h-3 rounded w-full" />
              <div className="bg-slate-700 h-3 rounded w-5/6" />
              <div className="bg-slate-700 h-8 rounded mt-2" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (searched && books.length === 0) {
    return (
      <div className="text-center py-16 text-slate-500">
        <div className="text-5xl mb-4">🔍</div>
        <p className="text-lg font-semibold">No books found</p>
        <p className="text-sm mt-1">Try a different search term</p>
      </div>
    )
  }

  if (!searched) {
    return (
      <div className="text-center py-16 text-slate-600">
        <div className="text-6xl mb-4">📖</div>
        <p className="text-lg font-semibold text-slate-500">Search for any book</p>
        <p className="text-sm mt-1">Enter a title, author, or keyword above</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}