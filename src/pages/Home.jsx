import { Flag, Building2, Globe } from 'lucide-react'
import QuizCard from '../components/QuizCard'

function Home() {
  return (
    <section className="home">
      <div className="hero">
        <span className="hero-label">ODKRYWAJ ŚWIAT</span>

        <h1>
          Jak dobrze znasz <span>świat?</span>
        </h1>

        <p>
          Sprawdź swoją wiedzę geograficzną.
          Podejmij wyzwanie i pobij swój rekord!
        </p>
      </div>

      <h2 className="section-title">
        Wybierz tryb rozgrywki
      </h2>

      <div className="quiz-grid">
        <QuizCard
          title="Flagi"
          description="Rozpoznawaj państwa na podstawie ich flag."
          icon={<Flag size={42} />}
          mode="flags"
        />

        <QuizCard
          title="Stolice"
          description="Sprawdź, jak dobrze znasz stolice świata."
          icon={<Building2 size={42} />}
          mode="capitals"
        />

        <QuizCard
          title="Państwa"
          description="Dopasuj nazwy państw do ich stolic."
          icon={<Globe size={42} />}
          mode="countries"
        />
      </div>
    </section>
  )
}

export default Home