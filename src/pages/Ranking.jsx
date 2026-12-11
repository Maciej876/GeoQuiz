import { useState, useEffect } from 'react'
import { Trophy } from 'lucide-react'
import { getLeaderboard } from '../services/leaderboard'

const modeNames = {
  flags: 'Flagi',
  capitals: 'Stolice',
  countries: 'Państwa'
}

function Ranking() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getLeaderboard()
      .then(data => {
        const sorted = [...data].sort(
          (a, b) => b.score - a.score
        )

        setResults(sorted)
      })
      .catch(error => setError(error.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="ranking-page">
      <div className="ranking-heading">
        <Trophy size={36} />
        <h1>Ranking graczy</h1>
      </div>

      <p>Sprawdź najlepsze wyniki GeoQuiz.</p>

      {loading && <p>Ładowanie rankingu...</p>}

      {error && <p className="form-error">{error}</p>}

      {!loading && !error && results.length === 0 && (
        <div className="empty-results">
          <Trophy size={40} />
          <h2>Ranking jest jeszcze pusty</h2>
          <p>Rozegraj quiz i dodaj swój pierwszy wynik!</p>
        </div>
      )}

      {!loading && !error && results.length > 0 && (
        <div className="table-wrapper">
          <table className="ranking-table">
            <thead>
              <tr>
                <th>Miejsce</th>
                <th>Gracz</th>
                <th>Tryb</th>
                <th>Kontynenty</th>
                <th>Wynik</th>
                <th>Data</th>
              </tr>
            </thead>

            <tbody>
              {results.map((result, index) => (
                <tr key={result.id}>
                  <td className="ranking-position">
                    {index === 0 ? '🥇' :
                     index === 1 ? '🥈' :
                     index === 2 ? '🥉' :
                     index + 1}
                  </td>

                  <td>{result.nickname}</td>

                  <td>{modeNames[result.mode]}</td>

                  <td>
                    {result.continents?.length === 6
                      ? 'Cały świat'
                      : result.continents?.join(', ') || 'Nie zapisano'}
                  </td>

                  <td className="ranking-score">
                    {result.score}/{result.total}
                  </td>

                  <td>
                    {new Date(result.date).toLocaleDateString('pl-PL')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default Ranking