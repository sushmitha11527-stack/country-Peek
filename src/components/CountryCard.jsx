import { useNavigate } from "react-router-dom";

function CountryCard({ country }) {
  const navigate = useNavigate();

  return (
    <div
      className="card"
      onClick={() => navigate(`/country/${country.cca3}`)}
    >
      <img src={country.flags.png} alt={country.name.common} />
      <h3>{country.name.common}</h3>
      <p><strong>Region:</strong> {country.region}</p>
      <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
    </div>
  );
}

export default CountryCard;