import { Link } from "react-router-dom"

function Header() {
  return (
    <div className="header">
      <Link to="/">🌍 Home</Link>
      <Link to="/favourites">❤️ Favourites</Link>
    </div>
  )
}

export default Header