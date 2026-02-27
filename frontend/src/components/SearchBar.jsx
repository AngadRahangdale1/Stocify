function SearchBar({ value, onChange, placeholder = "Search by symbol or name" }) {
  return (
	<div className="mt-4">
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
		className="w-full rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
      />
	</div>
  );
}

export default SearchBar;