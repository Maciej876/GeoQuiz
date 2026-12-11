import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { getCountries } from '../services/api'
import { generateQuestions } from '../utils/quiz'
import Question from '../components/Question'
import ProgressBar from '../components/ProgressBar'
import { saveResult } from '../utils/storage'
import { getSelectedContinents } from '../utils/continents'
import LeaderboardForm from '../components/LeaderboardForm'

function Quiz() {
  const [searchParams] = useSearchParams()
  const requestedMode = searchParams.get('mode')

  const mode = ['flags', 'capitals', 'countries'].includes(requestedMode)
    ? requestedMode
    : 'flags'

  return <QuizGame key={mode} mode={mode} />
}

function QuizGame({ mode }) {
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  const [finished, setFinished] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [continents] = useState(getSelectedContinents)

  useEffect(() => {
  getCountries()
    .then(data => {
      const filteredCountries = data.filter(country =>
        continents.includes(country.continent)
      )

      if (filteredCountries.length < 10) {
        throw new Error(
          'Za mało państw w wybranych kontynentach.'
        )
      }

      setQuestions(
        generateQuestions(filteredCountries, mode)
      )
    })
    .catch(error => {
      setError(error.message)
    })
    .finally(() => setLoading(false))
}, [mode, continents])

  function handleAnswer(answer) {
  if (confirmed) return

  setSelected(answer)
}

function confirmAnswer() {
  if (selected === null || confirmed) return

  setConfirmed(true)

  if (selected === questions[current].correctAnswer) {
    setScore(previous => previous + 1)
  }
}
  function nextQuestion() {
  if (!confirmed) return

  if (current + 1 === questions.length) {
    saveResult(mode, score, questions.length, continents)
    setFinished(true)
  } else {
    setCurrent(previous => previous + 1)
    setSelected(null)
    setConfirmed(false)
  }
}

  if (loading) {
    return <p>Ładowanie pytań...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  if (finished) {
  return (
    <section className="quiz-summary">
      <h1>Koniec quizu!</h1>

      <div className="final-score">
        {score}/{questions.length}
      </div>

      <p>
        Twój wynik: {Math.round(score / questions.length * 100)}%
      </p>

      <LeaderboardForm
        mode={mode}
        score={score}
        total={questions.length}
        continents={continents}
      />

      <Link to="/ranking" className="ranking-link">
        Zobacz ranking
      </Link>

      <Link to="/" className="play-button">
        Wróć do menu
      </Link>
    </section>
  )
}

  return (
    <section className="quiz-container">
      <div className="quiz-region">
        Zakres: {continents.length === 6
          ? 'Cały świat'
          : continents.join(', ')}
      </div>
      <div className="quiz-header">
        <p>Pytanie {current + 1}/{questions.length}</p>
        <span>Punkty: {score}</span>
      </div>

      <ProgressBar
        current={current + 1}
        total={questions.length}
      />

      <Question
          question={questions[current]}
          mode={mode}
          selected={selected}
          confirmed={confirmed}
          onAnswer={handleAnswer}
        />

        {selected !== null && !confirmed && (
          <button
            className="next-button"
            onClick={confirmAnswer}
          >
            Zatwierdź
          </button>
        )}

        {confirmed && (
          <button
            className="next-button"
            onClick={nextQuestion}
          >
            {current + 1 === questions.length
              ? 'Zobacz wynik'
              : 'Następne pytanie'}
          </button>
        )}
    </section>
  )
}

export default Quiz