import { useState, useReducer, useCallback, useMemo, useEffect } from 'react';
import { useFetchPhotos } from './hooks/useFetchPhotos';
import { favouritesReducer, loadFavourites, saveFavourites } from './reducers/favouritesReducer';
import SearchBar from './components/SearchBar';
import PhotoGrid from './components/PhotoGrid';
import Spinner from './components/Spinner';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [searchQuery, setSearchQuery] = useState('');
  const [favourites, dispatch] = useReducer(favouritesReducer, null, loadFavourites);

  useEffect(() => {
    saveFavourites(favourites);
  }, [favourites]);

  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  const handleToggleFavourite = useCallback((photo) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: photo });
  }, []);

  const filteredPhotos = useMemo(() => {
    if (!searchQuery.trim()) return photos;
    const q = searchQuery.toLowerCase().trim();
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(q)
    );
  }, [photos, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-emerald-200 selection:text-emerald-900">
   
      <header className="pt-16 pb-10 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
          <span className="text-emerald-600" style={{ fontFamily: "'Dancing Script', cursive" }}>Celebrare</span> Gallery
        </h1>
        <p className="mt-4 text-gray-500 text-base sm:text-lg font-medium tracking-wide">
          Curated photography for elegant inspirations.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
       {!loading && !error && (
  <div className="sticky top-0 z-50 w-full bg-gray-50/90 backdrop-blur-md border-b border-gray-200/50 py-4 mb-10 flex justify-center">
    <div className="w-full max-w-2xl px-4">
      <SearchBar query={searchQuery} onQueryChange={handleSearchChange} />
    </div>
  </div>
)}
        {loading && <Spinner />}

        {error && !loading && (
          <ErrorMessage message={error} onRetry={() => window.location.reload()} />
        )}

        {!loading && !error && (
          <PhotoGrid
            photos={filteredPhotos}
            favourites={favourites}
            onToggleFavourite={handleToggleFavourite}
          />
        )}
      </main>
    </div>
  );
}

export default App;