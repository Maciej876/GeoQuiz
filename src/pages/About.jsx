import { Globe, Info, Gamepad2, Code2, Database } from 'lucide-react'

const rules = [
  'Wybierz interesujące Cię kontynenty.',
  'Wybierz jeden z trzech trybów rozgrywki.',
  'Odpowiedz na 10 losowych pytań.',
  'Za każdą poprawną odpowiedź otrzymasz jeden punkt.',
  'Sprawdź swój wynik i dodaj go do rankingu.'
]

const technologies = [
  'React',
  'Vite',
  'JavaScript',
  'CSS',
  'React Router',
  'REST API',
  'JSON Server',
  'Lucide React',
  'localStorage'
]

function About() {
  return (
    <section className="about-page">

      <div className="about-hero">
        <Globe size={60} />

        <h1>Poznaj <span>GeoQuiz</span></h1>

        <p>
          Odkrywaj świat, rozwijaj wiedzę
          i pobijaj swoje rekordy.
        </p>
      </div>

      <div className="about-card">
        <h2>
          <Info size={24} />
          Czym jest GeoQuiz?
        </h2>

        <p>
          GeoQuiz to interaktywna aplikacja edukacyjna,
          która pozwala sprawdzić znajomość flag,
          stolic oraz państw świata.
          Użytkownik może wybrać dowolne kontynenty,
          śledzić swoje postępy i zapisywać wyniki
          w rankingu graczy.
        </p>
      </div>

      <div className="about-card">
        <h2>
          <Gamepad2 size={24} />
          Zasady rozgrywki
        </h2>

        <div className="rules-list">
          {rules.map((rule, index) => (
            <div className="rule-item" key={rule}>
              <span className="rule-number">
                {index + 1}
              </span>

              <p>{rule}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="about-card">
        <h2>
          <Code2 size={24} />
          Wykorzystane technologie
        </h2>

        <div className="technology-list">
          {technologies.map(technology => (
            <span className="technology-tag" key={technology}>
              {technology}
            </span>
          ))}
        </div>
      </div>

      <div className="about-card">
        <h2>
          <Database size={24} />
          Źródła danych
        </h2>

        <p>
          Dane geograficzne pobierane są z API Countries.dev,
          natomiast grafiki flag pochodzą z FlagCDN.
          Ranking graczy obsługiwany jest przez JSON Server.
        </p>

        <div className="source-links">
          <a
            href="https://countries.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            Countries.dev
          </a>

          <a
            href="https://flagcdn.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            FlagCDN
          </a>
        </div>
      </div>

      <div className="about-project">
        <p>GeoQuiz – projekt edukacyjny</p>
        <p>2026</p>
      </div>

    </section>
  )
}

export default About