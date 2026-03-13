export default function SearchBar({ query, onQueryChange }) {
  return (
    <div className="w-full max-w-2xl relative group">
      <svg 
        className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-emerald-600 transition-colors" 
        fill="none" viewBox="0 0 24 24" stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      
      <input
        type="text"
        placeholder="Search by author name..."
        value={query}
        onChange={onQueryChange}
        className="w-full pl-12 pr-4 py-4 bg-white/80 backdrop-blur-md border border-gray-200 rounded-full shadow-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-600 transition-all duration-300"
      />
    </div>
  );
}