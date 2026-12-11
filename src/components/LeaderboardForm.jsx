import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import { postResult } from '../services/leaderboard'

function LeaderboardForm({ mode, score, total, continents }) {
  const [nickname, setNickname] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    if (sending || sent) return

    const name = nickname.trim()

    if (name.length < 3 || name.length > 20) {
      setError('Pseudonim musi mieć od 3 do 20 znaków.')
      return
    }

    if (!/^[\p{L}\p{N}_-]+$/u.test(name)) {
      setError('Używaj tylko liter, cyfr, myślników i podkreśleń.')
      return
    }

    setError('')
    setSending(true)

    try {
      await postResult({
        nickname: name,
        mode,
        score,
        total,
        continents,
        date: new Date().toISOString()
      })

      setSent(true)
    } catch (error) {
      setError(error.message)
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <div className="ranking-success">
        <CheckCircle size={28} />
        <p>Twój wynik został zapisany w rankingu!</p>
      </div>
    )
  }

  return (
    <form className="leaderboard-form" onSubmit={handleSubmit}>
      <h2>Dołącz do rankingu</h2>

      <p>Porównaj swój wynik z innymi graczami.</p>

      <label htmlFor="nickname">Pseudonim gracza</label>

      <input
        id="nickname"
        type="text"
        placeholder="Wpisz swój pseudonim"
        value={nickname}
        maxLength={20}
        disabled={sending}
        onChange={event => {
          setNickname(event.target.value)
          setError('')
        }}
      />

      {error && (
        <p className="form-error">{error}</p>
      )}

      <button
        type="submit"
        className="submit-result"
        disabled={sending}
      >
        <Send size={18} />
        {sending ? 'Wysyłanie...' : 'Prześlij wynik'}
      </button>
    </form>
  )
}

export default LeaderboardForm