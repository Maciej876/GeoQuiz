import { useState } from 'react'
import { Gamepad2, Trophy, Target, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getResults, clearResults } from '../utils/storage'

const modeNames = {
  flags: 'Flagi',
  capitals: 'Stolice',
  countries: 'Państwa'
}

function Results() {
  const [results, setResults] = useState(getResults)

  const bestScore = Math.max(
    0,
    ...results.map(result => result.score)
  )

  const totalPoints = results.reduce(
    (sum, result) => sum + result.score, 0
  )

  const totalQuestions = results.reduce(
    (sum, result) => sum + result.total, 0
  )

  const accuracy = totalQuestions > 0
    ? Math.round(totalPoints / totalQuestions * 100)
    : 0

  function handleClear() {
    if (window.confirm('Czy na pewno chcesz usunąć historię wyników?')) {
      clearResults()
      setResults([])
    }
  }

  return (
    <section className="results-page">
      <h1>Twoje wyniki</h1>
      <p>Śledź swoje postępy i pobijaj rekordy.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <Gamepad2 size={32} />
          <strong>{results.length}</strong>
          <p>Rozegrane quizy</p>
        </div>

        <div className="stat-card">
          <Trophy size={32} />
          <strong>{bestScore}/10</strong>
          <p>Najlepszy wynik</p>
        </div>

        <div className="stat-card">
          <Target size={32} />
          <strong>{accuracy}%</strong>
          <p>Skuteczność</p>
        </div>
      </div>

      <h2>Historia rozgrywek</h2>

      {results.length === 0 ? (
        <div className="empty-results">
          <p>Nie masz jeszcze żadnych zapisanych wyników.</p>

          <Link to="/" className="play-button">
            Rozpocznij quiz
          </Link>
        </div>
      ) : (
        <>
          <div className="table-wrapper">
            <table className="results-table">
              <thead>
                <tr>
                  <th>Tryb</th>
                  <th>Kontynenty</th>
                  <th>Wynik</th>
                  <th>Skuteczność</th>
                  <th>Data</th>
                </tr>
              </thead>

              <tbody>
                {results.map(result => (
                  <tr key={result.id}>
                    <td>{modeNames[result.mode]}</td>
                    <td className="result-continents">
                      {!result.continents
                        ? 'Nie zapisano'
                        : result.continents.length === 6
                          ? 'Cały świat'
                          : result.continents.join(', ')}
                    </td>
                    <td>{result.score}/{result.total}</td>
                    <td>
                      {Math.round(result.score / result.total * 100)}%
                    </td>
                    <td>
                      {new Date(result.date).toLocaleDateString('pl-PL')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button className="clear-button" onClick={handleClear}>
            <Trash2 size={18} />
            Wyczyść historię
          </button>
        </>
      )}
    </section>
  )
}

export default Results