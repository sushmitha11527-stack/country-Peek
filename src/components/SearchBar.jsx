function SearchBar({ search, setSearch }) {
  return (
    <input
      placeholder="Search for a country..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  )
}

export default SearchBar