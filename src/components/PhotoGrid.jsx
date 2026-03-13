export default function PhotoGrid({ photos, favourites, onToggleFavourite }) {
  if (photos.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">No photos found matching your search.</p>
      </div>
    );
  }

  return (
    // Strictly adhering to: 1 col mobile, 2 col tablet, 4 col desktop
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {photos.map((photo) => {
        // Checking if the photo exists in the favourites array
        const isFavourite = favourites && favourites.some(fav => fav.id === photo.id);

        return (
          <div 
            key={photo.id} 
            className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 ease-out"
          >
            {/* Image Container with Hover Scale */}
            <div className="relative h-64 overflow-hidden bg-gray-100">
              <img
                src={photo.download_url}
                alt={`Captured by ${photo.author}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                loading="lazy"
              />
            </div>

            {/* Card Footer */}
            <div className="p-5 flex items-center justify-between bg-white z-10">
              <div className="flex flex-col truncate pr-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Author</span>
                <span className="text-sm font-bold text-gray-900 truncate">{photo.author}</span>
              </div>
              
              <button
                onClick={() => onToggleFavourite(photo)} // passing the whole photo object as payload
                className="flex-shrink-0 p-2 -mr-2 rounded-full hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-200 transition-colors group/btn"
                aria-label="Toggle Favourite"
              >
                <svg 
  xmlns="http://www.w3.org/2000/svg"
  className={`w-7 h-7 transition-all duration-300 ${
    isFavourite 
      ? 'text-emerald-600 fill-emerald-600 scale-110' 
      : 'text-gray-400 fill-transparent group-hover/btn:text-emerald-500'
  }`} 
  viewBox="0 0 24 24" 
  stroke="currentColor" 
  strokeWidth="2"
>
  <path 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
  />
</svg>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}