import { useState } from 'react'
import './App.css'

const demoItems = [
  { id: 'E1', name: 'E1', weight: 5, calories: 3 },
  { id: 'E2', name: 'E2', weight: 3, calories: 5 },
  { id: 'E3', name: 'E3', weight: 5, calories: 2 },
  { id: 'E4', name: 'E4', weight: 1, calories: 8 },
  { id: 'E5', name: 'E5', weight: 2, calories: 3 },
]

function findOptimalLoad(items, minCalories, maxWeight) {
  if (items.length === 0 || maxWeight <= 0 || minCalories < 0) return null

  const capacity = Math.floor(maxWeight)
  const dp = Array(capacity + 1).fill(null)
  dp[0] = { calories: 0, items: [] }

  items.forEach((item) => {
    const weight = Math.round(item.weight)
    if (!Number.isFinite(weight) || weight <= 0 || weight > capacity) return

    for (let current = capacity; current >= weight; current -= 1) {
      const previous = dp[current - weight]
      if (!previous) continue

      const candidateCalories = previous.calories + item.calories
      const existing = dp[current]
      if (!existing || candidateCalories > existing.calories) {
        dp[current] = {
          calories: candidateCalories,
          items: [...previous.items, item],
        }
      }
    }
  })

  for (let weight = 1; weight <= capacity; weight += 1) {
    const option = dp[weight]
    if (option && option.calories >= minCalories) {
      return { ...option, weight }
    }
  }

  return null
}

function App() {
  const [minCalories, setMinCalories] = useState(15)
  const [maxWeight, setMaxWeight] = useState(10)
  const [items, setItems] = useState(demoItems)
  const [newItem, setNewItem] = useState({ name: '', weight: '', calories: '' })
  const [solution, setSolution] = useState(null)
  const [message, setMessage] = useState('')

  const handleAddItem = (event) => {
    event.preventDefault()
    const trimmedName = newItem.name.trim()
    const weight = Math.round(Number(newItem.weight))
    const calories = Number(newItem.calories)

    if (!trimmedName || !Number.isFinite(weight) || !Number.isFinite(calories)) {
      setMessage('Completa todos los campos con valores numéricos.')
      return
    }

    if (weight <= 0 || calories <= 0) {
      setMessage('Peso y calorías deben ser mayores a cero.')
      return
    }

    setItems((current) => [
      ...current,
      { id: `${trimmedName}-${Date.now()}`, name: trimmedName, weight, calories },
    ])
    setNewItem({ name: '', weight: '', calories: '' })
    setMessage('')
  }

  const handleRemove = (id) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  const handleSolve = () => {
    const min = Number(minCalories)
    const max = Number(maxWeight)

    if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0 || max <= 0) {
      setMessage('Ingresa mínimos de calorías y pesos máximos válidos.')
      setSolution(null)
      return
    }

    const normalized = items.map((item) => ({
      ...item,
      weight: Math.round(item.weight),
      calories: Number(item.calories),
    }))

    if (normalized.some((item) => item.weight <= 0 || item.calories <= 0)) {
      setMessage('Revisa que cada elemento tenga peso y calorías mayores a cero.')
      setSolution(null)
      return
    }

    const result = findOptimalLoad(normalized, min, max)
    if (!result) {
      setSolution(null)
      setMessage('No existe una combinación que cumpla el mínimo de calorías dentro del peso.')
      return
    }

    setSolution(result)
    setMessage('Combinación óptima encontrada.')
  }

  return (
    <div className="page">
      <header className="panel hero">
        <div>
          <p className="eyebrow">Prueba analista desarrollador OPA</p>
          <h1>Escoge el equipo con más calorías y el menor peso posible</h1>
        </div>
      </header>

      <main className="grid">
        <section className="panel">
          <div className="section-head">
            <div>
              <p className="eyebrow">Restricciones</p>
              <h2>Calorías mínimas y peso máximo</h2>
            </div>
            <button className="ghost" onClick={() => handleSolve()}>
              Calcular
            </button>
          </div>
          <div className="inputs">
            <label>
              Mínimo de calorías
              <input
                type="number"
                min="1"
                value={minCalories}
                onChange={(event) => setMinCalories(event.target.value)}
              />
            </label>
            <label>
              Peso máximo (se redondea al entero más cercano)
              <input
                type="number"
                min="1"
                value={maxWeight}
                onChange={(event) => setMaxWeight(event.target.value)}
              />
            </label>
          </div>
        </section>

        <section className="panel">
          <div className="section-head">
            <div>
              <p className="eyebrow">Elementos</p>
              <h2>Lista de equipo disponible</h2>
            </div>
          </div>

          <form className="new-item" onSubmit={handleAddItem}>
            <input
              type="text"
              placeholder="Nombre (ej. E6)"
              value={newItem.name}
              onChange={(event) => setNewItem((current) => ({ ...current, name: event.target.value }))}
            />
            <input
              type="number"
              min="1"
              placeholder="Peso"
              value={newItem.weight}
              onChange={(event) =>
                setNewItem((current) => ({ ...current, weight: event.target.value }))
              }
            />
            <input
              type="number"
              min="1"
              placeholder="Calorías"
              value={newItem.calories}
              onChange={(event) =>
                setNewItem((current) => ({ ...current, calories: event.target.value }))
              }
            />
            <button type="submit">Agregar</button>
          </form>

          <div className="items">
            {items.length === 0 && <p className="muted">Aún no hay elementos.</p>}
            {items.map((item) => (
              <article key={item.id} className="item">
                <div>
                  <p className="item-name">{item.name}</p>
                  <p className="muted">
                    Peso: {item.weight} | Calorías: {item.calories}
                  </p>
                </div>
                <button className="ghost danger" onClick={() => handleRemove(item.id)}>
                  Quitar
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="panel result">
          <div className="section-head">
            <div>
              <p className="eyebrow">Resultado</p>
              <h2>Combinación óptima</h2>
            </div>
            <button onClick={handleSolve}>Calcular de nuevo</button>
          </div>

          {message && <p className="muted">{message}</p>}

          {!solution && <p className="muted">Agrega elementos y haz clic en Calcular.</p>}

          {solution && (
            <div className="solution">
              <div className="stats">
                <div>
                  <p className="muted">Peso total</p>
                  <p className="stat">{solution.weight} kg</p>
                </div>
                <div>
                  <p className="muted">Calorías obtenidas</p>
                  <p className="stat">{solution.calories}</p>
                </div>
              </div>
              <p className="muted">Elementos seleccionados</p>
              <ul>
                {solution.items.map((item) => (
                  <li key={item.id}>
                    <span>{item.name}</span>
                    <span className="muted">
                      {item.weight} kg · {item.calories} cal
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
