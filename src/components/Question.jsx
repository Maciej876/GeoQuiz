function Question({ question, mode, selected, confirmed, onAnswer }) {
  return (
    <div className="question-card">

      {mode === 'flags' && (
        <>
          <h2>Do jakiego państwa należy ta flaga?</h2>

          <img
            className="question-flag"
            src={question.country.flag}
            alt="Flaga do rozpoznania"
          />
        </>
      )}

      {mode === 'capitals' && (
        <>
          <h2>Jaka jest stolica tego państwa?</h2>
          <div className="question-name">
            {question.country.name}
          </div>
        </>
      )}

      {mode === 'countries' && (
        <>
          <h2>Jakiego państwa jest to stolica?</h2>
          <div className="question-name">
            {question.country.capital}
          </div>
        </>
      )}

      <div className="answers-grid">
        {question.options.map(option => {
          let className = 'answer-button'

          if (confirmed) {
            if (option === question.correctAnswer) {
              className += ' correct'
            } else if (option === selected) {
              className += ' wrong'
            }
          } else if (option === selected) {
            className += ' selected'
          }

          return (
            <button
              key={option}
              className={className}
              disabled={confirmed}
              aria-pressed={option === selected}
              onClick={() => onAnswer(option)}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default Question