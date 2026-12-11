import { useState } from 'react'
import { Globe, ChevronDown } from 'lucide-react'
import {
  CONTINENTS,
  getSelectedContinents,
  saveContinents
} from '../utils/continents'

function ContinentSelector() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(getSelectedContinents)
  const [applied, setApplied] = useState(getSelectedContinents)

  function toggleContinent(continent) {
    setSelected(previous =>
      previous.includes(continent)
        ? previous.filter(item => item !== continent)
        : [...previous, continent]
    )
  }

  function toggleAll() {
    setSelected(
      selected.length === CONTINENTS.length
        ? []
        : [...CONTINENTS]
    )
  }

  function applySelection() {
    if (selected.length === 0) return

    saveContinents(selected)
    setApplied([...selected])
    setOpen(false)
  }

  function toggleMenu() {
    setSelected([...applied])
    setOpen(previous => !previous)
  }

  const label = applied.length === CONTINENTS.length
    ? 'Cały świat'
    : applied.length === 1
      ? applied[0]
      : `Wybrano: ${applied.length} ${applied.length < 5 ? 'kontynenty' : 'kontynentów'}`

  return (
    <div className="continent-selector">
      <button
        className="continent-toggle"
        onClick={toggleMenu}
        aria-expanded={open}
      >
        <Globe size={18} />
        <span>{label}</span>
        <ChevronDown
          size={18}
          className={open ? 'rotated' : ''}
        />
      </button>

      {open && (
        <div className="continent-dropdown">
          <h3>Wybierz kontynenty</h3>

          <label className="continent-option select-all">
            <input
              type="checkbox"
              checked={selected.length === CONTINENTS.length}
              onChange={toggleAll}
            />
            Wszystkie kontynenty
          </label>

          <div className="continent-divider" />

          {CONTINENTS.map(continent => (
            <label
              className="continent-option"
              key={continent}
            >
              <input
                type="checkbox"
                checked={selected.includes(continent)}
                onChange={() => toggleContinent(continent)}
              />
              {continent}
            </label>
          ))}

          <button
            className="apply-button"
            disabled={selected.length === 0}
            onClick={applySelection}
          >
            Zastosuj
          </button>

          {selected.length === 0 && (
            <p className="continent-warning">
              Wybierz przynajmniej jeden kontynent.
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default ContinentSelector