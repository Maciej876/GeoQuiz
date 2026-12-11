import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Quiz from './pages/Quiz'
import Results from './pages/Results'
import About from './pages/About'
import './App.css'
import Ranking from './pages/Ranking'

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/results" element={<Results />} />
          <Route path="/about" element={<About />} />
          <Route path="/ranking" element={<Ranking />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App