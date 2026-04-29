import { useFavourites } from "../context/FavouritesContext"

function CountryCard({ country }) {
  const { favourites, dispatch } = useFavourites()

  const isSaved = favourites.some((c) => c.cca3 === country.cca3)

  const handleClick = (e) => {
    e.stopPropagation()

    if (isSaved) {
      dispatch({ type: "REMOVE_FAVOURITE", payload: country.cca3 })
    } else {
      dispatch({ type: "ADD_FAVOURITE", payload: country })
    }
  }

  return (
    <div className="card">
      <img src={country.flags.png} className="card__img" />

      <div className="card__body">
        <h3>{country.name.common}</h3>
        <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
        <p><strong>Region:</strong> {country.region}</p>
        <p><strong>Capital:</strong> {country.capital?.[0]}</p>

        <button
          className={`fav-btn ${isSaved ? "fav-btn--saved" : ""}`}
          onClick={handleClick}
        >
          {isSaved ? "♥ Saved" : "♡ Save"}
        </button>
      </div>
    </div>
  )
}

export default CountryCard