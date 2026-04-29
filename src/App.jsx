import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Favourites from "./pages/Favourites"
import NotFound from "./pages/NotFound"
import Header from "./components/Header"

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App