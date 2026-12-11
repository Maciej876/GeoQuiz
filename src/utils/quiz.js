export function shuffle(array) {
  const result = [...array]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

export function generateQuestions(countries, mode) {
  const selected = shuffle(countries).slice(0, 10)

  return selected.map(country => {
    const answerKey = mode === 'capitals' ? 'capital' : 'name'
    const correctAnswer = country[answerKey]

    const wrongAnswers = shuffle([
      ...new Set(
        countries
          .map(item => item[answerKey])
          .filter(answer => answer !== correctAnswer)
      )
    ]).slice(0, 3)

    return {
      id: country.id,
      country,
      correctAnswer,
      options: shuffle([correctAnswer, ...wrongAnswers])
    }
  })
}