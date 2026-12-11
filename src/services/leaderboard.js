const API_URL =
  import.meta.env.VITE_LEADERBOARD_URL ||
  'https://geoquiz-drdr.onrender.com/leaderboard'

export async function getLeaderboard() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Nie udało się pobrać rankingu.')
  }

  return await response.json()
}

export async function postResult(result) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(result)
  })

  if (!response.ok) {
    throw new Error('Nie udało się przesłać wyniku.')
  }

  return await response.json()
}