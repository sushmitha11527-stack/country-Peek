import { useState } from "react";
import FilterBar from "../components/FilterBar";
import CountryCard from "../components/CountryCard";
import SearchBar from "../components/SearchBar";

function Home() {
  const [countries, setCountries] = useState([]);
  const [region, setRegion] = useState("All");
  const [sortBy, setSortBy] = useState("");

  async function handleSearch(query) {
    if (!query) {
      setCountries([]);
      return;
    }

    try {
      const res = await fetch(
        `https://restcountries.com/v3.1/name/${query}`
      );
      const data = await res.json();
      setCountries(Array.isArray(data) ? data : []);
    } catch {
      setCountries([]);
    }
  }

  const displayed = [...countries]
    .filter((c) => region === "All" || c.region === region)
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.common.localeCompare(b.name.common);
      }
      if (sortBy === "population") {
        return b.population - a.population;
      }
      return 0;
    });

  return (
    <div className="home">
      <SearchBar onSearch={handleSearch} />

      <FilterBar
        region={region}
        onRegionChange={setRegion}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <div className="cards-grid">
  {displayed.length > 0 ? (
    displayed.map((country) => (
      <CountryCard key={country.cca3} country={country} />
    ))
  ) : (
    <p>No countries found</p>
  )}
</div>
    </div>
  );
}

export default Home;