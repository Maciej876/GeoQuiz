const STORAGE_KEY = 'geoquiz-results'

export function getResults() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY))

    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export function saveResult(mode, score, total, continents) {
  const results = getResults()

  const newResult = {
    id: crypto.randomUUID(),
    mode,
    score,
    total,
    continents,
    date: new Date().toISOString()
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([newResult, ...results])
  )
}

export function clearResults() {
  localStorage.removeItem(STORAGE_KEY)
}