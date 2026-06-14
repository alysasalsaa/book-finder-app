export default function BookCard({ book }) {
  const info = book.volumeInfo
  const title = info.title || 'Unknown Title'
  const authors = info.authors?.join(', ') || 'Unknown Author'
  const published = info.publishedDate?.slice(0, 4) || 'N/A'
  const cover = info.imageLinks?.thumbnail || null
  const desc = info.description?.slice(0, 150) || 'No description available.'
  const link = info.infoLink || '#'
  const pages = info.pageCount
  const category = info.categories?.[0] || null
  const rating = info.averageRating

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden flex flex-col hover:border-indigo-500 transition-all duration-300 group">
      <div className="bg-slate-900 h-52 flex items-center justify-center overflow-hidden relative">
        {cover ? (
          <img src={cover.replace('http://', 'https://')} alt={title} className="h-full object-contain group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-600">
            <span className="text-5xl">📚</span>
            <span className="text-xs">No cover</span>
          </div>
        )}
        {category && (
          <span className="absolute top-2 left-2 bg-indigo-600/80 text-white text-xs font-bold px-2 py-1 rounded-lg">
            {category.split('/')[0].trim()}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-white font-bold text-sm leading-tight line-clamp-2">{title}</h3>
        <p className="text-indigo-400 text-xs font-medium">{authors}</p>
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span>📅 {published}</span>
          {pages && <span>📄 {pages} pages</span>}
          {rating && <span className="text-yellow-400">⭐ {rating.toFixed(1)}</span>}
        </div>
        <p className="text-slate-400 text-xs leading-relaxed line-clamp-3 flex-1">{desc}</p>
        <a href={link} target="_blank" rel="noopener noreferrer" className="mt-2 block text-center bg-slate-700 hover:bg-indigo-600 text-white text-xs font-semibold py-2 rounded-lg transition-colors duration-200">
          View Details →
        </a>
      </div>
    </div>
  )
}