export const CONTINENTS = [
  'Europa',
  'Azja',
  'Afryka',
  'Ameryka Północna',
  'Ameryka Południowa',
  'Australia i Oceania'
]

export function getContinent(country) {
  switch (country.region) {
    case 'Europe':
      return 'Europa'

    case 'Asia':
      return 'Azja'

    case 'Africa':
      return 'Afryka'

    case 'Americas':
      return country.subregion === 'South America'
        ? 'Ameryka Południowa'
        : 'Ameryka Północna'

    case 'Oceania':
      return 'Australia i Oceania'

    default:
      return null
  }
}

export function getSelectedContinents() {
  try {
    const saved = JSON.parse(
      localStorage.getItem('geoquiz-continents')
    )

    const valid = Array.isArray(saved)
      ? CONTINENTS.filter(continent => saved.includes(continent))
      : []

    return valid.length ? valid : [...CONTINENTS]
  } catch {
    return [...CONTINENTS]
  }
}

export function saveContinents(continents) {
  localStorage.setItem(
    'geoquiz-continents',
    JSON.stringify(continents)
  )
}