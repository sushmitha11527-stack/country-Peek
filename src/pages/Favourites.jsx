import { useFavourites } from "../context/FavouritesContext"
import CountryCard from "../components/CountryCard"
import { Link } from "react-router-dom"

function Favourites() {
  const { favourites } = useFavourites()

  if (favourites.length === 0) {
    return (
      <div className="empty-state">
        <h2>No favourites yet 😕</h2>
        <Link to="/">Go Home</Link>
      </div>
    )
  }

  return (
    <div className="grid">
      {favourites.map((c) => (
        <CountryCard key={c.cca3} country={c} />
      ))}
    </div>
  )
}

export default Favourites