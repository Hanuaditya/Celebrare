const STORAGE_KEY = 'celebrare-gallery-favourites';

export function loadFavourites() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}


export function saveFavourites(favourites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
  } catch {
  
  }
}


export function favouritesReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const photo = action.payload;
      const exists = state.some((fav) => fav.id === photo.id);
      if (exists) {
        return state.filter((fav) => fav.id !== photo.id);
      }
      return [...state, photo];
    }
    default:
      return state;
  }
}
