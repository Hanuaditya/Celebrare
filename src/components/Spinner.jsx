function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-12 h-12 rounded-full border-4 border-gray-200 border-t-emerald-600 animate-spin"></div>
      <p className="mt-4 text-gray-500 text-sm font-medium tracking-wide">Curating photos...</p>
    </div>
  );
}

export default Spinner;