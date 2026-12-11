import { Link } from 'react-router-dom'

function QuizCard({ title, description, icon, mode }) {
  return (
    <article className="quiz-card">
      <div className="card-icon">
        {icon}
      </div>

      <h2>{title}</h2>
      <p>{description}</p>

      <Link to={`/quiz?mode=${mode}`} className="play-button">
        Zagraj
      </Link>
    </article>
  )
}

export default QuizCard