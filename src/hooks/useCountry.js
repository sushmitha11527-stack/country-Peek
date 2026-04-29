import { useEffect, useState } from "react"

function useCountry() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data)
        setLoading(false)
      })
      .catch(() => {
        setCountries([])
        setLoading(false)
      })
  }, [])

  return { countries, loading }
}

export default useCountry