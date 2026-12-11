import { getContinent } from '../utils/continents'
import { getPolishCapital } from '../utils/capitals'

const API_URL = 'https://countries.dev/countries'

const regionNames = new Intl.DisplayNames(
  ['pl'],
  { type: 'region' }
)

export async function getCountries() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Nie udało się pobrać danych państw.')
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('Nieprawidłowy format danych API.')
  }

  return data
    .filter(country => country.independent === true)
    .map(country => ({
      id: country.alpha2Code,

      name: regionNames.of(country.alpha2Code),

      capital: getPolishCapital(
        country.alpha2Code,
        country.capital
      ),

      flag: `https://flagcdn.com/${country.alpha2Code.toLowerCase()}.svg`,

      continent: getContinent(country)
    }))
    .filter(country => country.continent !== null)
}