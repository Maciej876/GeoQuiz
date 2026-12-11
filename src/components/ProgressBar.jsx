function ProgressBar({ current, total }) {
  const progress = (current / total) * 100

  return (
    <div className="progress-track">
      <div
        className="progress-fill"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

export default ProgressBar