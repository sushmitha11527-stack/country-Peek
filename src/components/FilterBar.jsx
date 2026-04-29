function FilterBar({ setRegion, setSort }) {
  return (
    <div>
      <select onChange={(e) => setRegion(e.target.value)}>
        <option value="">All Regions</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Africa">Africa</option>
      </select>

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort By</option>
        <option value="name">Name</option>
        <option value="population">Population</option>
      </select>
    </div>
  )
}

export default FilterBar