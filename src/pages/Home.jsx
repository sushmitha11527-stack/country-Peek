import { useState } from "react"
import useCountry from "../hooks/useCountry"
import CountryCard from "../components/CountryCard"
import SearchBar from "../components/SearchBar"
import FilterBar from "../components/FilterBar"
import Loader from "../components/Loader"

function Home() {
  const { countries, loading } = useCountry()

  const [search, setSearch] = useState("")
  const [region, setRegion] = useState("")
  const [sort, setSort] = useState("")

  const filtered = countries
    .filter((c) =>
      c.name.common.toLowerCase().includes(search.toLowerCase())
    )
    .filter((c) => (region ? c.region === region : true))

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "name") return a.name.common.localeCompare(b.name.common)
    if (sort === "population") return b.population - a.population
    return 0
  })

  if (loading) return <Loader />

  return (
    <div className="container">
      <div className="controls">
        <SearchBar search={search} setSearch={setSearch} />
        <FilterBar setRegion={setRegion} setSort={setSort} />
      </div>

      {sorted.length === 0 ? (
        <h2 className="empty">No countries found</h2>
      ) : (
        <div className="grid">
          {sorted.map((c) => (
            <CountryCard key={c.cca3} country={c} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Home