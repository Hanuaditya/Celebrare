function PhotoCard({ photo, isFavourite, onToggleFavourite }) {
  return (
    <div className="group relative rounded-2xl overflow-hidden bg-slate-800/50 border border-slate-700/50 shadow-lg hover:shadow-violet-500/10 hover:border-slate-600 transition-all duration-300 hover:-translate-y-1">
      {/* Photo */}
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={`https://picsum.photos/id/${photo.id}/400/300`}
          alt={`Photo by ${photo.author}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Info Overlay */}
      <div className="p-4 flex items-center justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-100 truncate">
            {photo.author}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            {photo.width} × {photo.height}
          </p>
        </div>

        {/* Heart Button */}
        <button
          id={`fav-btn-${photo.id}`}
          onClick={() => onToggleFavourite(photo.id)}
          className="ml-3 flex-shrink-0 p-2 rounded-full hover:bg-slate-700/60 transition-colors duration-200 cursor-pointer"
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
        >
          {isFavourite ? (
            <svg className="w-5 h-5 text-rose-500 drop-shadow-[0_0_6px_rgba(244,63,94,0.5)]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-slate-400 group-hover:text-slate-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

export default PhotoCard;
